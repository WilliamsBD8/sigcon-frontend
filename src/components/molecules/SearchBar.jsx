import SearchIcon from "../atoms/SearchIcon"

const SearchBar = ({ placeholder = "Buscar...", value, onChange }) => {
  return (
    <div className="search-bar">
      <SearchIcon />
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="search-input"
      />
    </div>
  )
}

export default SearchBar