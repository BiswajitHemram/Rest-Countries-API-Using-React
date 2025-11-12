import React, { useEffect, useState } from "react";
import { useQuery } from "../hooks/useQuery";

export default function InputSearch() {
  // local input state so we can debounce updates to parent
  const [value, setValue] = useState("");
  const [, setQuery] = useQuery();
  

  useEffect(() => {
    const id = setTimeout(() => {
      // send trimmed lowercase value to parent for consistent comparisons
      setQuery(value.trim().toLowerCase());
    }, 250); // 250ms debounce

    return () => clearTimeout(id);
  }, [value, setQuery]);

  return (
    <div className="input-container">
      <label htmlFor="search-country">
        <i className="fa-solid fa-magnifying-glass"></i>
      </label>
      <input
        type="search"
        name="search-country"
        id="search-country"
        placeholder="Search for country.."
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
    </div>
  );
}
