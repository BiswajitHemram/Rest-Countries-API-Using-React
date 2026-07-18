import { useEffect, useState, useMemo } from "react";
import CountryCard from "./CountryCard.jsx";
import { useNavigate, useSearchParams } from "react-router-dom";
import ShimmerCard from "./ShimmerCard.jsx";
import { useQuery } from "../hooks/useQuery.js";

export default function CountryList() {
  const [isLoading, setIsLoading] = useState(true);
  const [countryData, setCountryData] = useState([]);

  const [searchParams] = useSearchParams();
  const region = searchParams.get("region") || "all";

  const navigate = useNavigate();
  const [query] = useQuery();



  // call the country data
  'https://countries.dev/countries?fields=name%2Ccapital%2Cflag&full=true&sort=population", '
  'https://restcountries.com/v3.1/all?fields=name,flags,capital,cca3,population,region,maps", '
  useEffect(() => {
    fetch(
      "https://countries.dev/countries?fields=name%2Ccapital%2Cflag&full=true&sort=population",
    

    )
      .then((res) => res.json())
      .then((data) => {
        setIsLoading(false);
        setCountryData(data);
      });
  }, []);

  

  function openCountryDetails(e) {
    const countryCard = e.target.closest(".card");
    if (countryCard?.hasAttribute("data-country")) {
      console.log(countryCard?.getAttribute("data-country"));
      navigate(`${countryCard.getAttribute("data-country").toLowerCase()}`);
    }
  }

  // compute filtered countries only when data, query or region changes
  const filteredCountries = useMemo(() => {
    if (!countryData || countryData.length === 0) return [];
    const q = (query || "").toLowerCase().trim();
    return countryData.filter((country) => {
      const nameMatch = country.name.toLowerCase().includes(q);
      if (region === "all") return nameMatch;
      return nameMatch && country.region.toLowerCase() === region;
    });
  }, [countryData, query, region]);

  // if (true) {return <ShimmerCard />};



  return (
    <div className="cards-container" onClick={openCountryDetails}>
      {isLoading ? (
        <ShimmerCard />
      ) : (
        filteredCountries.map((country) => {
          console.log(country.alpha3Code);
          return (
            <CountryCard
              key={country.name}
              countryName={country.name}
              countryFlag={country.flags.svg}
              // description={country.flags.alt}
              popluation={country.population}
              region={country.region}
              capital={country.capital}
              alphaCode={country.alpha3Code}
            />
          );
        })
      )}
      {/* <ShimmerCard /> */}
      {/* {filteredCountries.map((country) => {
        return (
          <CountryCard
            key={country.name.common}
            countryName={country.name.common}
            countryFlag={country.flags.svg}
            description={country.flags.alt}
            popluation={country.population}
            region={country.region}
            capital={country.capital}
          />
        );
      })} */}
    </div>
  );
}
