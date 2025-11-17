"use client";

import React, { useState, useMemo } from "react";
import { useNavigation } from "@/contexts/navigation-context";
import ListingDetailPage from "@/components/listing-detail/listing-detail-page";
import MarketplaceOverview from "@/components/marketplace/overview";
import MarketplaceFilters from "@/components/marketplace/filters";
import MarketplaceTable from "@/components/marketplace/table";
import PaginationControls from "@/components/marketplace/pagination";
import EmptyState from "@/components/marketplace/empty-state";
import { MARKETPLACE_DATA } from "@/data/marketplace-data";
import { Button } from "../ui/button";
import { Export } from "../svgs/svg";

export default function MainContent() {
  const { currentPage } = useNavigation();
  const [itemsPerPage, setItemsPerPage] = useState(50);
  const [currentPageNum, setCurrentPageNum] = useState(1);
  const [filters, setFilters] = useState({
    itemTitle: "Any",
    location: "Any",
    sellingMode: "Any",
    status: "Any",
    priceFrom: "",
    priceTo: "",
    dateFrom: "",
    dateTo: "",
    searchTerm: "",
  });

  const filteredData = useMemo(() => {
    return MARKETPLACE_DATA.filter((item) => {
      if (filters.itemTitle !== "Any" && item.adTitle !== filters.itemTitle)
        return false;
      if (filters.location !== "Any" && item.location !== filters.location)
        return false;
      if (
        filters.sellingMode !== "Any" &&
        item.sellingMode !== filters.sellingMode
      )
        return false;
      if (filters.status !== "Any" && item.status !== filters.status)
        return false;
      if (
        filters.priceFrom &&
        parseInt(item.askingPrice.replace(/,/g, "")) <
          parseInt(filters.priceFrom)
      )
        return false;
      if (
        filters.priceTo &&
        parseInt(item.askingPrice.replace(/,/g, "")) > parseInt(filters.priceTo)
      )
        return false;

      if (filters.dateFrom && item.creationDate < filters.dateFrom)
        return false;
      if (filters.dateTo && item.creationDate > filters.dateTo) return false;

      // Search functionality
      if (filters.searchTerm) {
        const searchLower = filters.searchTerm.toLowerCase();
        const matchesSearch =
          item.adTitle.toLowerCase().includes(searchLower) ||
          item.sellerName.toLowerCase().includes(searchLower) ||
          item.location.toLowerCase().includes(searchLower) ||
          item.adId.toString().includes(searchLower);
        if (!matchesSearch) return false;
      }

      return true;
    });
  }, [filters]);

  const handleItemsPerPageChange = (items: number) => {
    setItemsPerPage(items);
    setCurrentPageNum(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPageNum(page);
  };

  const handleFiltersChange = (newFilters: typeof filters) => {
    setFilters(newFilters);
    setCurrentPageNum(1);
  };

  if (currentPage === "listing-detail") {
    return <ListingDetailPage />;
  }

  return (
    <main className="flex-1 overflow-y-scroll">
      <div className="space-y-6 p-6">
        <div className="flex items-center justify-between">
          <p className="text-lg font-semibold text-black">Marketplace</p>
          <Button variant="ghost" onClick={() => {}} aria-label="Toggle menu">
            <Export />
            Export
          </Button>
        </div>

        <div className="bg-white rounded-sm shadow-sm px-6">
          <MarketplaceOverview />
          <div className="border-b border-[#EAECF2] pb-8 mx-4"></div>
          <MarketplaceFilters onFiltersChange={handleFiltersChange} />

          {filteredData.length > 0 ? (
            <>
              <MarketplaceTable
                itemsPerPage={itemsPerPage}
                currentPage={currentPageNum}
                data={filteredData}
              />

              <div className="flex items-center justify-between px-6 py-4">
                <PaginationControls
                  totalItems={filteredData.length}
                  itemsPerPage={itemsPerPage}
                  currentPage={currentPageNum}
                  onItemsPerPageChange={handleItemsPerPageChange}
                  onPageChange={handlePageChange}
                />
              </div>
            </>
          ) : (
            <div className="rounded-lg border border-slate-200 bg-white shadow-sm">
              <EmptyState />
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
