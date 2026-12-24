"use client";

import { useRef } from "react";
import { NativeSelect } from "@/components/admin/native-select";
import { Input } from "@/components/ui/input";

const statusOptions = [
  ["all", "All statuses"],
  ["active", "Active"],
  ["inactive", "Inactive"],
];

const sortOptions = [
  ["newest", "Newest first"],
  ["oldest", "Oldest first"],
  ["name", "Name A-Z"],
];

// Search, status filter and sort above a list
export function ListToolbar({ query, setFilter, placeholder }) {
  const timer = useRef(null);

  // Wait until typing stops for 400 ms, so we do not call the API for every letter
  function handleSearch(event) {
    const search = event.target.value;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setFilter({ search }), 400);
  }

  return (
    <div className="grid gap-3 sm:grid-cols-[1fr_10rem_10rem]">
      <Input
        type="search"
        aria-label="Search"
        placeholder={placeholder}
        maxLength={100}
        onChange={handleSearch}
        className="bg-card"
      />
      <NativeSelect
        aria-label="Filter by status"
        options={statusOptions}
        value={query.status}
        onChange={(event) => setFilter({ status: event.target.value })}
      />
      <NativeSelect
        aria-label="Sort by"
        options={sortOptions}
        value={query.sort}
        onChange={(event) => setFilter({ sort: event.target.value })}
      />
    </div>
  );
}
