"use client";

import React from "react";
import OverviewCard from "@/components/marketplace/overview-card";

const overviewData = [
  { label: "Total created", value: 107 },
  { label: "Total active", value: 70 },
  { label: "Total Sold with Payment Protection", value: 27 },
  { label: "Total Sold w/o Payment Protection", value: 10 },
];

export default function MarketplaceOverview() {
  return (
    <div className="p-4">
      <h3 className="mb-6 text-lg font-semibold text-slate-900">Overview</h3>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {overviewData.map((item) => (
          <OverviewCard
            key={item.label}
            label={item.label}
            value={item.value}
          />
        ))}
      </div>
    </div>
  );
}
