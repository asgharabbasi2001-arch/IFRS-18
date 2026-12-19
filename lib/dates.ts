// Works out the first IFRS 18 year from the month a company's year ends.
//
// The rule: IFRS 18 applies to annual periods BEGINNING on or after
// 1 January 2027. The comparative is the year immediately before.

export const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const EFFECTIVE_YEAR = 2027;

// The number of days in a month (1 = January). Allows for leap years.
function lastDay(month: number, year: number): number {
  // "Day 0" of the next month is the last day of this month.
  return new Date(year, month, 0).getDate();
}

// The 12 months ending in the given month and year, as readable text.
function yearEnding(month: number, year: number) {
  // A December year starts in January of the same year.
  // Any other year starts in the following month of the year before.
  const startMonth = month === 12 ? 1 : month + 1;
  const startYear = month === 12 ? year : year - 1;

  return {
    start: `1 ${months[startMonth - 1]} ${startYear}`,
    end: `${lastDay(month, year)} ${months[month - 1]} ${year}`,
  };
}

// yearEndMonth: 1 = January ... 12 = December
export function transitionDates(yearEndMonth: number) {
  // Only a December year can both begin and end in 2027.
  // Every other first year begins during 2027 and ends in 2028.
  const firstYearEnd =
    yearEndMonth === 12 ? EFFECTIVE_YEAR : EFFECTIVE_YEAR + 1;

  return {
    firstYear: yearEnding(yearEndMonth, firstYearEnd),
    comparative: yearEnding(yearEndMonth, firstYearEnd - 1),
  };
}
