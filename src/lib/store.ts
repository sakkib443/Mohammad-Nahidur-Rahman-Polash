import "server-only";
import fs from "node:fs/promises";
import path from "node:path";
import type {
  AppItem,
  BookItem,
  Content,
  GalleryPhoto,
  LinkItem,
  Message,
  NewsItem,
  Profile,
  ReelItem,
  Stats,
  VideoItem,
} from "./types";
import { blobEnabled, readBlobJson, writeBlobJson } from "./blob";
import {
  aboutAdditions,
  appAdditions,
  appStoreAdditions,
  bookStoreAdditions,
  emailAdditions,
  linkAdditions,
  seedApps,
  seedBooks,
  seedLinks,
  seedNews,
  seedProfile,
  seedReels,
  seedVideos,
} from "./seed";

const DATA_DIR = path.join(process.cwd(), "data");
const GALLERY_DIR = path.join(process.cwd(), "public", "gallery");
/**
 * Photos shipped with the build. On the server a Docker volume is mounted over
 * public/gallery, which hides anything the image puts there, so photos added
 * through the repo live here instead and are read from both folders.
 */
const GALLERY_SEED_DIR = path.join(process.cwd(), "public", "gallery-seed");
const IMAGE_EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif", ".gif"]);

/** Serialises writes so two concurrent admin saves can't interleave. */
let writeChain: Promise<unknown> = Promise.resolve();

