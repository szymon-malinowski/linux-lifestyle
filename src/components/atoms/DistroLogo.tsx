export type DistroLogoData = { color: string; logo: string }

export function DistroLogo({ distro, big = false }: { distro: DistroLogoData; big?: boolean }) {
  const glyph = distro.logo === 'ubuntu' ? '◉' : distro.logo === 'fedora' ? '●' : distro.logo === 'arch' ? '▲' : distro.logo === 'mint' ? '✤' : distro.logo === 'nix' ? '❄' : '✦'
  return <div className={`distro-logo ${big ? 'logo-big' : ''}`} style={{ background: distro.color }}>{glyph}</div>
}
