const topics = ['All distros', 'Beginner friendly', 'Privacy first', 'Lightweight', 'Gaming', 'Developer']

export function TopicFilters({ selected, onSelect }: { selected: string; onSelect: (topic: string) => void }) {
  return <div className="topic-row">{topics.map(topic => <button key={topic} className={selected === topic ? 'topic active' : 'topic'} onClick={() => onSelect(topic)}>{topic}</button>)}</div>
}
