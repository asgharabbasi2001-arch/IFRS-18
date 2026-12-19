// Page 4: Checklist
import type { Metadata } from "next";
import Checklist from "@/components/Checklist";

export const metadata: Metadata = { title: "Checklist" };

export default function ChecklistPage() {
  return (
    <>
      <h1>Transition checklist</h1>
      <p>
        Eight suggested tasks, based on the changes described on this site.
        This is not an official IFRS Foundation list.
      </p>

      <Checklist />

      <p className="source">
        Your ticks are saved only in this browser, on this device. Clearing your
        browser data removes them.
      </p>
    </>
  );
}
