import InputSearch from "./InputSearch"
import FilterSearch from "./FilterSearch"

export default function SearchContainer() {
  return (
    <div className="search-container">
      <InputSearch  />
      <FilterSearch/>
    </div>
  );
}
