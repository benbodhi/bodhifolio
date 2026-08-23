"use client"

import { cn } from "@/lib/utils"
import { ProjectItemProps } from "@/lib/projects/types"
import ProjectMediaOEmbedIntegration from "./ProjectMediaOEmbedIntegration"

export function ProjectCard({ project, isFirstInColumn }: ProjectItemProps) {
  const projectId = `project-${project.id}`
  const mediaItems = project.media ?? []

  return (
    <article
      className={cn(
        "project-card border-b border-[hsl(var(--border))] last:border-b-0 animate-fade-in-up",
        isFirstInColumn && "first-in-column"
      )}
    >
      <div className={cn("p-8 md:p-12 [&>p:last-child]:mb-0", isFirstInColumn && "pt-0")}>
        {mediaItems.length > 0 && (
          <div className="project-media-container mb-6">
            <ProjectMediaOEmbedIntegration media={mediaItems} projectId={projectId} />
          </div>
        )}

        <hr className="gradient-hr h-1 w-16 mb-6 border-0 rounded-sm" />

        <h3 className="text-2xl md:text-3xl title-text mb-6">{project.title}</h3>

        <div
          className="content-text mb-6 text-[hsl(var(--content))] leading-relaxed"
          dangerouslySetInnerHTML={{
            __html: project.description.replace(/<a /g, '<a class="color-link-light" '),
          }}
        />

        {project.listItems && project.listItems.length > 0 && (
          <ul className="list-disc pl-5 mb-6 space-y-1.5 text-[hsl(var(--content))]">
            {project.listItems.map((item, index) => (
              <li
                key={index}
                dangerouslySetInnerHTML={{
                  __html: item.replace(/<a /g, '<a class="color-link-light" '),
                }}
              />
            ))}
          </ul>
        )}

        {project.promo && (
          <div
            className="bg-[hsl(var(--muted))] p-4 rounded-lg text-sm font-medium mb-6 text-[hsl(var(--content))]"
            dangerouslySetInnerHTML={{
              __html: project.promo.replace(/<a /g, '<a class="color-link-light" '),
            }}
          />
        )}

        {project.links && project.links.length > 0 && (
          <div className="flex flex-wrap gap-3">
            {project.links.map((link, index) => (
              <a
                key={index}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="project-card-button inline-flex items-center px-4 py-2 rounded-md group"
              >
                {link.label}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="w-4 h-4 ml-1.5 transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                </svg>
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}
