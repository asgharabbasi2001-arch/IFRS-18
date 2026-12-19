// Page 3: Your dates
import type { Metadata } from "next";
import Sources from "@/components/Sources";
import YearEndPicker from "@/components/YearEndPicker";
import { datesSources } from "@/lib/content";

export const metadata: Metadata = { title: "Your dates" };

export default function YourDatesPage() {
  return (
    <>
      <h1>Your dates</h1>
      <p>
        Choose your year-end month to see your first IFRS 18 year and the
        comparative year you will need to restate.
      </p>

      <YearEndPicker />

      <section className="note">
        <h2>How this is worked out</h2>
        <p>
          IFRS 18 applies to annual periods beginning on or after 1 January
          2027, and the prior year is restated. This page assumes that your
          year is 12 months long, ends on the last day of the month, and that
          you do not apply IFRS 18 early. Check the local date with SECP and
          ICAP.
        </p>
        <Sources items={datesSources} />
      </section>
    </>
  );
}
