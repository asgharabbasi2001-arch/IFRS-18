// Page 2: What changes
import type { Metadata } from "next";
import Sources from "@/components/Sources";
import { changes } from "@/lib/content";

export const metadata: Metadata = { title: "What changes" };

export default function WhatChangesPage() {
  return (
    <>
      <h1>What changes</h1>
      <p>The five main changes when a company moves from IAS 1 to IFRS 18.</p>

      {changes.map((change, index) => (
        <section className="card" key={change.title}>
          <h2>
            {index + 1}. {change.title}
          </h2>
          <p>{change.text}</p>
          <Sources items={change.sources} />
        </section>
      ))}
    </>
  );
}
