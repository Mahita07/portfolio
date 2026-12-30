// Pure helpers, shared by the pages and the Node tests.
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// "YYYY-MM-DD" -> "8 Aug 2026", "YYYY-MM" -> "Aug 2026", anything else -> "".
function formatDate(value) {
  const match = /^(\d{4})-(0[1-9]|1[0-2])(?:-(\d{2}))?$/.exec(value || "");
  if (!match) return "";
  const [, year, month, day] = match;
  return `${day ? `${Number(day)} ` : ""}${MONTHS[month - 1]} ${year}`;
}

// Newest first; entries without a usable date go last.
function newestFirst(items) {
  const dateOf = (item) => (formatDate(item.date) ? item.date : "");
  return [...items].sort((a, b) => dateOf(b).localeCompare(dateOf(a)));
}

// Web links, mail links and files inside this site. Placeholders and other schemes give null.
function safeUrl(value) {
  const web = /^(https?:\/\/[^\s[\]]+|mailto:[^\s[\]@]+@[^\s[\]]+)$/i;
  const local = /^(?!.*\.\.)[\w-]+(\/[\w.-]+)*\.(html|png|jpg|webp|svg)$/i;
  return web.test(value || "") || local.test(value || "") ? value : null;
}

if (typeof module !== "undefined") module.exports = { formatDate, newestFirst, safeUrl };
