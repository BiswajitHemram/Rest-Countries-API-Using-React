import CountryList from "../components/CountryList";
import SearchContainer from "../components/SearchContainer";
import { useTheme } from "../hooks/useTheme";
import { QueryProvider } from "../contexts/QueryContext";

export default function Home() {
  const [isDark] = useTheme();

  return (
    <main className={`${isDark ? "dark" : ""}`}>
      <QueryProvider>
        <SearchContainer />
        <CountryList />
      </QueryProvider>
    </main>
  );
}
