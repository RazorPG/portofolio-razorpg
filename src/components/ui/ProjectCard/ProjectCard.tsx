import Image from "next/image"
import { FiExternalLink } from "react-icons/fi"
import { FaGithub } from "react-icons/fa"

type ProjectCardProps = {
  title: string
  description: string
  imageSrc: string
  imageAlt?: string
  techStack: string[]
  repoUrl: string
  demoUrl: string
}

export default function ProjectCard({
  title,
  description,
  imageSrc,
  imageAlt = "Project image",
  techStack,
  repoUrl,
  demoUrl,
}: ProjectCardProps) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-[#0e8f67] bg-[#13171b] shadow-[0_0_24px_rgba(16,185,129,0.12)]">
      <div className="relative h-48 overflow-hidden border-b border-[#0e8f67]/60">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          className="object-cover grayscale"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between gap-6 p-6">
        <div className="space-y-3">
          <h3 className="text-2xl md:text-3xl/none font-semibold text-[#17d89a]">
            {title}
          </h3>
          <p className="text-lg md:text-xl leading-relaxed text-[#b4c1c9]">
            {description}
          </p>
        </div>

        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {techStack.map(tech => (
              <span
                key={tech}
                className="rounded-full border border-[#0e8f67]/80 px-3 py-1 text-xs md:text-sm font-medium text-[#1de7a6]"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <a
              href={repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#0e8f67] bg-[#080b0e] p-2 md:px-4 md:py-3 text-lg md:text-xl text-[#1de7a6] transition-colors hover:bg-[#0d1217]"
            >
              <FaGithub size={18} aria-hidden="true" />
              Repo
            </a>

            <a
              href={demoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#18c78f] p-2 md:px-4 md:py-3 text-lg md:text-xl font-medium text-[#03271d] transition-colors hover:bg-[#20dca0]"
            >
              <FiExternalLink size={18} aria-hidden="true" />
              Demo
            </a>
          </div>
        </div>
      </div>
    </article>
  )
}
