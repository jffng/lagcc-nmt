import type { Metadata } from "next";
import Link from "next/link";
import { listAnimations } from "@/lib/assignment3";
import AnimationViewer from "./AnimationViewer";

export const metadata: Metadata = {
  title: "Assignment 3 — Animation",
};

export default function Assignment3Page() {
  const submissions = listAnimations();

  return (
    <main className="max-w-5xl px-6 py-16">
      <Link href="/huw112" className="text-sm text-neutral-500 hover:underline">
        ← HUW112
      </Link>
      <h1 className="text-2xl font-semibold mt-4 mb-8">Assignment 3: Animation</h1>
      {submissions.length === 0 ? (
        <p className="text-sm text-neutral-600">
          No submissions yet. Add videos to{" "}
          <code className="font-mono">public/assignment3/&lt;student-name&gt;.mp4</code>, then
          rebuild.
        </p>
      ) : (
        <AnimationViewer submissions={submissions} />
      )}
    </main>
  );
}
