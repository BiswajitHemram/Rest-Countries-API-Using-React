
import React from "react";

function CountryCard({ countryName, countryFlag, description, popluation, region, capital }) {
  
  return (
    <div className="card" data-country={countryName}>
      <div className="flag-container">
        <img src={countryFlag} alt={description} className="country-flag" loading="lazy" />
      </div>
      <div className="country-gist">
        <h3 className="country-name" title={countryName}>
          {countryName.length > 20 ? `${countryName.slice(0, 20)}....` : countryName}
        </h3>
        <p className="population">
          Population: <span>{new Intl.NumberFormat("en-US").format(popluation || 0)}</span>
        </p>
        <p className="region">
          Region: <span>{region}</span>
        </p>
        <p className="captial">
          Captial: <span>{capital?.length ? capital.join(", ") : "No Capital"}</span>
        </p>
      </div>
    </div>
  );
}

export default React.memo(CountryCard);