async function ensureDir() {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

async function readJson<T>(file: string, fallback: T): Promise<T> {
  // On Vercel the deployed `data/` folder is the build-time snapshot, so Blob
  // wins when it has the file and the bundled copy seeds the very first read.
  if (blobEnabled()) {
    try {
      const stored = await readBlobJson<T>(`data/${file}`);
      if (stored !== null) return stored;
    } catch {
      /* fall through to the bundled copy rather than blanking the site */
    }
  }

  try {
    const raw = await fs.readFile(path.join(DATA_DIR, file), "utf8");
    return JSON.parse(raw) as T;
  } catch {
    // First boot (or a corrupted file): seed it and carry on.
    await writeJson(file, fallback).catch(() => {});
    return fallback;
  }
}

async function writeJson<T>(file: string, value: T): Promise<void> {
  if (blobEnabled()) {
    await writeBlobJson(`data/${file}`, value);
    return;
  }

  const run = async () => {
    await ensureDir();
    const target = path.join(DATA_DIR, file);
    const tmp = `${target}.tmp`;
    await fs.writeFile(tmp, JSON.stringify(value, null, 2), "utf8");
    await fs.rename(tmp, target);
  };
  writeChain = writeChain.then(run, run);
  await writeChain;
}

/**
 * The live server keeps `data/` across deploys, so content added to the seed
 * never reaches it on its own. These helpers copy it over exactly once: every
 * key applied is recorded in `marker`, so anything later removed in /admin
 * stays removed instead of coming back on the next deploy.
 */
async function applyOnce(
  marker: string,
  wanted: string[],
  add: (pending: string[]) => Promise<void>,
): Promise<void> {
  // A failed Blob read falls back to the bundled copy; never write that back.
  if (blobEnabled()) return;

  const applied = await readJson<string[]>(marker, []);
  const pending = wanted.filter((key) => !applied.includes(key));
  if (pending.length === 0) return;

  await add(pending);
  await writeJson(marker, [...applied, ...pending]);
}

/** New e-mail addresses and About rows, both held in profile.json. */
async function applyProfileAdditions(): Promise<void> {
  await applyOnce("emails-added.json", emailAdditions, async (pending) => {
    const current = await readJson<Profile>("profile.json", seedProfile);
    const have = current.emails ?? [];
    const missing = pending.filter((e) => !have.includes(e));
    if (missing.length === 0) return;
    await writeJson("profile.json", { ...current, emails: [...have, ...missing] });
  });

  await applyOnce("about-added.json", aboutAdditions, async (pending) => {
    const current = await readJson<Profile>("profile.json", seedProfile);
    const have = current.about ?? [];
    const missing = (seedProfile.about ?? []).filter(
      (row) =>
        pending.includes(row.id) &&
        !have.some((r) => r.id === row.id || r.label === row.label),
    );
    if (missing.length === 0) return;
    await writeJson("profile.json", { ...current, about: [...have, ...missing] });
  });
}

/** Runs once per server process, shared by concurrent first requests. */
let profileAdditionsRun: Promise<void> | null = null;

export async function getProfile(): Promise<Profile> {
  profileAdditionsRun ??= applyProfileAdditions().catch((err) => {
    console.error("Could not add new profile details to data/profile.json", err);
  });
  await profileAdditionsRun;
  return readJson<Profile>("profile.json", seedProfile);
}
export const saveProfile = (p: Profile) => writeJson("profile.json", p);

const applyLinkAdditions = () =>
  applyOnce("links-added.json", linkAdditions, async (pending) => {
    const current = await readJson<LinkItem[]>("links.json", seedLinks);
    const missing = seedLinks.filter(
      (l) =>
        pending.includes(l.id) &&
        !current.some((c) => c.id === l.id || c.url === l.url),
    );
    if (missing.length === 0) return;
    await writeJson("links.json", [...current, ...missing]);
  });

/** Runs once per server process, shared by concurrent first requests. */
let linkAdditionsRun: Promise<void> | null = null;

export async function getLinks(): Promise<LinkItem[]> {
  linkAdditionsRun ??= applyLinkAdditions().catch((err) => {
    console.error("Could not add new links to data/links.json", err);
  });
  await linkAdditionsRun;
  return readJson<LinkItem[]>("links.json", seedLinks);
}
export const saveLinks = (l: LinkItem[]) => writeJson("links.json", l);

export const getVideos = () => readJson<VideoItem[]>("videos.json", seedVideos);
export const saveVideos = (v: VideoItem[]) => writeJson("videos.json", v);

export const getReels = () => readJson<ReelItem[]>("reels.json", seedReels);
export const saveReels = (r: ReelItem[]) => writeJson("reels.json", r);

export const getNews = () => readJson<NewsItem[]>("news.json", seedNews);
export const saveNews = (n: NewsItem[]) => writeJson("news.json", n);

/**
 * A store page opened for a book that already reached the live server. Only
 * fills a link the admin has not set, and only once.
 */
const applyBookStoreAdditions = () =>
  applyOnce("books-store-added.json", bookStoreAdditions, async (pending) => {
    const current = await readJson<BookItem[]>("books.json", seedBooks);
    let changed = false;

    const next = current.map((book) => {
      if (!pending.includes(book.id) || (book.storeUrl ?? "").trim()) return book;
      const seeded = seedBooks.find((s) => s.id === book.id);
      if (!seeded?.storeUrl) return book;
      changed = true;
      return {
        ...book,
        storeUrl: seeded.storeUrl,
        storeLabel: seeded.storeLabel,
      };
    });

    if (changed) await writeJson("books.json", next);
  });

/** Runs once per server process, shared by concurrent first requests. */
let bookAdditionsRun: Promise<void> | null = null;

export async function getBooks(): Promise<BookItem[]> {
  bookAdditionsRun ??= applyBookStoreAdditions().catch((err) => {
    console.error("Could not update data/books.json", err);
  });
  await bookAdditionsRun;
  return readJson<BookItem[]>("books.json", seedBooks);
}
export const saveBooks = (b: BookItem[]) => writeJson("books.json", b);

const applyAppAdditions = () =>
  applyOnce("apps-added.json", appAdditions, async (pending) => {
    const current = await readJson<AppItem[]>("apps.json", seedApps);
    const missing = seedApps.filter(
      (a) =>
        pending.includes(a.id) &&
        !current.some((c) => c.id === a.id || c.slug === a.slug),
    );
    if (missing.length === 0) return;
    await writeJson("apps.json", [...current, ...missing]);
  });

/**
 * A store page (Play, APKPure…) opened after the app already reached the live
 * server. Only fills a link the admin has not set, and only once, so a link
 * cleared in /admin stays cleared.
 */
const applyAppStoreAdditions = () =>
  applyOnce("apps-store-added.json", appStoreAdditions, async (pending) => {
    const current = await readJson<AppItem[]>("apps.json", seedApps);
    let changed = false;

    const next = current.map((app) => {
      if (!pending.includes(app.id) || app.storeUrl.trim()) return app;
      const seeded = seedApps.find((s) => s.id === app.id);
      if (!seeded?.storeUrl) return app;
      changed = true;
      return {
        ...app,
        storeUrl: seeded.storeUrl,
        storeLabel: seeded.storeLabel,
      };
    });

    if (changed) await writeJson("apps.json", next);
  });

/** Runs once per server process, shared by concurrent first requests. */
let appAdditionsRun: Promise<void> | null = null;

export async function getApps(): Promise<AppItem[]> {
  appAdditionsRun ??= (async () => {
    // The app has to exist before a store link can be written onto it.
    await applyAppAdditions();
    await applyAppStoreAdditions();
  })().catch((err) => {
    console.error("Could not update data/apps.json", err);
  });
  await appAdditionsRun;
  return readJson<AppItem[]>("apps.json", seedApps);
}
export const saveApps = (a: AppItem[]) => writeJson("apps.json", a);

export const getMessages = () => readJson<Message[]>("messages.json", []);
export const saveMessages = (m: Message[]) => writeJson("messages.json", m);

/**
 * The gallery is filesystem-driven: drop a photo into `public/gallery` and it
 * shows up. `gallery.json` only stores the human-authored bits (caption,
 * order, hidden) so new files never need a manual entry.
 */
export async function getGallery(): Promise<GalleryPhoto[]> {
  const meta = await readJson<GalleryPhoto[]>("gallery.json", []);

  // Blob storage has no folder to walk, and uploads register themselves in
  // gallery.json, so the stored list is the whole truth there.
  if (blobEnabled()) return meta;

  // Locally the folder still drives things: drop a photo into public/gallery
  // and it shows up without touching the admin panel.
  const read = async (dir: string) => {
    try {
      return await fs.readdir(dir);
    } catch {
      return [] as string[];
    }
  };

  const [uploaded, seeded] = await Promise.all([
    read(GALLERY_DIR),
    read(GALLERY_SEED_DIR),
  ]);

  const known = new Set(meta.map((m) => m.src));
  const collect = (files: string[], urlDir: string) =>
    files
      .filter((f) => IMAGE_EXT.has(path.extname(f).toLowerCase()))
      .map<GalleryPhoto>((f) => ({
        id: f.replace(/\.[^.]+$/, ""),
        src: `${urlDir}/${f}`,
        caption: "",
        hidden: false,
      }))
      .filter((p) => !known.has(p.src));

  const extras = [
    ...collect(uploaded, "/gallery"),
    ...collect(seeded, "/gallery-seed"),
  ].sort((a, b) => a.id.localeCompare(b.id, "en", { numeric: true }));

  // Anything the admin has ordered keeps its place; new files land at the end.
  return [...meta, ...extras];
}

/** Appends freshly uploaded images, skipping any already listed. */
export async function addGalleryPhotos(srcs: string[]): Promise<void> {
  if (srcs.length === 0) return;
  const current = await readJson<GalleryPhoto[]>("gallery.json", []);
  const known = new Set(current.map((p) => p.src));

  const added = srcs
    .filter((src) => !known.has(src))
    .map<GalleryPhoto>((src) => ({
      id: (src.split("/").pop() ?? src).replace(/\.[^.]+$/, ""),
      src,
      caption: "",
      hidden: false,
    }));

  if (added.length > 0) await writeJson("gallery.json", [...current, ...added]);
}

export async function removeGalleryPhoto(src: string): Promise<void> {
  const current = await readJson<GalleryPhoto[]>("gallery.json", []);
  const next = current.filter((p) => p.src !== src);
  if (next.length !== current.length) await writeJson("gallery.json", next);
}

export const saveGallery = (g: GalleryPhoto[]) => writeJson("gallery.json", g);

export async function getStats(): Promise<Stats> {
  return readJson<Stats>("stats.json", {
    views: 0,
    updatedAt: new Date(0).toISOString(),
  });
}

export async function bumpViews(): Promise<Stats> {
  const current = await getStats();
  const next: Stats = {
    views: current.views + 1,
    updatedAt: new Date().toISOString(),
  };
  await writeJson("stats.json", next);
  return next;
}

/** Everything the public page needs, in one read. */
export async function getContent(): Promise<Content> {
  const [profile, links, videos, reels, news, books, apps, gallery] =
    await Promise.all([
      getProfile(),
      getLinks(),
      getVideos(),
      getReels(),
      getNews(),
      getBooks(),
      getApps(),
      getGallery(),
    ]);
  return {
    profile,
    links,
    videos,
    reels,
    news,
    books,
    apps: apps.filter((a) => !a.hidden),
    gallery: gallery.filter((g) => !g.hidden),
  };
}
