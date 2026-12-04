import { For, Show } from "solid-js";
import type { PostMeta } from "~/content/writing";

type Props = {
  posts: PostMeta[];
  showYear?: boolean;
  showThumbnails?: boolean;
  /** Cascade row reveals after the parent hero-step has settled. */
  stagger?: boolean;
};

export default function WritingList(props: Props) {
  return (
    <ul
      class="-mx-2"
      {...(props.stagger ? { "data-stagger": "" } : {})}
    >
      <For each={props.posts}>
        {(post, i) => {
          const isLast = () => i() === props.posts.length - 1;
          return (
            <li style={`--i: ${i()}`}>
              <a
                href={post.href}
                class={[
                  "group flex flex-col gap-3",
                  isLast() ? "px-2 py-3" : "divider px-2 py-3",
                  "[transition:background-color_150ms_ease,box-shadow_350ms_ease,transform_150ms_ease]",
                  "hover-hover:hover:bg-bg-hover hover-hover:hover:[box-shadow:inset_1px_1px_0_0_var(--color-line),1px_1px_0_0_var(--color-line)]",
                  "active:scale-[0.995]",
                ].join(" ")}
              >
                <Show when={props.showThumbnails ? post.thumbnail : undefined}>
                  {(thumbnail) => (
                    <span class="block aspect-[2/1] w-full overflow-hidden rounded-lg border border-line bg-bg-soft">
                      <img
                        src={thumbnail().src}
                        alt={thumbnail().alt}
                        width={thumbnail().width}
                        height={thumbnail().height}
                        loading="lazy"
                        decoding="async"
                        class="h-full w-full object-cover object-[center_65%]"
                      />
                    </span>
                  )}
                </Show>
                <span class="flex w-full items-baseline justify-between gap-4">
                  <span class="flex min-w-0 flex-1 flex-col items-baseline gap-y-1">
                    <span
                      class="font-medium"
                      style={`view-transition-name: post-title-${post.slug}`}
                    >
                      {post.title}
                    </span>
                    {post.description ? (
                      <span class="text-pretty text-sm leading-relaxed text-fg-muted">
                        {post.description}
                      </span>
                    ) : null}
                  </span>
                  <span class="shrink-0 font-mono text-xs text-fg-faint tabular-nums">
                    {props.showYear
                      ? post.dateLabel
                      : post.dateLabel.replace(`, ${post.year}`, "")}
                  </span>
                </span>
              </a>
            </li>
          );
        }}
      </For>
    </ul>
  );
}
