import { ExternalLink } from '@/components/link-preview'

export function LabsSection() {
  return (
    <section className="mt-21 md:mt-14" aria-labelledby="labs">
      <h2 id="labs" className="mb-4 block font-medium">
        Labs
      </h2>
      <ul className="flex flex-col gap-3">
        <li>
          <ExternalLink
            href="https://kit.krafted.dev"
            previewImage="/images/labs/kit.png"
          >
            Kit
          </ExternalLink>
          <p className="text-gray-1100">
            Build accessible interfaces for humans and agents.
          </p>
        </li>
        <li>
          <ExternalLink
            href="https://pytho.app"
            previewImage="/images/labs/pytho.jpg"
          >
            Pytho
          </ExternalLink>
          <p className="text-gray-1100">
            Write, run, and share Python in your browser.
          </p>
        </li>
        <li>
          <ExternalLink
            href="https://extro.app"
            previewImage="/images/labs/extro.jpg"
          >
            Extro
          </ExternalLink>
          <p className="text-gray-1100">
            Browse and save what matters from an iPhone backup.
          </p>
        </li>
      </ul>
    </section>
  )
}
