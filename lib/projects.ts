import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { Project } from "@/types/project";

const projectsDirectory = path.join(process.cwd(), "content", "projects");

export function getProjects(): Project[] {
  return fs
    .readdirSync(projectsDirectory)
    .filter((fileName) => fileName.endsWith(".mdx"))
    .map((fileName) => {
      const filePath = path.join(projectsDirectory, fileName);
      const { data } = matter(fs.readFileSync(filePath, "utf8"));
      return data as Project;
    })
    .sort((a, b) => {
      const orderDifference =
        (a.order ?? Number.MAX_SAFE_INTEGER) - (b.order ?? Number.MAX_SAFE_INTEGER);
      return orderDifference || Number(b.year) - Number(a.year);
    });
}
