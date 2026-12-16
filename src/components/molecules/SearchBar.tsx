import { Search } from 'lucide-react'

export function SearchBar({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return <div className="search-wrap"><Search size={19}/><input aria-label="Search distributions" placeholder="Search distributions, desktops, or use cases..." value={value} onChange={event => onChange(event.target.value)}/><kbd>⌘ K</kbd></div>
}
