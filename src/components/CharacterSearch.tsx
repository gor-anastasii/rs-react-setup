type CharacterSearchProps = {
  value: string;
  onChange: (value: string) => void;
};

function CharacterSearch({ value, onChange }: CharacterSearchProps) {
  return (
    <div className="search-panel">
      <div className="search-panel-heading">
        <div>
          <span className="eyebrow">CHARACTER DATABASE</span>
          <h2>Find your character</h2>
        </div>
        <span className="search-icon" aria-hidden="true">
          ⌕
        </span>
      </div>

      <label className="search-box">
        <span className="search-box-icon" aria-hidden="true">
          ⌕
        </span>
        <input
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Search by name..."
          aria-label="Search characters"
        />
        {value && (
          <button
            type="button"
            className="clear-search"
            onClick={() => onChange('')}
            aria-label="Clear search"
          >
            ×
          </button>
        )}
      </label>

      <p className="search-hint">Try searching for Rick, Morty, Summer...</p>
    </div>
  );
}

export default CharacterSearch;
