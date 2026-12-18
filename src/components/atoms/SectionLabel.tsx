export function SectionLabel({ children, detail }: { children: React.ReactNode; detail?: React.ReactNode }) {
  return <div className="section-label">{children}<span></span>{detail}</div>
}
