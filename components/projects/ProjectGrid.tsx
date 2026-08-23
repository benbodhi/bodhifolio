"use client"

import { useCallback, useMemo, useState } from "react"
import { ProjectCard } from "./ProjectCard"
import { Project } from "@/lib/projects/types"
import { ShuffleButton } from "@/components/ui/ShuffleButton"

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

interface ProjectGridProps {
  initialProjects: Project[]
}

function ProjectColumn({
  projects,
  columnClassName,
}: {
  projects: { project: Project; index: number }[]
  columnClassName?: string
}) {
  return (
    <div className={columnClassName}>
      {projects.map(({ project, index }) => (
        <ProjectCard key={project.id} project={project} isFirstInColumn={index === 0} />
      ))}
    </div>
  )
}

function splitProjects(projects: Project[], columns: number) {
  const buckets: { project: Project; index: number }[][] = Array.from({ length: columns }, () => [])

  projects.forEach((project, i) => {
    const columnIndex = i % columns
    buckets[columnIndex].push({ project, index: buckets[columnIndex].length })
  })

  return buckets
}

export function ProjectGrid({ initialProjects = [] }: ProjectGridProps) {
  const projects = useMemo(
    () => (Array.isArray(initialProjects) ? initialProjects : []),
    [initialProjects]
  )
  const [orderedProjects, setOrderedProjects] = useState(projects)

  const handleShuffle = useCallback(() => {
    setOrderedProjects(shuffleArray(projects))
  }, [projects])

  const layouts = [
    { className: "md:hidden", columns: 1 },
    { className: "hidden md:flex xl:hidden gap-px", columns: 2 },
    { className: "hidden xl:flex 3xl:hidden gap-px", columns: 3 },
    { className: "hidden 3xl:flex 4xl:hidden gap-px", columns: 4 },
    { className: "hidden 4xl:flex gap-px", columns: 5 },
  ]

  return (
    <section className="w-full" aria-label="Projects">
      <div className="sticky top-4 z-40 container mx-auto px-4 mb-8 md:mb-12">
        <div className="flex justify-center">
          <ShuffleButton onClick={handleShuffle} />
        </div>
      </div>

      <div className="w-full relative bg-[hsl(var(--border))]">
        {layouts.map(({ className, columns }) => (
          <div key={columns} className={className}>
            {splitProjects(orderedProjects, columns).map((columnProjects, colIndex) => (
              <ProjectColumn
                key={colIndex}
                projects={columnProjects}
                columnClassName="w-full bg-[hsl(var(--background))]"
              />
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
