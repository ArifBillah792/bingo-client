"use client";

import { useRef } from "react";
import { NativeSelect } from "@/components/admin/native-select";
import { Input } from "@/components/ui/input";

const statusOptions = [
  ["all", "All statuses"],
  ["active", "Active"],
  ["inactive", "Inactive"],
];

export const requestSortOptions = [
  ["newest", "Newest first"],
  ["oldest", "Oldest first"],
];

const defaultFilters = [
  { name: "status", label: "Filter by status", options: statusOptions },
  { name: "sort", label: "Sort by", options: [...requestSortOptions, ["name", "Name A-Z"]] },
];

// Search box and selects above a list.
// filters: [{ name, label, options }], where name is the key in the query string
export function ListToolbar({ query, setFilter, placeholder, filters = defaultFilters }) {
  const timer = useRef(null);

  // Wait until typing stops for 400 ms, so we do not call the API for every letter
  function handleSearch(event) {
    const search = event.target.value;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setFilter({ search }), 400);
  }

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <Input
        type="search"
        aria-label="Search"
        placeholder={placeholder}
        maxLength={100}
        onChange={handleSearch}
        className="bg-card sm:w-auto sm:min-w-60 sm:flex-1"
      />
      {filters.map(({ name, label, options }) => (
        <NativeSelect
          key={name}
          aria-label={label}
          options={options}
          value={query[name] ?? "all"}
          onChange={(event) => setFilter({ [name]: event.target.value })}
          className="sm:w-44"
        />
      ))}
    </div>
  );
}
