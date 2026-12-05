const LABELS = {
  all: 'All',
  active: 'Active',
  completed: 'Done',
}

export default function FilterBar({ filters, active, onChange, counts }) {
  return (
    <div className="filter-bar" role="group" aria-label="Filter tasks">
      {filters.map((filter) => (
        <button
          key={filter}
          type="button"
          className="filter-bar__button"
          aria-pressed={filter === active}
          onClick={() => onChange(filter)}
        >
          {LABELS[filter] ?? filter}
          <span className="filter-bar__count">{counts[filter]}</span>
        </button>
      ))}
    </div>
  )
}
