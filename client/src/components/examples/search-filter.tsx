import { SearchFilter } from "../search-filter";
import { useState } from "react";

export default function SearchFilterExample() {
  const [filters, setFilters] = useState<{ category?: string; type?: string }>({});

  return (
    <div className="p-4">
      <SearchFilter
        onSearch={(query) => console.log("Search:", query)}
        onFilterCategory={(category) => {
          setFilters({ ...filters, category });
          console.log("Filter category:", category);
        }}
        onFilterType={(type) => {
          setFilters({ ...filters, type });
          console.log("Filter type:", type);
        }}
        onClearFilters={() => {
          setFilters({});
          console.log("Clear filters");
        }}
        activeFilters={filters}
      />
    </div>
  );
}
