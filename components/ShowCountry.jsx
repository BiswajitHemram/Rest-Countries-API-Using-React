import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function ShowCountry({
  name,
  flag,
  native,
  population,
  region,
  subRegion,
  capital,
  top,
  languages,
  currencies,
  description,
  borders,
}) {
  const listOfCurrency = Object.keys(currencies || {})
    .map((currencyKey) => currencies?.[currencyKey].name)
    .join(", ");

  const listOfLanguages = Object.keys(languages || {})
    .map((languageKey) => languages?.[languageKey])
    .join(", ");

  const [countryBorder, setCountryBorder] = useState([]);

  
  useEffect(() => {
    Promise.all(
      borders.map(async (borderName) => {
        const fetchData = await fetch(
          `https://restcountries.com/v3.1/alpha/${borderName}`
        );
        return await fetchData.json();
      })
    ).then((listOfBorderCountry) => {setCountryBorder(listOfBorderCountry)
    });

    // return () => console.log('unmounted');
  }, [borders]);
  
  return (
    <div className="country-container">
      <figure className="country-flag">
        <img src={flag} alt={description} />
      </figure>

      <div className="country-details">
        <h2 className="country-name">{name}</h2>

        <div className="country-info">
          <div className="country-info-left">
            <p className="country-info-item">
              Native Name: <span>{native || "No Native Name"}</span>
            </p>
            <p className="country-info-item">
              Population: <span>{population}</span>
            </p>

            <p className="country-info-item">
              Region: <span>{region}</span>
            </p>
            <p className="country-info-item">
              Sub Region: <span>{subRegion}</span>
            </p>
            <p className="country-info-item">
              Capital: <span>{capital || "No Capital"}</span>
            </p>
          </div>
          <div className="country-info-right">
            <p className="country-info-item">
              Top Level Domain: <span>{top}</span>
            </p>
            <p className="country-info-item">
              Currencies: <span>{listOfCurrency}</span>
            </p>
            <p className="country-info-item">
              Languages: <span>{listOfLanguages}</span>
            </p>
          </div>
        </div>

        <div className="country-borders">
          <p className="country-borders-label">Border Countries:</p>
          <div className="country-borders-list">
            {!countryBorder.length !== 0 &&
              countryBorder.map(([border]) => (
                <Link className="country-border" key={border.name.common} to={`/${border.name?.common}`}>
                  {border.name?.common}
                </Link>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
