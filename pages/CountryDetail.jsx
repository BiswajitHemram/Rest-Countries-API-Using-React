import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ShowCountry from "../components/ShowCountry";
import { useTheme } from "../hooks/useTheme";

import "./detail.css";
import ShimmerDetail from "../components/ShimmerDetail";
import ErrorPage from "../components/ErrorPage";

export default function CountryDetail() {
  const { countryName } = useParams();
  const [countryData, setCountryData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState({ status: false });
  const navigation = useNavigate();
  const [isDark] = useTheme();

  useEffect(() => {

    async function getCountryDetail() {
      try {
        const response = await fetch(
          `https://restcountries.com/v3.1/name/${countryName}?fullText=true`
        );

        if (!response.ok) {
          throw new Error(`Country not found: ${response.status}`);
        }

        setCountryData(await response.json());
      } catch (error) {

        setIsError({ message: error.message, status: true });
      } finally {
        setIsLoading(false);
      }
    }

    getCountryDetail();
  }, [countryName]);

  if (isError.status) return <ErrorPage message={isError?.message} />;

  return (
    <main className={`${isDark ? "dark" : ""}`}>
      <button className="back-button" onClick={() => navigation("/")}>
        <i className="fa-solid fa-arrow-left"></i> Back
      </button>
      <div className="country-container">
        {isLoading ? (
          <ShimmerDetail />
        ) : (
          countryData.map((country) => {
            return (
              <ShowCountry
                key={country.name.common}
                name={country.name.common}
                flag={country.flags.svg}
                native={
                  country.name.nativeName &&
                  Object.values(country.name.nativeName)[0].common
                }
                population={new Intl.NumberFormat("en-US").format(
                  country.population || 0
                )}
                region={country.region}
                subRegion={country.subregion || "No Sub Region"}
                capital={country.capital && country.capital.join(", ")}
                top={country.tld?.join(", ") || "No Domain Name"}
                languages={country.languages}
                currencies={country.currencies}
                description={country.flags.alt}
                borders={country.borders || []}
              />
            );
          })
        )}
      </div>
    </main>
  );
}
