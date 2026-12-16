import { ArrowUpRight } from 'lucide-react'

export function ExternalLink({ children, href, className = '' }: { children: React.ReactNode; href: string; className?: string }) {
  return <a className={className} href={href} target="_blank" rel="noreferrer">{children}<ArrowUpRight size={13} /></a>
}
