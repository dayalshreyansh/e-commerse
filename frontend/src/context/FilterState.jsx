import { useState } from "react";
import FilterContext from "./FilterContext";
const FilterState = (props) => {
  const [filter, setFilter] = useState({
    categories: [],
    brands: [],
    colors: [],
  });
  const clearFilter = () => {
    setFilter({
      categories: [],
      brands: [],
      colors: [],
    });
  };
  const updateFilter = (key, value) => {
    setFilter((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  return (
    <FilterContext.Provider value={{ filter, updateFilter, clearFilter }}>
      {props.children}
    </FilterContext.Provider>
  );
};
export default FilterState;
