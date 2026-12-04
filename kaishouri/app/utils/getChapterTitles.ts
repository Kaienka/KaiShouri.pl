import fs from "fs";
import path from "path";

export function getChapterTitles(fic: string): (string | null)[] {
  const folderPath = path.join(process.cwd(), "fanfictions", fic, "chapters");

  const files = fs
    .readdirSync(folderPath, { withFileTypes: true })
    .filter((d) => d.isFile() && d.name.endsWith(".html"))
    .map((d) => ({
      fullPath: path.join(folderPath, d.name),
      num: parseInt(d.name.replace(".html", ""), 10),
    }))
    .sort((a, b) => a.num - b.num);

  return files.map((file) => {
    const content = fs.readFileSync(file.fullPath, "utf-8");
    const match = content.match(/<h2[^>]*>([\s\S]*?)<\/h2>/i);
    if (!match) return null;
    return match[1].replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim() || null;
  });
}
