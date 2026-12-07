export type BlogPostMeta = {
  slug: string;
  title: string;
  date: string;
  category: string;
  author: string;
  excerpt: string;
  readingMinutes: number;
  /** Przykładowy wpis do weryfikacji przed publikacją. */
  sample: boolean;
};

const monthsPl = [
  "stycznia", "lutego", "marca", "kwietnia", "maja", "czerwca",
  "lipca", "sierpnia", "września", "października", "listopada", "grudnia",
];

export function formatPostDate(date: string) {
  const [year, month, day] = date.split("-").map(Number);
  if (!year || !month || !day) {
    return date;
  }
  return `${day} ${monthsPl[month - 1]} ${year}`;
}
