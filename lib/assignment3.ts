import { existsSync, readdirSync } from "node:fs";
import path from "node:path";

const ASSIGNMENT_DIR = path.join(process.cwd(), "public", "assignment3");
const VIDEO_FILE = /\.(mp4|webm|mov)$/i;

export type AnimationSubmission = {
  id: string;
  name: string;
  src: string;
};

function displayName(file: string): string {
  const base = file.replace(/\.[^.]+$/, "");
  const spaced = base.replace(/[-_]+/g, " ").trim();
  if (spaced !== spaced.toLowerCase()) return spaced;
  return spaced.replace(/\b\w/g, (c) => c.toUpperCase());
}

// Reads public/assignment3/<student-name>.mp4 at build time.
export function listAnimations(): AnimationSubmission[] {
  if (!existsSync(ASSIGNMENT_DIR)) return [];

  return readdirSync(ASSIGNMENT_DIR, { withFileTypes: true })
    .filter((e) => e.isFile() && !e.name.startsWith(".") && VIDEO_FILE.test(e.name))
    .map((e) => ({
      id: e.name,
      name: displayName(e.name),
      src: `/assignment3/${encodeURIComponent(e.name)}`,
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
}
