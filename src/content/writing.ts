import { lazy, type Component } from "solid-js";

export type PostFrontmatter = {
  title: string;
  description?: string;
  date: string;
  tag?: string;
  /** Optional position in the homepage's selected writing. */
  featured?: number;
  draft?: boolean;
  /** Keep prose narrow while giving interactive figures the case-study canvas. */
  wide?: boolean;
  thumbnail?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
};

export type PostMeta = PostFrontmatter & {
  slug: string;
  href: string;
  year: number;
  dateLabel: string;
};

export type PostModule = {
  default: Component;
  frontmatter: PostFrontmatter;
};

const metadata = import.meta.glob<PostFrontmatter>("./writing/*.mdx", {
  eager: true,
  query: "?metadata",
  import: "default",
});

const modules = import.meta.glob<PostModule>("./writing/*.mdx");

const formatter = new Intl.DateTimeFormat("en", {
  year: "numeric",
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

function slugFromPath(path: string): string {
  const file = path.split("/").pop() ?? "";
  return file.replace(/\.mdx$/, "");
}

const allPosts: PostMeta[] = Object.entries(metadata)
  .map(([path, fm]) => {
    const slug = slugFromPath(path);
    const date = new Date(fm.date);
    return {
      ...fm,
      slug,
      href: `/writing/${slug}`,
      year: date.getUTCFullYear(),
      dateLabel: formatter.format(date),
    } satisfies PostMeta;
  })
  .sort((a, b) => (a.date < b.date ? 1 : -1));

export const posts = allPosts.filter((p) => !p.draft);

export function getPost(slug: string): { Component: Component; meta: PostMeta } | undefined {
  const entry = Object.entries(modules).find(
    ([path]) => slugFromPath(path) === slug,
  );
  if (!entry) return undefined;
  const [, mod] = entry;
  const meta = allPosts.find((p) => p.slug === slug && (!p.draft || import.meta.env.DEV));
  if (!meta) return undefined;
  return { Component: lazy(mod), meta };
}

export function postsByYear(items: PostMeta[] = posts): Array<{ year: number; items: PostMeta[] }> {
  const map = new Map<number, PostMeta[]>();
  for (const p of items) {
    const arr = map.get(p.year) ?? [];
    arr.push(p);
    map.set(p.year, arr);
  }
  return [...map.entries()]
    .sort(([a], [b]) => b - a)
    .map(([year, items]) => ({ year, items }));
}
