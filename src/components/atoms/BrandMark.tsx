import { Terminal } from 'lucide-react'

export function BrandMark({ size = 18 }: { size?: number }) {
  return <span className="brand-mark"><Terminal size={size} /></span>
}
