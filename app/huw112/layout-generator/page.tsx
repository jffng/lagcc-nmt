import type { Metadata } from "next";
import Link from "next/link";
import LayoutGenerator from "./LayoutGenerator";

export const metadata: Metadata = {
  title: "Portfolio Layout Generator",
};

export default function LayoutGeneratorPage() {
  return (
    <main className="px-6 py-16 max-w-[110rem]">
      <Link href="/huw112" className="text-sm text-neutral-500 hover:underline">
        ← HUW112
      </Link>
      <h1 className="text-2xl font-semibold mt-4 mb-2">
        Portfolio Layout Generator
      </h1>
      <p className="text-sm text-neutral-600 mb-8 max-w-2xl">
        Pick your fonts, navigation, and cover image, fill in your links, then copy the
        generated code into your Neocities <code className="font-mono">index.html</code>.
      </p>
      <LayoutGenerator />
    </main>
  );
}
