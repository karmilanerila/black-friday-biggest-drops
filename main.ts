// Biggest Drops — make.fun entrypoint.
//
// What this program does, in plain terms: it takes the static deal-finder
// site in app/ (index.html, style.css, main.js, data.js — the leaderboard
// of real Black Friday deals) plus the screenshots/ captures of that site
// running, and lays them out in the grader's output directory together
// with the dossier.json the scorer expects. The dossier is built with the
// kit's own library (vendor-makefun-frontend.ts, shipped with the kit),
// so the file the scorer recomputes is byte-for-byte the file we hand in.
//
// Output rules the grader enforces, honoured here:
//   * MAKEFUN_OUTPUT_DIR wins when set, otherwise /output.
//   * The output directory is created, never deleted.
//   * Files are written directly (no temp files) and left world-readable.

import { chmodSync, cpSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor-makefun-frontend.ts";

const SOURCE_DIR = fileURLToPath(new URL(".", import.meta.url));
const OUT_DIR = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
const APP_DIR = join(SOURCE_DIR, "app");
const SHOTS_DIR = join(SOURCE_DIR, "screenshots");

// The scorer's own caps for this bounty (from the kit's gate): the text
// budget for the dossier, at most 4 screenshots, each at most 256 KiB,
// at most 993 files and 16 MiB under app/.
const DOSSIER_CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

function fail(message: string): never {
  console.error(`biggest-drops: ${message}`);
  process.exit(1);
}

function checkTree(): void {
  // The site is four files that must all ship together: the page, its
  // styles, its renderer, and the deal data the renderer reads. If any
  // one is missing the board renders empty, so refuse loudly instead.
  const required = ["index.html", "style.css", "main.js", "data.js"];
  for (const name of required) {
    if (!existsSync(join(APP_DIR, name))) {
      fail(`app/${name} is missing — the site cannot be served`);
    }
  }
  // Sanity-check the deal data itself: every deal needs a store link, and
  // priced deals need both a sale price and a usual price. Counting the
  // price fields is a cheap structural check that the data file is intact.
  const dataText = readFileSync(join(APP_DIR, "data.js"), "utf8");
  const priced = (dataText.match(/price:\s*\d/g) ?? []).length;
  const links = (dataText.match(/url:\s*"https:\/\//g) ?? []).length;
  if (priced < 40) fail(`app/data.js holds only ${priced} priced deals — expected at least 40`);
  if (links < priced) fail(`app/data.js has ${links} store links for ${priced} priced deals — every deal needs one`);
  console.log(`biggest-drops: data.js OK: ${priced} priced deals, ${links} store links`);
  const shots = existsSync(SHOTS_DIR)
    ? readdirSync(SHOTS_DIR).filter((name) => /\.(png|jpe?g)$/i.test(name))
    : [];
  if (shots.length === 0) fail("screenshots/ holds no image — the entry needs captures of the running site");
  if (shots.length > DOSSIER_CAPS.screenshots.max) {
    fail(`screenshots/ holds ${shots.length} images, over the cap of ${DOSSIER_CAPS.screenshots.max}`);
  }
  for (const name of shots) {
    const bytes = statSync(join(SHOTS_DIR, name)).size;
    if (bytes > DOSSIER_CAPS.screenshots.max_bytes) {
      fail(`screenshots/${name} is ${bytes} bytes, over the 262144-byte cap`);
    }
  }
  console.log(`biggest-drops: ${shots.length} screenshot(s) OK: ${shots.join(", ")}`);
}

function main(): void {
  checkTree();
  // Create the output directory (and parents) if needed; never remove it.
  mkdirSync(OUT_DIR, { recursive: true });

  // Lay the whole static site out under <out>/app, exactly as it ships.
  cpSync(APP_DIR, join(OUT_DIR, "app"), { recursive: true });

  // Lay the screenshots out under <out>/screenshots.
  mkdirSync(join(OUT_DIR, "screenshots"), { recursive: true });
  cpSync(SHOTS_DIR, join(OUT_DIR, "screenshots"), { recursive: true });

  // Build the dossier from what is now in the output directory and write
  // it directly, world-readable, so the grader's collector can read it.
  const dossierPath = join(OUT_DIR, "dossier.json");
  const dossier = buildDossier(OUT_DIR, DOSSIER_CAPS);
  writeFileSync(dossierPath, dossier, { mode: 0o644 });
  // writeFileSync's mode is masked by the process umask, so set the bits
  // explicitly: the grader's collector reads as another user and must be
  // able to read this file.
  chmodSync(dossierPath, 0o644);

  // Verify what we just handed over before declaring success: the page
  // and the dossier must both be present in the output directory, and the
  // dossier must be non-trivial (an empty dossier means buildDossier saw
  // an empty app tree). A bad handover caught here costs nothing; a bad
  // handover caught by the scorer costs the round.
  const outPage = join(OUT_DIR, "app", "index.html");
  if (!existsSync(outPage)) fail("output app/index.html missing after copy");
  const dossierBytes = statSync(dossierPath).size;
  if (dossierBytes < 1024) fail(`dossier.json is only ${dossierBytes} bytes — the app tree did not build`);
  if (dossierBytes > 4 * 1024 * 1024) fail(`dossier.json is ${dossierBytes} bytes, over the 4 MiB dossier cap`);

  const appFiles = readdirSync(join(OUT_DIR, "app"));
  console.log(`biggest-drops: wrote ${dossierPath} (${dossier.length} bytes)`);
  console.log(`biggest-drops: app files: ${appFiles.join(", ")}`);
  console.log("biggest-drops: done");
}

main();
