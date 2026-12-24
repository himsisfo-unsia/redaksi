import { Icon, LinkButton } from '@himsisfo/ui'

export default function ProjectLinks({ repository, demo, technology = [] }) {
  return (
    <div className="reader-actions tw:flex tw:flex-wrap tw:items-center tw:gap-3 tw:mt-6">
      {technology.length > 0 && <p className="tw:w-full">Teknologi: {technology.join(', ')}</p>}
      {repository && <LinkButton href={repository} variant="navy" size="sm"><Icon name="github"/>Repositori</LinkButton>}
      {demo && <LinkButton href={demo} variant="outline" size="sm"><Icon name="external"/>Demo</LinkButton>}
      {!repository && !demo && <p className="tw:text-muted">Repositori dan demo belum tersedia.</p>}
    </div>
  )
}
