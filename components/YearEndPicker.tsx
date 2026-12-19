"use client"; // Runs in the browser, because it responds to the user's choice.

import { useState } from "react";
import { months, transitionDates } from "@/lib/dates";

export default function YearEndPicker() {
  // The chosen month: 1 = January ... 12 = December. 0 = nothing chosen yet.
  const [month, setMonth] = useState(0);
  const dates = month > 0 ? transitionDates(month) : null;

  return (
    <>
      <div className="field">
        <label htmlFor="year-end">Month your financial year ends</label>
        <select
          id="year-end"
          value={month}
          onChange={(event) => setMonth(Number(event.target.value))}
        >
          <option value={0} disabled>
            Choose a month
          </option>
          {months.map((name, index) => (
            <option key={name} value={index + 1}>
              {name}
            </option>
          ))}
        </select>
      </div>

      {/* aria-live makes screen readers announce the new dates */}
      <div className="grid" aria-live="polite">
        {dates && (
          <>
            <section className="card">
              <h2>Your first IFRS 18 year</h2>
              <p className="fact-value">
                {dates.firstYear.start} to {dates.firstYear.end}
              </p>
            </section>
            <section className="card">
              <h2>Comparative year to restate</h2>
              <p className="fact-value">
                {dates.comparative.start} to {dates.comparative.end}
              </p>
            </section>
          </>
        )}
      </div>
    </>
  );
}
