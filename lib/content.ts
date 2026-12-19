// All the wording about IFRS 18 lives in this file, with the IFRS Foundation
// page each fact came from. To correct a sentence, edit it here.

export type Source = { name: string; url: string };

const projectSummaryUrl =
  "https://www.ifrs.org/content/dam/ifrs/project/primary-financial-statements/ifrs-standard/projectsummary-ifrs18-april2024.pdf";

// A link that opens the Project Summary PDF at the page we relied on.
function projectSummary(page: number): Source {
  return {
    name: `IFRS 18 Project Summary, page ${page}`,
    url: `${projectSummaryUrl}#page=${page}`,
  };
}

const standardPage: Source = {
  name: "IFRS 18 standard page",
  url: "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-18-presentation-and-disclosure-in-financial-statements/",
};

const supportPage: Source = {
  name: "IFRS 18 supporting materials page",
  url: "https://www.ifrs.org/supporting-implementation/supporting-materials-by-ifrs-standards/ifrs-18/",
};

// ---------- Home page ----------
export const introSources: Source[] = [projectSummary(2), projectSummary(4)];

export const keyFacts = [
  {
    title: "Issued",
    value: "9 April 2024",
    detail:
      "Issued by the International Accounting Standards Board (IASB). Its full name is IFRS 18 Presentation and Disclosure in Financial Statements.",
    sources: [supportPage],
  },
  {
    title: "Effective date",
    value: "Annual periods beginning on or after 1 January 2027",
    detail: "A company may choose to apply it earlier.",
    sources: [standardPage, projectSummary(15)],
  },
  {
    title: "What it replaces",
    value: "IAS 1 Presentation of Financial Statements",
    detail:
      "Some IAS 1 requirements carry on with only limited wording changes, in IFRS 18, IAS 8 or IFRS 7.",
    sources: [standardPage, projectSummary(14)],
  },
  {
    title: "How it is applied",
    value: "Retrospectively",
    detail:
      "Comparative information for the prior year is restated. The new requirements also apply to interim financial statements in the first year.",
    sources: [projectSummary(15)],
  },
];

// ---------- What changes page ----------
export const changes = [
  {
    title: "Income and expenses go into categories",
    text: "Income and expenses in the statement of profit or loss are classified as operating, investing, financing, income taxes or discontinued operations. Operating is the default category, so it takes everything that does not belong in another one. Companies such as banks and insurers put some investing and financing items in operating instead.",
    sources: [projectSummary(5), projectSummary(6), projectSummary(8)],
  },
  {
    title: "Two new subtotals",
    text: "Companies present operating profit, and profit before financing and income taxes. In most cases, banks would not present the second one. The overall profit figure does not change, because IFRS 18 affects how performance is presented, not how it is measured.",
    sources: [projectSummary(4), projectSummary(5), projectSummary(8)],
  },
  {
    title: "Management’s own profit measures are explained in a note",
    text: "Some companies use their own profit subtotals, such as adjusted operating profit, in press releases or investor presentations. If these meet the definition of management-defined performance measures, they are disclosed in a single note. The note explains how each is calculated and reconciles it to the closest IFRS total or subtotal.",
    sources: [projectSummary(9), projectSummary(10), projectSummary(11)],
  },
  {
    title: "Clearer rules on grouping information",
    text: "Items that share characteristics are grouped together, and items that differ are shown separately, with more information about items labelled “other”. Operating expenses are presented by nature, by function, or a mix of both, whichever gives the most useful summary. Companies that present by function also disclose certain expenses by nature in the notes, such as depreciation and employee benefits.",
    sources: [projectSummary(4), projectSummary(13)],
  },
  {
    title: "Limited changes to the cash flow statement",
    text: "Under the indirect method, the cash flow statement now starts from operating profit. Most companies also lose the choice of where to show interest and dividends. Amounts paid generally go in financing, and amounts received generally go in investing.",
    sources: [projectSummary(14)],
  },
];

// ---------- Your dates page ----------
export const datesSources: Source[] = [standardPage, projectSummary(15)];

// ---------- Checklist page ----------
// These tasks are suggestions based on the changes above, not an official list.
// Ticks are saved against each "id", so keep an id the same if you reword a task.
export const tasks = [
  {
    id: "dates",
    title: "Confirm your first IFRS 18 year",
    detail: "Agree the first year and the comparative year with your auditor.",
  },
  {
    id: "categories",
    title: "Map your accounts to the categories",
    detail:
      "Mark every income and expense account as operating, investing, financing, income taxes or discontinued operations.",
  },
  {
    id: "main-business",
    title: "Check your main business activities",
    detail:
      "Decide whether investing in assets or financing customers is a main business activity, as this changes what goes in operating.",
  },
  {
    id: "profit-or-loss",
    title: "Redraft the statement of profit or loss",
    detail: "Prepare a trial version with the new categories and subtotals.",
  },
  {
    id: "measures",
    title: "List management’s own profit measures",
    detail:
      "Look through press releases, investor presentations and management commentary, then draft the note.",
  },
  {
    id: "grouping",
    title: "Review how items are grouped",
    detail:
      "Look again at lines labelled “other”, and at whether operating expenses are shown by nature or by function.",
  },
  {
    id: "cash-flow",
    title: "Update the cash flow statement",
    detail:
      "Start from operating profit if you use the indirect method, and review where interest and dividends are shown.",
  },
  {
    id: "comparatives",
    title: "Restate the comparative year and plan interims",
    detail:
      "Prepare the prior year on the new basis, and plan for interim statements in the first year.",
  },
];
