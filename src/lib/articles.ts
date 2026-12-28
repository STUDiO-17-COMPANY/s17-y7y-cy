// Journal article registry. Metadata lives here (typed, drives the journal
// index, routing, SEO and JSON-LD); the localized body lives in MDX files
// under src/content/journal/<slug>/<locale>.mdx.
export type Article = {
  slug: string;
  contentFolder?: string;
  title: string;
  seoTitle: string;
  description: string;
  excerpt: string;
  category: string;
  date: string; // ISO date
  author: string;
  heroImage: string;
};

const AUTHOR = "Nikolas Pateras";

export const articles: Article[] = [
  {
    slug: "why-phos-optics",
    contentFolder: "why-phos-ptics",
    title: "Why Phós Optics?",
    seoTitle: "Why Phós Optics? | A note from Nikolas Pateras",
    description:
      "Nikolas Pateras explains why he chose the Greek word for light as the name of his optical practice in Limassol.",
    excerpt:
      "Why did I call the practice Phós? The answer starts with the Greek word for light.",
    category: "Vision & Care",
    date: "2026-05-13",
    author: AUTHOR,
    heroImage: "/carousel-images/STOREGENERIC1.jpg",
  },
];

export function localizeArticle(article: Article, locale: string): Article {
  if (article.slug !== "why-phos-optics") return article;
  if (locale === "el") return {
    ...article,
    title: "Γιατί Phós Optics;",
    seoTitle: "Γιατί Phós Optics; | Ο Νικόλας Πατέρας εξηγεί",
    description: "Ο Νικόλας Πατέρας εξηγεί γιατί επέλεξε τη λέξη «φως» για το κατάστημα οπτικών του στη Λεμεσό.",
    excerpt: "Γιατί ονόμασα το κατάστημα Phós; Η απάντηση ξεκινά από τη λέξη «φως».",
    category: "Όραση και φροντίδα",
  };
  if (locale === "ru") return {
    ...article,
    title: "Почему Phós Optics?",
    seoTitle: "Почему Phós Optics? | Рассказывает Николас Патерас",
    description: "Николас Патерас рассказывает, почему назвал свою оптику в Лимасоле греческим словом, которое означает «свет».",
    excerpt: "Почему я назвал свою оптику Phós? Ответ кроется в греческом слове «свет».",
    category: "Забота о зрении",
  };
  return article;
}

export function getArticle(slug: string, locale = "en"): Article | undefined {
  const article = articles.find((a) => a.slug === slug);
  return article && localizeArticle(article, locale);
}

// Newest first.
export const articlesByDate = [...articles].sort((a, b) =>
  b.date.localeCompare(a.date),
);
