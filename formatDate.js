export default function formatDate(input) {
  if (input === null || input === undefined) return "";

  const date = typeof input === "string" ? new Date(input) : input;

  if (isNaN(date)) return "";

  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const year = date.getFullYear();

  return `${month}/${day}/${year}`;
}
