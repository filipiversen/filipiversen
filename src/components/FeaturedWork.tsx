import { For, Show } from "solid-js";
import type { Project } from "~/content/projects";

export default function FeaturedWork(props: { projects: Project[] }) {
  return (
    <div class="featured-work">
      <For each={props.projects}>
        {(project) => (
          <article class="featured-project">
            <div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 class="font-medium" style={`view-transition-name: project-title-${project.slug}`}>
                <a href={project.href} class="inline-flex min-h-11 items-center underline decoration-line underline-offset-4 hover-hover:hover:decoration-fg">{project.title} →</a>
              </h3>
              <p class="font-mono text-xs text-fg-faint">{project.period ?? project.year} · {project.status}</p>
            </div>
            <p class="mt-1 text-pretty text-sm leading-relaxed text-fg-muted">{project.focus}</p>
            <div class="project-summary mt-4">
              <dl class="case-facts">
                <div><dt>My contribution</dt><dd>{project.contribution}</dd></div>
                <div><dt>Released</dt><dd>{project.outcome}</dd></div>
              </dl>
              <Show when={project.slug === "lenders-cooperative" || project.slug === "survey-loop" || project.slug === "insurance-policy-platform" || project.slug === "pumpkin-hunt"}>
                <a href={project.href} aria-label={`Explore ${project.title}`} class="project-preview-link">
                  {project.slug === "pumpkin-hunt" ? (
                    <div class="product-preview">
                      <img class="preview-art" src="/work/pumpkin-hunt/pip.webp" width="512" height="512" loading="lazy" decoding="async" alt="Pip, an orange 3D pumpkin with round eyes and a small smile." />
                      <span class="preview-label">Pip · one of ten 3D pumpkins</span>
                    </div>
                  ) : project.slug === "lenders-cooperative" ? (
                    <div class="product-preview">
                      <img src="/work/lenders-cooperative/peak-overview-1600.webp" srcset="/work/lenders-cooperative/peak-overview-800.webp 800w, /work/lenders-cooperative/peak-overview-1600.webp 1600w" sizes="(min-width: 672px) 608px, calc(100vw - 3rem)" width="1600" height="1000" loading="lazy" decoding="async" alt="Peak's shared Figma components for Lenders Cooperative and Allocore." />
                      <span class="preview-label">Peak · Figma components, states & themes</span>
                    </div>
                  ) : project.slug === "insurance-policy-platform" ? (
                    <div class="product-preview">
                      <img src="/work/insurance-policy-platform/insurance-overview-1600.webp" srcset="/work/insurance-policy-platform/insurance-overview-800.webp 800w, /work/insurance-policy-platform/insurance-overview-1600.webp 1600w" sizes="(min-width: 672px) 608px, calc(100vw - 3rem)" width="1600" height="1200" loading="lazy" decoding="async" alt="Anonymized insurance quote experience and operations dashboard." />
                      <span class="preview-label">Customer & admin interfaces · anonymized</span>
                    </div>
                  ) : (
                    <div class="product-preview">
                      <img src="/work/survey-loop/survey-overview-1600.webp" srcset="/work/survey-loop/survey-overview-800.webp 800w, /work/survey-loop/survey-overview-1600.webp 1600w" sizes="(min-width: 672px) 608px, calc(100vw - 3rem)" width="1600" height="1160" loading="lazy" decoding="async" alt="Survey Loop demo dashboard alongside a branded KKL Luzern mobile survey." />
                      <span class="preview-label">Editor, surveys & insights · live demo</span>
                    </div>
                  )}
                </a>
              </Show>
            </div>
          </article>
        )}
      </For>
    </div>
  );
}
