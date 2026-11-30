// ============================================================
// EDIT THIS FILE to update the countdown page. Never edit index.html.
//
// The page has a toggle at the top: "Maxwell" and "Southend" are the
// two clubs it switches between. Each club has its own block below.
//
// CURRENT MONTH VIEW
//   "Month Label" (just below) is the name of the month being shown, for
//   example "October". Change it once at the start of a new month and the
//   toggle button and every heading on the page update to match.
//   A club shows a second toggle ("Total Count" / the month) only if it has a
//   "Month" block. Maxwell has one. Southend does not, so it stays as it is.
//   Inside "Month", use the same fields as the club's totals but only for
//   that month. Leave a field as "" until you have the number and the page
//   will show a dash instead of a zero.
//
// TERM SPLIT (12 month / 3 month)
//   Each tier can show how many are on 12-month and 3-month terms. Type the
//   numbers in these fields, in the club's totals and/or inside "Month":
//     "Signed Performance+ 12M"   "Signed Performance+ 3M"
//     "Signed Studio+ 12M"        "Signed Studio+ 3M"
//     "Signed Neighborhood 12M"   "Signed Neighborhood 3M"
//   They show under each tier card, plus an overall 12M / 3M line under the
//   cards. If every one of these is left as "" the term lines stay hidden.
//   The tier totals ("Signed Performance+" etc.) are still typed like always.
//   If you ever leave a tier total blank, the page adds its 12M + 3M for you.
//
// PER-CLUB SETTINGS (inside each club block):
//   "Goal"            the signed-agreements target. 0 = not set yet.
//   "Goal Date"       last day to hit the goal, as "YYYY-MM-DD". "" = not set yet.
//   "Campaign Start"  the day that club's presale opened, "YYYY-MM-DD". "" = not set yet.
//   "Status Label"    (optional) the small tag next to the club name.
//   The progress bar needs "Goal". "Days To Goal Date" needs "Goal Date".
//   The Pace Check needs all three. (Total view only.)
//   Inside "Month" you may add an optional "Goal" for the month. With one, the
//   month view shows a progress bar. Without it, it just shows the count.
//
// ACTIVE MEMBERS and CANCELED are both typed in by hand (Active is NOT calculated). Type the canceled count
// in "Canceled" (totals and/or inside "Month"). Blank = not entered yet.
// The cancellation % is worked out for you (Canceled / Signed Agreements).
//
// IMPORTANT: never put commas inside numbers (write 1496, not 1,496).
// ============================================================
const STATS = {
  "Last Updated": "November 30, 9:00AM",
  "Month Label": "November",

  "Maxwell": {
    "Goal": 1200,
    "Goal Date": "2026-10-07",
    "Campaign Start": "2026-07-06",
    "Status Label": "Presale Open",

"Signed Agreements": 1703,
"Active Members": 1661,
"Canceled": 42,
    "Signed Performance+": 588,
    "Signed Studio+": 571,
    "Signed Neighborhood": 502,
    "Signed Performance+ 12M": "566",
    "Signed Performance+ 3M": "22",
    "Signed Studio+ 12M": "553",
    "Signed Studio+ 3M": "18",
    "Signed Neighborhood 12M": "476",
    "Signed Neighborhood 3M": "26",
    "Deposit Signed Count": 507,
    "Reserved Members": 725,
"Total Leads": 4373,
"MTD Leads": "5715",
"Meta Leads": "1607",
"Meta MTD Leads": "208",

    // ---- Current month only (Month Label above). Fill these in. ----
    "Month": {
      "Goal": 400,
"Signed Agreements": "147",
"Active Members": "145",
"Canceled": "2",
      "Signed Performance+": "45",
      "Signed Studio+": "42",
      "Signed Neighborhood": "59",
      "Signed Performance+ 12M": "38",
      "Signed Performance+ 3M": "8",
      "Signed Studio+ 12M": "37",
      "Signed Studio+ 3M": "5",
      "Signed Neighborhood 12M": "48",
      "Signed Neighborhood 3M": "11",
      "Deposit Signed Count": "",
      "Reserved Members": "",
      "Total Leads": "715"
    }
  },

  "Southend": {
    "Goal": 1200,
    "Goal Date": "2027-01-01",
    "Campaign Start": "2026-10-18",
    "Status Label": "Presale Open",

"Signed Agreements": 147,
"Active Members": 145,
    "Joined at Maxwell Place": 19,
"Canceled": "2",
    "Signed Performance+": 59,
    "Signed Studio+": 59,
    "Signed Neighborhood": 27,
    "Deposit Signed Count": 0,
    "Reserved Members": 0,
    "Total Leads": 1198,
    "MTD Leads": "358",
    "Meta Leads": "864",
    "Meta MTD Leads": "186"
  }
};
