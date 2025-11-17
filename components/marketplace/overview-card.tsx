"use client";

import React from "react";
import { Divider } from "../ui/divider";

interface OverviewCardProps {
  label: string;
  value: number | string;
}

export default function OverviewCard({ label, value }: OverviewCardProps) {
  return (
    <div className="flex gap-6 h-8">
      <Divider height={60} width={1.5} />
      <div>
        <p className="text-[9.90px] text-[#757F8C]">{label}</p>
        <p className="mt-1 text-md font-semibold text-[#1D1E20]">{value}</p>
      </div>
    </div>
  );
}
