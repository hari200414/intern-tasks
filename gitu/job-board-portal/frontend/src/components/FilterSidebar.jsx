import { useState } from "react";
import { MapPin, Briefcase, DollarSign } from "lucide-react";

const FilterSidebar = ({ filters, setFilters }) => {
  const [locations] = useState([
    "New York",
    "San Francisco",
    "Remote",
    "Los Angeles",
    "Chicago",
  ]);
  const [jobTypes] = useState([
    "Full-time",
    "Part-time",
    "Contract",
    "Internship",
    "Remote",
  ]);
  const [salaryRanges] = useState([
    { label: "Any", min: 0, max: 0 },
    { label: "$30k - $50k", min: 30000, max: 50000 },
    { label: "$50k - $80k", min: 50000, max: 80000 },
    { label: "$80k - $120k", min: 80000, max: 120000 },
    { label: "$120k+", min: 120000, max: 999999 },
  ]);

  const handleFilterChange = (type, value) => {
    setFilters((prev) => ({
      ...prev,
      [type]: value === "all" ? "" : value,
    }));
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Filters</h3>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Location
          </label>
          <select
            value={filters.location || "all"}
            onChange={(e) => handleFilterChange("location", e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="all">All Locations</option>
            {locations.map((location) => (
              <option key={location} value={location}>
                {location}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Job Type
          </label>
          <select
            value={filters.type || "all"}
            onChange={(e) => handleFilterChange("type", e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="all">All Types</option>
            {jobTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Salary Range
          </label>
          <select
            value={filters.salary || "all"}
            onChange={(e) => handleFilterChange("salary", e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="all">All Ranges</option>
            {salaryRanges.map((range) => (
              <option key={range.label} value={range.label}>
                {range.label}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={() => setFilters({ location: "", type: "", salary: "" })}
          className="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors"
        >
          Clear Filters
        </button>
      </div>
    </div>
  );
};

export default FilterSidebar;
