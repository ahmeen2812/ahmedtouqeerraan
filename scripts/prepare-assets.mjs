import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const PORTRAIT_SRC = path.join(ROOT, "portrait");
const PROJECTS_SRC = path.join(ROOT, "projects");
const PUBLIC_IMAGES = path.join(ROOT, "public", "images");

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function convertToWebp(srcPath, destPath, options = {}) {
  ensureDir(path.dirname(destPath));
  if (fs.existsSync(destPath)) return;
  let pipeline = sharp(srcPath).rotate();
  if (options.resize) {
    pipeline = pipeline.resize(options.resize);
  }
  await pipeline.webp({ quality: options.quality ?? 84 }).toFile(destPath);
}

async function processPortraits() {
  const outDir = path.join(PUBLIC_IMAGES, "portrait");
  ensureDir(outDir);

  const mono = path.join(PORTRAIT_SRC, "Monochrome Studio Portrait in Formal Attire.png");
  const light = path.join(PORTRAIT_SRC, "light.png");
  const studio = path.join(PORTRAIT_SRC, "Studio Portrait of a Young Man.png");
  const study = path.join(PORTRAIT_SRC, "Study.png");
  const superior = path.join(PORTRAIT_SRC, "superior.png");

  await convertToWebp(mono, path.join(outDir, "portrait-dark.webp"), {
    resize: { width: 1400, withoutEnlargement: true },
    quality: 88,
  });
  await convertToWebp(light, path.join(outDir, "portrait-light.webp"), {
    resize: { width: 1400, withoutEnlargement: true },
    quality: 88,
  });
  await convertToWebp(studio, path.join(outDir, "portrait-alt.webp"), {
    resize: { width: 1400, withoutEnlargement: true },
    quality: 88,
  });
  if (fs.existsSync(study)) {
    await convertToWebp(study, path.join(outDir, "study.webp"), {
      resize: { width: 1600, withoutEnlargement: true },
      quality: 88,
    });
  }
  if (fs.existsSync(superior)) {
    await convertToWebp(superior, path.join(outDir, "superior.webp"), {
      resize: { width: 1600, withoutEnlargement: true },
      quality: 88,
    });
  }

  // Google Person Schema recommended 1:1, 4:3, and 16:9 crops
  await convertToWebp(mono, path.join(outDir, "portrait-square.webp"), {
    resize: { width: 1200, height: 1200, fit: "cover", position: "top" },
    quality: 88,
  });
  await convertToWebp(mono, path.join(outDir, "portrait-4x3.webp"), {
    resize: { width: 1200, height: 900, fit: "cover", position: "top" },
    quality: 88,
  });
  await convertToWebp(mono, path.join(outDir, "portrait-wide.webp"), {
    resize: { width: 1600, height: 900, fit: "cover", position: "top" },
    quality: 88,
  });

  console.log("Portraits processed.");
}

async function processHeroComposites() {
  const heroSrc = path.join(PROJECTS_SRC, "hero");
  const heroOut = path.join(PUBLIC_IMAGES, "hero");
  ensureDir(heroOut);

  const files = fs.readdirSync(heroSrc).filter((f) => /\.(png|jpe?g|webp)$/i.test(f));
  for (const file of files) {
    const base = slugify(path.parse(file).name);
    await convertToWebp(path.join(heroSrc, file), path.join(heroOut, `${base}.webp`), {
      resize: { width: 1920, withoutEnlargement: true },
      quality: 85,
    });
  }
  console.log("Hero composites processed.");
}

