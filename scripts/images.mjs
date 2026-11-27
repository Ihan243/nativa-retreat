import sharp from "sharp";
import fs from "node:fs/promises";
export async function optimizeImages() {
  const files = (await fs.readdir("public/images")).filter((f) =>
    f.endsWith(".webp"),
  );
  await Promise.all(
    files.map(async (file) => {
      const src = "public/images/" + file,
        base = "dist/images/" + file.slice(0, -5);
      await sharp(src)
        .resize({ width: 1500, withoutEnlargement: true })
        .webp({ quality: 73 })
        .toFile(base + ".webp");
      await sharp(src)
        .resize({ width: 450, height: 650, fit: "cover" })
        .avif({ quality: 43, effort: 4 })
        .toFile(base + "-mobile.avif");
      await sharp(src)
        .resize({
          width: 640,
          height: 700,
          fit: "inside",
          withoutEnlargement: true,
        })
        .webp({ quality: 62 })
        .toFile(base + "-small.webp");
    }),
  );
}
