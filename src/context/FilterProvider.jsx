import { useState } from "react";
import { FilterContext } from "./FilterContext";

export const FilterProvider = ({ children }) => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Semua");

  return (
    <FilterContext.Provider value={{ search, setSearch, category, setCategory }}>
      {children}
    </FilterContext.Provider>
  );
};
