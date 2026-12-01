"use client";

import { useMemo, useState } from "react";
import {
  DEFAULT_CONFIG,
  FONTS,
  buildHtml,
  googleFontsHref,
  type PortfolioConfig,
  type Project,
} from "@/lib/portfolio-template";

const inputClass =
  "w-full rounded-md border border-neutral-300 px-3 py-1.5 text-sm focus:border-neutral-900 focus:outline-none";

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="block text-sm font-medium">{label}</span>
      {hint && <span className="block text-xs text-neutral-500 mb-1">{hint}</span>}
      {children}
    </label>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="space-y-3 border-t border-neutral-200 pt-5">
      <legend className="text-xs font-semibold uppercase tracking-wide text-neutral-500 pr-2">
        {title}
      </legend>
      {children}
    </fieldset>
  );
}

function Segmented<T extends string>({
  value,
  options,
  onChange,
  label,
}: {
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
  label: string;
}) {
  return (
    <div role="group" aria-label={label} className="inline-flex rounded-md border border-neutral-300 p-0.5 text-sm">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          onClick={() => onChange(o.value)}
          aria-pressed={o.value === value}
          className={`rounded px-3 py-1 ${
            o.value === value ? "bg-neutral-900 text-white" : "text-neutral-700 hover:bg-neutral-100"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

function FontPicker({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (name: string) => void;
}) {
  return (
    <div>
      <span className="block text-sm font-medium mb-1">{label}</span>
      <div
        role="radiogroup"
        aria-label={label}
        className="grid max-h-48 grid-cols-2 gap-1 overflow-y-auto rounded-md border border-neutral-300 p-1"
      >
        {FONTS.map((f) => (
          <button
            key={f.name}
            type="button"
            role="radio"
            aria-checked={f.name === value}
            onClick={() => onChange(f.name)}
            style={{ fontFamily: `"${f.name}"` }}
            className={`truncate rounded px-2 py-1.5 text-left text-base ${
              f.name === value ? "bg-neutral-900 text-white" : "hover:bg-neutral-100"
            }`}
          >
            {f.name}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function LayoutGenerator() {
  const [cfg, setCfg] = useState<PortfolioConfig>(DEFAULT_CONFIG);
  const [view, setView] = useState<"preview" | "code">("preview");
  const [copied, setCopied] = useState(false);

  const set = <K extends keyof PortfolioConfig>(key: K, value: PortfolioConfig[K]) =>
    setCfg((c) => ({ ...c, [key]: value }));

  const setProject = (i: number, patch: Partial<Project>) =>
    setCfg((c) => ({
      ...c,
      projects: c.projects.map((p, j) => (j === i ? { ...p, ...patch } : p)),
    }));

  const previewHtml = useMemo(() => buildHtml(cfg, { preview: true }), [cfg]);
  const outputHtml = useMemo(() => buildHtml(cfg), [cfg]);
  const allFontsHref = useMemo(() => googleFontsHref(FONTS.map((f) => f.name)), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(outputHtml);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: fall back to selecting the code so Cmd/Ctrl+C works.
      setView("code");
    }
  }

  function download() {
    const url = URL.createObjectURL(new Blob([outputHtml], { type: "text/html" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "index.html";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[26rem_1fr]">
      {/* Loads every picker font once so the font buttons render in their own typeface. */}
      <link rel="stylesheet" href={allFontsHref} precedence="default" />

      <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
        <Section title="Text">
          <Field label="Your name">
            <input className={inputClass} value={cfg.siteName} onChange={(e) => set("siteName", e.target.value)} />
          </Field>
          <Field label="Tagline" hint="One line under your name in the header.">
            <input className={inputClass} value={cfg.tagline} onChange={(e) => set("tagline", e.target.value)} />
          </Field>
          <Field label="Statement title">
            <input className={inputClass} value={cfg.statementTitle} onChange={(e) => set("statementTitle", e.target.value)} />
          </Field>
          <Field label="Statement" hint="Why you took this class and what you made. Leave a blank line for a new paragraph.">
            <textarea className={inputClass} rows={6} value={cfg.statement} onChange={(e) => set("statement", e.target.value)} />
          </Field>
        </Section>

        <Section title="Fonts">
          <FontPicker label="Heading font" value={cfg.headingFont} onChange={(v) => set("headingFont", v)} />
          <FontPicker label="Body font" value={cfg.bodyFont} onChange={(v) => set("bodyFont", v)} />
        </Section>

        <Section title="Layout">
          <div>
            <span className="block text-sm font-medium mb-1">Navigation</span>
            <Segmented
              label="Navigation position"
              value={cfg.navPosition}
              onChange={(v) => set("navPosition", v)}
              options={[
                { value: "top", label: "Top" },
                { value: "sidebar", label: "Sidebar" },
              ]}
            />
          </div>
          <div>
            <span className="block text-sm font-medium mb-1">Header height</span>
            <Segmented
              label="Header height"
              value={cfg.headerHeight}
              onChange={(v) => set("headerHeight", v)}
              options={[
                { value: "small", label: "Small" },
                { value: "medium", label: "Medium" },
                { value: "large", label: "Large" },
              ]}
            />
          </div>
          <div className="flex gap-4">
            {(
              [
                ["bgColor", "Background"],
                ["textColor", "Text"],
                ["accentColor", "Accent"],
              ] as const
            ).map(([key, label]) => (
              <label key={key} className="text-sm">
                <span className="block font-medium mb-1">{label}</span>
                <input
                  type="color"
                  value={cfg[key]}
                  onChange={(e) => set(key, e.target.value)}
                  className="h-9 w-16 cursor-pointer rounded border border-neutral-300"
                />
              </label>
            ))}
          </div>
        </Section>

        <Section title="Images">
          <p className="text-xs text-neutral-500">
            Upload each image to Neocities, then type its path here (like{" "}
            <code className="font-mono">images/poster.jpg</code>) or paste a full web address.
            Empty fields use a placeholder.
          </p>
          <Field label="Logo" hint="Optional. Shows in the top-left corner next to your name.">
            <input className={inputClass} placeholder="images/logo.png" value={cfg.logo} onChange={(e) => set("logo", e.target.value)} />
          </Field>
          <Field label="Header (cover) image">
            <input className={inputClass} placeholder="images/header.jpg" value={cfg.headerImage} onChange={(e) => set("headerImage", e.target.value)} />
          </Field>
          <Field label="Page background image">
            <input className={inputClass} placeholder="images/background.jpg" value={cfg.backgroundImage} onChange={(e) => set("backgroundImage", e.target.value)} />
          </Field>
        </Section>

        {cfg.projects.map((p, i) => (
          <Section key={i} title={i < 3 ? `Assignment ${i + 1}` : "Final project"}>
            <Field label="Title">
              <input className={inputClass} value={p.title} onChange={(e) => setProject(i, { title: e.target.value })} />
            </Field>
            <Field label="Description">
              <textarea className={inputClass} rows={2} value={p.description} onChange={(e) => setProject(i, { description: e.target.value })} />
            </Field>
            <Field label="Image" hint="A screenshot or still of the project.">
              <input className={inputClass} placeholder={`images/${["poster", "comic", "animation", "final"][i]}.jpg`} value={p.image} onChange={(e) => setProject(i, { image: e.target.value })} />
            </Field>
            <Field label="Link" hint="A page or file on your site, or any web address.">
              <input className={inputClass} placeholder="https://" value={p.link} onChange={(e) => setProject(i, { link: e.target.value })} />
            </Field>
          </Section>
        ))}
      </form>

      <div className="lg:sticky lg:top-6 lg:self-start">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <Segmented
            label="View"
            value={view}
            onChange={setView}
            options={[
              { value: "preview", label: "Preview" },
              { value: "code", label: "Code" },
            ]}
          />
          <div className="flex gap-2">
            <button
              type="button"
              onClick={copy}
              className="rounded-md bg-neutral-900 px-3 py-1.5 text-sm text-white hover:bg-neutral-700"
            >
              {copied ? "Copied!" : "Copy HTML"}
            </button>
            <button
              type="button"
              onClick={download}
              className="rounded-md border border-neutral-300 px-3 py-1.5 text-sm hover:bg-neutral-100"
            >
              Download index.html
            </button>
          </div>
        </div>

        {view === "preview" ? (
          <iframe
            title="Portfolio preview"
            srcDoc={previewHtml}
            className="h-[calc(100svh-9rem)] w-full rounded-md border border-neutral-300 bg-white"
          />
        ) : (
          <textarea
            readOnly
            aria-label="Generated HTML"
            value={outputHtml}
            onFocus={(e) => e.currentTarget.select()}
            className="h-[calc(100svh-9rem)] w-full resize-none rounded-md border border-neutral-300 bg-neutral-50 p-3 font-mono text-xs"
          />
        )}
        <p className="mt-3 text-xs text-neutral-500">
          On Neocities: open your site, click <em>Edit</em> next to index.html, select all, paste, save.
        </p>
      </div>
    </div>
  );
}
