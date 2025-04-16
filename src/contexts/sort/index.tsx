import { createContext, useContext } from "react";

export const SortContext = createContext<{
  sortType?: "id-desc" | "name-asc" | "name-desc";
  setSortType: (val?: "id-desc" | "name-asc" | "name-desc") => void;
}>({
  sortType: undefined,
  setSortType: () => {},
});

export const useSort = () => useContext(SortContext);
