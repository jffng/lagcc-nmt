"use client";

import { useState } from "react";
import type { AnimationSubmission } from "@/lib/assignment3";

// iPhone 15 screen is 393 × 852 pt.
const PHONE_RATIO = 393 / 852;

type Orientation = "portrait" | "landscape";

export default function AnimationViewer({
  submissions,
}: {
  submissions: AnimationSubmission[];
}) {
  const [index, setIndex] = useState(0);
  // null = follow the video's own shape; a click on the toggle overrides it.
  const [override, setOverride] = useState<Orientation | null>(null);
  const [detected, setDetected] = useState<Orientation>("portrait");
  const current = submissions[index];
  const orientation = override ?? detected;
  const landscape = orientation === "landscape";

  function selectStudent(i: number) {
    setIndex(i);
    setOverride(null);
  }

  return (
    <div className="grid gap-10 md:grid-cols-[14rem_1fr]">
      <nav aria-label="Students">
        <ul className="flex flex-wrap gap-2 md:flex-col md:gap-1">
          {submissions.map((s, i) => (
            <li key={s.id}>
              <button
                onClick={() => selectStudent(i)}
                aria-current={i === index}
                className={`w-full rounded-md px-3 py-1.5 text-left text-sm ${
                  i === index
                    ? "bg-neutral-900 text-white"
                    : "text-neutral-700 hover:bg-neutral-100"
                }`}
              >
                {s.name}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex flex-col items-center">
        <div
          className="relative max-w-full"
          style={{
            width: landscape
              ? `min(46rem, 100%, calc((100svh - 12rem) * ${1 / PHONE_RATIO}))`
              : `min(20rem, 85vw, calc((100svh - 12rem) * 0.46))`,
          }}
        >
          {/* side buttons */}
          {landscape ? (
            <>
              <span className="absolute -top-[1%] left-[14%] h-[3%] w-[4%] rounded-t bg-neutral-700" />
              <span className="absolute -top-[1%] left-[21%] h-[3%] w-[7%] rounded-t bg-neutral-700" />
              <span className="absolute -top-[1%] left-[30%] h-[3%] w-[7%] rounded-t bg-neutral-700" />
              <span className="absolute -bottom-[1%] left-[24%] h-[3%] w-[11%] rounded-b bg-neutral-700" />
            </>
          ) : (
            <>
              <span className="absolute -left-[1%] top-[14%] h-[4%] w-[1.5%] rounded-l bg-neutral-700" />
              <span className="absolute -left-[1%] top-[21%] h-[7%] w-[1.5%] rounded-l bg-neutral-700" />
              <span className="absolute -left-[1%] top-[30%] h-[7%] w-[1.5%] rounded-l bg-neutral-700" />
              <span className="absolute -right-[1%] top-[24%] h-[11%] w-[1.5%] rounded-r bg-neutral-700" />
            </>
          )}

          {/* body */}
          <div
            className={`bg-neutral-900 shadow-xl ring-1 ring-neutral-700 ${
              landscape ? "rounded-[6.5%/14%] p-[1.4%]" : "rounded-[14%/6.5%] p-[3%]"
            }`}
          >
            {/* screen */}
            <div
              className={`relative w-full overflow-hidden bg-black ${
                landscape ? "rounded-[5.3%/11.5%]" : "rounded-[11.5%/5.3%]"
              }`}
              style={{ aspectRatio: landscape ? 1 / PHONE_RATIO : PHONE_RATIO }}
            >
              {/* Keyed by student so switching resets playback. */}
              <video
                key={current.id}
                src={`${current.src}#t=0.1`}
                controls
                playsInline
                preload="metadata"
                aria-label={`${current.name}'s animation`}
                onLoadedMetadata={(e) => {
                  const { videoWidth, videoHeight } = e.currentTarget;
                  setDetected(videoWidth > videoHeight ? "landscape" : "portrait");
                }}
                className="absolute inset-0 h-full w-full object-contain"
              />
              {/* Dynamic Island */}
              {landscape ? (
                <span className="pointer-events-none absolute left-[1.6%] top-1/2 h-[30%] w-[1.7%] -translate-y-1/2 rounded-full bg-black" />
              ) : (
                <span className="pointer-events-none absolute left-1/2 top-[1.6%] h-[3.4%] w-[30%] -translate-x-1/2 rounded-full bg-black" />
              )}
            </div>
          </div>
        </div>

        <div
          role="group"
          aria-label="Orientation"
          className="mt-6 inline-flex rounded-md border border-neutral-300 p-0.5 text-sm"
        >
          {(["portrait", "landscape"] as const).map((o) => (
            <button
              key={o}
              onClick={() => setOverride(o)}
              aria-pressed={o === orientation}
              className={`rounded px-3 py-1 capitalize ${
                o === orientation
                  ? "bg-neutral-900 text-white"
                  : "text-neutral-700 hover:bg-neutral-100"
              }`}
            >
              {o}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
