import { useContext } from "react";
import { QueryContext } from "../contexts/QueryContext";

export function useQuery() {
    return useContext(QueryContext)
}