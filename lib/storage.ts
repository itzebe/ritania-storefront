import "server-only";
import { promises as fs } from "node:fs";
import path from "node:path";

const REPO = process.env.GITHUB_REPO;
const TOKEN = process.env.GITHUB_TOKEN;
const BRANCH = process.env.GITHUB_BRANCH || "main";

/**
 * Products and orders live in this repo. On Vercel the filesystem is read-only,
 * so writes go through the GitHub Contents API using a fine-grained token.
 * Without a token the site still reads the committed files (read-only mode).
 */
const githubEnabled = Boolean(REPO && TOKEN);
const localWritesAllowed = process.env.NODE_ENV !== "production";

/** True when changes can be persisted (GitHub in production, disk in dev). */
export const canWrite = githubEnabled || localWritesAllowed;

type GhFile = { content: Buffer; sha: string };

async function ghRequest(url: string, init: RequestInit = {}) {
  const res = await fetch(url, {
    ...init,
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      ...(init.headers ?? {}),
    },
    cache: "no-store",
  });
  return res;
}

async function ghGet(filePath: string): Promise<GhFile | null> {
  const url = `https://api.github.com/repos/${REPO}/contents/${filePath}?ref=${BRANCH}`;
  const res = await ghRequest(url);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`GitHub read failed (${res.status}) for ${filePath}`);
  const data = (await res.json()) as { content?: string; sha: string; encoding?: string };
  return { content: Buffer.from(data.content ?? "", "base64"), sha: data.sha };
}

async function ghPut(filePath: string, body: Buffer, message: string, sha?: string) {
  const url = `https://api.github.com/repos/${REPO}/contents/${filePath}`;
  const res = await ghRequest(url, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      message,
      content: body.toString("base64"),
      branch: BRANCH,
      ...(sha ? { sha } : {}),
    }),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`GitHub write failed (${res.status}): ${text.slice(0, 300)}`);
  }
}

const READABLE_PREFIXES = ["data/", "public/uploads/"];

function localPath(filePath: string) {
  if (!READABLE_PREFIXES.some((prefix) => filePath.startsWith(prefix))) {
    throw new Error(`Refusing to read outside the content folders: ${filePath}`);
  }
  return path.join(/*turbopackIgnore: true*/ process.cwd(), filePath);
}

export async function readFileBuffer(filePath: string): Promise<Buffer | null> {
  if (githubEnabled) {
    const file = await ghGet(filePath);
    return file?.content ?? null;
  }
  try {
    return await fs.readFile(localPath(filePath));
  } catch (err) {
    const code = (err as NodeJS.ErrnoException).code;
    if (code !== "ENOENT") console.error(`Could not read ${filePath}:`, err);
    return null;
  }
}

export async function readJson<T>(filePath: string, fallback: T): Promise<T> {
  const buf = await readFileBuffer(filePath);
  if (!buf) return fallback;
  try {
    return JSON.parse(buf.toString("utf8")) as T;
  } catch {
    return fallback;
  }
}

/** Writes text; retries once if the file changed underneath us (409). */
export async function writeText(filePath: string, text: string, message: string) {
  if (!githubEnabled) {
    if (!localWritesAllowed) throw new Error("WRITE_DISABLED");
    await fs.mkdir(path.dirname(localPath(filePath)), { recursive: true });
    await fs.writeFile(localPath(filePath), text, "utf8");
    return;
  }
  for (let attempt = 0; attempt < 2; attempt++) {
    const existing = await ghGet(filePath);
    try {
      await ghPut(filePath, Buffer.from(text, "utf8"), message, existing?.sha);
      return;
    } catch (err) {
      if (attempt === 1) throw err;
    }
  }
}

export async function writeBinary(filePath: string, data: Buffer, message: string) {
  if (!githubEnabled) {
    if (!localWritesAllowed) throw new Error("WRITE_DISABLED");
    await fs.mkdir(path.dirname(localPath(filePath)), { recursive: true });
    await fs.writeFile(localPath(filePath), data);
    return;
  }
  await ghPut(filePath, data, message);
}
