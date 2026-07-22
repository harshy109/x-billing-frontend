import { Input } from "../../components/ui";

function VendorFilters({ filters, setFilters }) {
  const handleSearch = (e) => {
    setFilters((prev) => ({
      ...prev,
      search: e.target.value,
    }));
  };

  const updateFilter = (key, value) => {
  setFilters((prev) => ({
    ...prev,
    [key]: value,
  }));
};

  const handleStatus = (e) => {
    setFilters((prev) => ({
      ...prev,
      status: e.target.value,
    }));
  };

  return (
    <div style={{ display: "flex", gap: "16px" }}>
      <Input
        label="Search"
        placeholder="Search vendor..."
        value={filters.search}
        onChange={(e) => updateFilter("search", e.target.value)}
      />

      <div>
        <label>Status</label>

        <select
          value={filters.status}
          onChange={(e) => updateFilter("status", e.target.value)}
        >
          <option>All</option>
          <option>Active</option>
          <option>Inactive</option>
        </select>
      </div>
    </div>
  );
}

export default VendorFilters;