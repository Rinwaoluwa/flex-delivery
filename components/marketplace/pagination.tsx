"use client";

import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PaginationControlsProps {
  totalItems: number;
  itemsPerPage: number;
  currentPage: number;
  onItemsPerPageChange: (items: number) => void;
  onPageChange: (page: number) => void;
}

export default function PaginationControls({
  totalItems,
  itemsPerPage,
  currentPage,
  onItemsPerPageChange,
  onPageChange,
}: PaginationControlsProps) {
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  return (
    <div className="flex flex-col items-center justify-end gap-4 sm:flex-row transition-opacity duration-300 w-full">
      <div className="flex items-center gap-4">
        <label className="text-sm font-medium text-slate-700">
          Items per page
        </label>
        <select
          value={itemsPerPage}
          onChange={(e) => onItemsPerPageChange(Number(e.target.value))}
          className="text-sm transition-all duration-200 hover:border-slate-300 cursor-pointer hover:shadow-sm"
        >
          <option value={10}>10</option>
          <option value={25}>25</option>
          <option value={50}>50</option>
          <option value={100}>100</option>
          <option value={500}>500</option>
          <option value={1000}>1000</option>
        </select>
      </div>

      <div className="text-sm text-slate-600 font-medium">
        {startItem} – {endItem} of {totalItems}
      </div>

      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onPageChange(1)}
          disabled={currentPage === 1}
          className="text-[#3D464D] transition-all duration-200 hover:bg-slate-100 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          First
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage === 1}
          className="transition-all duration-200 hover:bg-slate-100 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage === totalPages}
          className="transition-all duration-200 hover:bg-slate-100 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onPageChange(totalPages)}
          disabled={currentPage === totalPages}
          className="text-[#3D464D] transition-all duration-200 hover:bg-slate-100 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <p>Last</p>
        </Button>
      </div>
    </div>
  );
}
