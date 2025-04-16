// context/SearchContext.tsx
import { createContext, useContext } from "react";

export const SearchContext = createContext<{
  searchTerm: string;
  setSearchTerm: (val: string) => void;
}>({
  searchTerm: "",
  setSearchTerm: () => {},
});

export const useSearch = () => useContext(SearchContext);
