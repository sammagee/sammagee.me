import { ExternalLink } from '@/components/link-preview'

const PROJECTS = [
  {
    name: 'Pytho',
    href: 'https://pytho.app',
    description: 'Write, run, and share Python in your browser.',
  },
  {
    name: 'Extro',
    href: 'https://extro.app',
    description: 'Browse and save what matters from an iPhone backup.',
  },
]

export function LabsSection() {
  return (
    <section className="mt-21 md:mt-14" aria-labelledby="labs">
      <h2 id="labs" className="mb-4 block font-medium">
        Labs
      </h2>
      <ul className="flex flex-col gap-3">
        {PROJECTS.map((project) => (
          <li key={project.name}>
            <ExternalLink href={project.href}>{project.name}</ExternalLink>
            <p className="text-gray-1100">{project.description}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
