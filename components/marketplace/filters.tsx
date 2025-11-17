"use client";

import { useState } from "react";
import { Search, Columns3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Arrow3, Calendar, Column, Filter } from "../svgs/svg";

interface FiltersProps {
  onFiltersChange: (filters: any) => void;
}

export default function MarketplaceFilters({ onFiltersChange }: FiltersProps) {
  const [showAdvancedFilter, setShowAdvancedFilter] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({
    itemTitle: "Any",
    location: "Any",
    sellingMode: "Any",
    status: "Any",
    priceFrom: "",
    priceTo: "",
    dateFrom: "",
    dateTo: "",
  });

  const handleFilterChange = (field: string, value: string) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
  };

  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    onFiltersChange({ ...filters, searchTerm: value });
  };

  const handleReset = () => {
    const resetFilters = {
      itemTitle: "Any",
      location: "Any",
      sellingMode: "Any",
      status: "Any",
      priceFrom: "",
      priceTo: "",
      dateFrom: "",
      dateTo: "",
    };
    setSearchTerm("");
    setFilters(resetFilters);
    onFiltersChange(resetFilters);
  };

  const handleApplyFilter = () => {
    onFiltersChange({ ...filters, searchTerm });
  };

  return (
    <>
      {/* Search and action buttons */}
      <div className="flex flex-wrap items-center gap-3 my-6">
        <div className="flex-1 min-w-xs">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search assets"
              value={searchTerm}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="w-80 w-max-[288px] rounded-lg border border-slate-200 py-2 pl-9 pr-4 text-sm placeholder-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all duration-200"
            />
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleReset}
          className="hover:bg-slate-100 transition-all duration-200 active:scale-95"
        >
          Reset
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="hover:bg-slate-100 transition-all duration-200 active:scale-95"
        >
          <Arrow3 />
          Sort
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setShowAdvancedFilter(!showAdvancedFilter)}
          className="hover:bg-slate-100 transition-all duration-200 active:scale-95"
        >
          <Filter />
          Advanced filter
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="hover:bg-slate-100 transition-all duration-200 active:scale-95"
        >
          <Column />
          Select Columns
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="hover:bg-slate-100 transition-all duration-200 active:scale-95"
        >
          <Calendar />
          Date
        </Button>
      </div>
      <div className="space-y-4 p-6 bg-[#FBFCFE] border border-[#EAECF2] rounded-sm">
        {/* Advanced filter section */}
        {showAdvancedFilter && (
          <div className="pt-1">
            <h3 className="mb-4 font-semibold text-slate-900">
              Advanced filter
            </h3>

            {/* Four column filter dropdowns */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 mb-4">
              {/* Item Title */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Item Title
                </label>
                <select
                  value={filters.itemTitle}
                  onChange={(e) =>
                    handleFilterChange("itemTitle", e.target.value)
                  }
                  className="w-full bg-white rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all duration-200 hover:border-slate-300 cursor-pointer"
                >
                  <option>Any</option>
                  <option>Used Iphone 12</option>
                  <option>New Samsung Galaxy S10</option>
                  <option>Used Fridge</option>
                </select>
              </div>

              {/* Location */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Location
                </label>
                <select
                  value={filters.location}
                  onChange={(e) =>
                    handleFilterChange("location", e.target.value)
                  }
                  className="w-full bg-white rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all duration-200 hover:border-slate-300 cursor-pointer"
                >
                  <option>Any</option>
                  <option>Egbeda</option>
                  <option>Lagos</option>
                  <option>Abuja</option>
                </select>
              </div>

              {/* Ad Selling Mode */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Ad Selling Mode
                </label>
                <select
                  value={filters.sellingMode}
                  onChange={(e) =>
                    handleFilterChange("sellingMode", e.target.value)
                  }
                  className="w-full bg-white rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all duration-200 hover:border-slate-300 cursor-pointer"
                >
                  <option>Any</option>
                  <option>P. Protection, D. Contact</option>
                  <option>Direct Contact</option>
                  <option>Payment Protection</option>
                </select>
              </div>

              {/* Status */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Status
                </label>
                <select
                  value={filters.status}
                  onChange={(e) => handleFilterChange("status", e.target.value)}
                  className="w-full bg-white rounded-lg border border-blue-500 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200 cursor-pointer"
                >
                  <option>Any</option>
                  <option>Pending</option>
                  <option>Active</option>
                  <option>Sold</option>
                </select>
              </div>
            </div>

            {/* Price and Date Range */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 mb-4">
              {/* Price Range */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Price Range
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="From: Minimum Amount"
                    value={filters.priceFrom}
                    onChange={(e) =>
                      handleFilterChange("priceFrom", e.target.value)
                    }
                    className="flex-1 bg-white rounded-lg border border-slate-200 px-3 py-2 text-sm placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all duration-200 hover:border-slate-300"
                  />
                  <input
                    type="text"
                    placeholder="To: Maximum Amount"
                    value={filters.priceTo}
                    onChange={(e) =>
                      handleFilterChange("priceTo", e.target.value)
                    }
                    className="flex-1 bg-white rounded-lg border border-slate-200 px-3 py-2 text-sm placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all duration-200 hover:border-slate-300"
                  />
                </div>
              </div>

              {/* Creation Date Range */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Creation Date Range
                </label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <input
                      type="date"
                      value={filters.dateFrom}
                      onChange={(e) =>
                        handleFilterChange("dateFrom", e.target.value)
                      }
                      className="w-full bg-white! rounded-lg border border-slate-200 px-3 py-2 pr-10 text-sm 
                      focus:border-blue-500 focus:outline-none focus:ring-1 
                      focus:ring-blue-500 transition-all duration-200 
                      hover:border-slate-300 cursor-pointer"
                    />

                    <div className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none">
                      <Calendar />
                    </div>
                  </div>
                  <div className="relative flex-1">
                    <input
                      type="date"
                      value={filters.dateTo}
                      onChange={(e) =>
                        handleFilterChange("dateTo", e.target.value)
                      }
                      className="w-full bg-white! rounded-lg border border-slate-200 px-3 py-2 pr-10 text-sm 
                      focus:border-blue-500 focus:outline-none focus:ring-1 
                      focus:ring-blue-500 transition-all duration-200 
                      hover:border-slate-300 cursor-pointer"
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none">
                      <Calendar />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Filter buttons */}
            <div className="flex gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={handleReset}
                className="hover:bg-slate-100 transition-all duration-200 active:scale-95"
              >
                Reset
              </Button>
              <Button
                size="sm"
                onClick={handleApplyFilter}
                className="bg-orange-500 hover:bg-orange-600 text-white transition-all duration-200 active:scale-95 shadow-sm hover:shadow-md"
              >
                Apply filter
              </Button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
