import "./index.css";

function SearchBar({ searchText, onSearchChange, placeholder }) {
  function handleSubmit(event) {
    event.preventDefault();
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        value={searchText}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder={placeholder}
      />
    </form>
  );
}

export default SearchBar;
