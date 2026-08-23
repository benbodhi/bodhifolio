"use client"

import React from "react"
import type { MediaItem } from "@/lib/projects/types"
import ProjectMediaOEmbedCarousel from "./ProjectMediaOEmbedCarousel"
import ProjectMediaOEmbedLightbox from "./ProjectMediaOEmbedLightbox"

export interface ProjectMediaOEmbedIntegrationProps {
  media: MediaItem[]
  projectId: string
}

const ProjectMediaOEmbedIntegration: React.FC<ProjectMediaOEmbedIntegrationProps> = ({
  media,
  projectId,
}) => {
  return (
    <>
      <ProjectMediaOEmbedCarousel media={media} projectId={projectId} />
      <ProjectMediaOEmbedLightbox media={media} galleryId={`oembed-${projectId}`} />
    </>
  )
}

export default ProjectMediaOEmbedIntegration