async function processProducts() {
  const prodSrc = path.join(PROJECTS_SRC, "products");
  const prodOut = path.join(PUBLIC_IMAGES, "products");
  ensureDir(prodOut);

  const manifest = {};
  const dirs = fs.readdirSync(prodSrc, { withFileTypes: true }).filter((d) => d.isDirectory());

  for (const dir of dirs) {
    const slug = slugify(dir.name.replace(/^\d+_/, ""));
    const srcDir = path.join(prodSrc, dir.name);
    const destDir = path.join(prodOut, slug);
    ensureDir(destDir);

    const files = fs
      .readdirSync(srcDir)
      .filter((f) => /\.(png|jpe?g|webp)$/i.test(f))
      .sort();

    const screens = [];
    let showcase = "";

    for (const file of files) {
      const base = slugify(path.parse(file).name);
      const outFile = `${base}.webp`;
      await convertToWebp(path.join(srcDir, file), path.join(destDir, outFile), {
        resize: { width: 1800, withoutEnlargement: true },
        quality: 84,
      });
      const publicPath = `/images/products/${slug}/${outFile}`;
      if (file.includes("showcase")) {
        showcase = publicPath;
      } else {
        screens.push({ file: outFile, path: publicPath });
      }
    }
    manifest[slug] = { showcase, screens };
  }
  return manifest;
}

async function processCategory(categoryName, skipFolders = []) {
  const catSrc = path.join(PROJECTS_SRC, categoryName);
  const catOut = path.join(PUBLIC_IMAGES, "projects", categoryName);
  ensureDir(catOut);

  const result = { rootFiles: [], folders: {} };
  const entries = fs.readdirSync(catSrc, { withFileTypes: true });

  // Root image files (e.g. google-addons-development, google-ads, meta-ads)
  const rootImages = entries
    .filter((e) => e.isFile() && /\.(png|jpe?g|webp)$/i.test(e.name))
    .map((e) => e.name)
    .sort();

  for (let i = 0; i < rootImages.length; i++) {
    const file = rootImages[i];
    const pad = String(i + 1).padStart(3, "0");
    const base = slugify(path.parse(file).name);
    const outFile = `${pad}-${base}.webp`;
    await convertToWebp(path.join(catSrc, file), path.join(catOut, outFile), {
      resize: { width: 1600, withoutEnlargement: true },
      quality: 82,
    });
    result.rootFiles.push(`/images/projects/${categoryName}/${outFile}`);
  }

  // Subfolder projects
  const subdirs = entries
    .filter((e) => e.isDirectory() && !skipFolders.includes(e.name))
    .sort((a, b) => a.name.localeCompare(b.name));

  for (const dir of subdirs) {
    const folderSlug = slugify(dir.name);
    const srcDir = path.join(catSrc, dir.name);
    const destDir = path.join(catOut, folderSlug);
    ensureDir(destDir);

    const imgs = fs
      .readdirSync(srcDir)
      .filter((f) => /\.(png|jpe?g|webp)$/i.test(f))
      .sort();

    const converted = [];
    for (let i = 0; i < imgs.length; i++) {
      const file = imgs[i];
      const pad = String(i + 1).padStart(2, "0");
      const base = slugify(path.parse(file).name);
      const outFile = `${pad}-${base}.webp`;
      await convertToWebp(path.join(srcDir, file), path.join(destDir, outFile), {
        resize: { width: 1600, withoutEnlargement: true },
        quality: 82,
      });
      converted.push(`/images/projects/${categoryName}/${folderSlug}/${outFile}`);
    }
    result.folders[dir.name] = { slug: folderSlug, images: converted };
  }

  return result;
}

async function main() {
  ensureDir(PUBLIC_IMAGES);
  await processPortraits();
  await processHeroComposites();
  const products = await processProducts();

  const categories = {
    "web-development": await processCategory("web-development"),
    "ai-business-automation": await processCategory("ai-business-automation"),
    "cloud-technology-solutions": await processCategory("cloud-technology-solutions"),
    "google-addons-development": await processCategory("google-addons-development"),
    "google-ads": await processCategory("google-ads"),
    "meta-ads": await processCategory("meta-ads"),
  };

  const manifestPath = path.join(ROOT, "scripts", "asset-manifest.json");
  fs.writeFileSync(manifestPath, JSON.stringify({ products, categories }, null, 2));
  console.log("Asset manifest written to", manifestPath);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
