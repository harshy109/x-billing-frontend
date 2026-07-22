import { Input } from "../../components/ui";

function VendorFilters({
  search,
  onSearchChange,
}) {
  return (
    <Input
      label="Search Vendor"
      placeholder="Search by name or code..."
      value={search}
      onChange={(e) => onSearchChange(e.target.value)}
    />
  );
}

export default VendorFilters;