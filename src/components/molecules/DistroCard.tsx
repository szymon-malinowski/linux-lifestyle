import { ExternalLink as ExternalLinkIcon } from 'lucide-react'
import { ArrowUpRight } from 'lucide-react'
import { DistroLogo, type DistroLogoData } from '../atoms/DistroLogo'

export type Distro = DistroLogoData & { name: string; family: string; description: string; meta: string; url: string }

export function DistroCard({ distro }: { distro: Distro }) {
  return <article className="distro-card"><div className="card-top"><DistroLogo distro={distro}/><span className="card-external"><a href={distro.url} target="_blank" rel="noreferrer" aria-label={`Visit ${distro.name}`}><ExternalLinkIcon size={16}/></a></span></div><div className="family">{distro.family.toUpperCase()}</div><h3>{distro.name}</h3><p>{distro.description}</p><div className="card-footer"><span>{distro.meta}</span><a href={distro.url} target="_blank" rel="noreferrer">Visit site <ArrowUpRight size={13}/></a></div></article>
}
