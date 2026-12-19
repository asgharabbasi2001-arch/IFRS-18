// Page 1: Home
import Sources from "@/components/Sources";
import { introSources, keyFacts } from "@/lib/content";

export default function HomePage() {
  return (
    <>
      <h1>Preparing for IFRS 18</h1>
      <p>
        IFRS 18 is the new IFRS Accounting Standard on how financial statements
        are presented and what they disclose. It focuses on the statement of
        profit or loss, so that investors can compare companies more easily. It
        changes how performance is shown, not how it is measured.
      </p>
      <Sources items={introSources} />

      <div className="grid">
        {keyFacts.map((fact) => (
          <section className="card" key={fact.title}>
            <h2>{fact.title}</h2>
            <p className="fact-value">{fact.value}</p>
            <p>{fact.detail}</p>
            <Sources items={fact.sources} />
          </section>
        ))}
      </div>

      <section className="note">
        <h2>For companies in Pakistan</h2>
        <p>
          The dates on this site are the IASB’s own. Check with the Securities
          and Exchange Commission of Pakistan (SECP) and the Institute of
          Chartered Accountants of Pakistan (ICAP) whether, and from when, IFRS
          18 applies to your company locally.
        </p>
      </section>
    </>
  );
}
