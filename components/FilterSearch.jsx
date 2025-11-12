import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function FilterSearch() {
  const [showOption, setShowOption] = useState(false);
  const params = new URLSearchParams(window.location.search);
  const searchRegion = params.get("region") || "all";
  const navigate = useNavigate();
  


  function handleFilterContainer(e) {
    e.stopPropagation();
    setShowOption((prev) => !prev);
  }

  function handleOption(e) {
    e.stopPropagation();
    const region = e.target.dataset.region;
    if (region) {
      navigate(`/?region=${region}`);
      setShowOption((prev) => !prev);
    }
  }

  return (
    <div className="filter-container">
      <div className="current-filter-region" onClick={handleFilterContainer}>
        <span>{searchRegion == "all" ? "All Region" : searchRegion}</span>
      </div>
      <div
        className={`region-option ${showOption ? "region-option-active" : ""}`}
        onClick={handleOption}
      >
        <p data-region="all">All Region</p>
        <p data-region="africa">Africa</p>
        <p data-region="americas">Americas</p>
        <p data-region="antarctic">Antarctic</p>
        <p data-region="asia">Asia</p>
        <p data-region="europe">Europe</p>
        <p data-region="oceania">Oceania</p>
      </div>
    </div>
  );
}
