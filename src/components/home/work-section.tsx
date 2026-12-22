import type { ProjectMeta } from '@/lib/projects'
import { projectPath } from '@/lib/site'

import { PageRow } from './page-row'

export function WorkSection({ projects }: { projects: ProjectMeta[] }) {
  if (!projects.length) return null
  return (
    <section className="mt-21 md:mt-14" aria-labelledby="work">
      <h2 id="work" className="mb-4 block font-medium">
        Work
      </h2>
      <ul className="flex flex-col gap-2">
        {projects.map((project) => (
          <PageRow
            key={project.slug}
            page={project}
            href={projectPath(project.slug)}
          >
            <span className="text-gray-1000">{project.context}</span>
          </PageRow>
        ))}
      </ul>
    </section>
  )
}
