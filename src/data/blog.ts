import { getCollection } from "astro:content";

export const categories = [
  { name: "Débroussaillage", slug: "debroussaillage", service: "debroussaillage" },
  { name: "Haies", slug: "haies", service: "taille-haies" },
  { name: "Entretien", slug: "entretien", service: "entretien-jardin" },
] as const;

export async function posts() {
  const entries = await getCollection("blog", entry => !entry.data.draft && entry.data.published <= new Date());
  return entries.sort((a,b) => b.data.published.getTime() - a.data.published.getTime() || a.id.localeCompare(b.id));
}

export const formatDate = (date: Date) => new Intl.DateTimeFormat("fr-FR", { dateStyle: "long", timeZone: "UTC" }).format(date);
