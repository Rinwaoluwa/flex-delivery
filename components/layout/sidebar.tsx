"use client";

import React, { useState } from "react";
import { ChevronRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigation } from "@/contexts/navigation-context";
import {
  Box,
  DashboardLayout,
  Dispute,
  FlexReward,
  Profile,
  Transactions,
  UserSupportTicket,
  Settings,
  Timer,
} from "../svgs/svg";

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

interface MenuItem {
  icon: React.ReactNode;
  label: string;
  badge?: string | number;
  submenu?: Array<{ label: string; badge?: string | number }>;
  active?: boolean;
}

const menuItems: MenuItem[] = [
  { icon: <DashboardLayout />, label: "Dashboard", active: true },
  {
    icon: <Profile />,
    label: "Users",
    badge: "5",
    submenu: [{ label: "View All" }],
  },
  {
    icon: <Box />,
    label: "All Listings",
    submenu: [
      { label: "Delivery Jobs", badge: 5 },
      { label: "Delivery Offers" },
      { label: "Marketplace", badge: 5 },
    ],
  },
  { icon: <FlexReward />, label: "Flex Reward" },
  { icon: <Dispute />, label: "Disputes" },
  {
    icon: <Transactions />,
    label: "Transactions",
    submenu: [{ label: "View All" }],
  },
  { icon: <UserSupportTicket />, label: "User Support Ticket" },
  {
    icon: <Settings />,
    label: "Settings",
    submenu: [{ label: "General" }, { label: "Account" }],
  },
  { icon: <UserSupportTicket />, label: "User Support Ticket" },
  { icon: <Timer />, label: "Blog & Broadcast" },
  { icon: <Timer />, label: "Templates" },
  { icon: <Timer />, label: "Audit Logs" },
];

export default function Sidebar({ isOpen, onToggle }: SidebarProps) {
  const [expandedItems, setExpandedItems] = useState<Set<string>>(
    new Set(["All Listings"])
  );
  const { navigateTo } = useNavigation();

  const toggleSubmenu = (label: string) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(label)) {
      newExpanded.delete(label);
    } else {
      newExpanded.add(label);
    }
    setExpandedItems(newExpanded);
  };

  const handleNavigationClick = (label: string) => {
    if (label === "Dashboard") navigateTo("dashboard" as any);
    else if (label === "All Listings") navigateTo("all-listings" as any);
    else if (label === "Delivery Jobs") navigateTo("delivery-jobs" as any);
    else if (label === "Delivery Offers") navigateTo("delivery-offers" as any);
    else if (label === "Marketplace") navigateTo("marketplace");
    else if (label === "Users") navigateTo("users" as any);
  };

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/70 bg-opacity-50 lg:hidden"
          onClick={onToggle}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-screen w-64 transform bg-[#1E3A8A]! text-slate-50 shadow-lg transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0 z-50 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Close button for mobile */}
        <div className="flex items-center justify-between p-4 lg:hidden border-b border-blue-700">
          <span className="font-bold">Menu</span>
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggle}
            className="text-white hover:bg-blue-700 transition-colors duration-200"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>
        <div className="bg-[#142F7C]! rounded-lg my-12 mx-4 flex flex-col h-[calc(100vh-6rem)] overflow-hidden">
          <nav className="flex-1 overflow-y-auto space-y-1 p-4">
            {menuItems.map((item, index) => (
              <div key={index}>
                <button
                  onClick={() => {
                    handleNavigationClick(item.label);
                    item.submenu && toggleSubmenu(item.label);
                  }}
                  className={`group flex w-full items-center justify-between gap-3 ${
                    item?.active ? "bg-[#FFFFFF33]" : ""
                  } ${
                    item?.submenu && expandedItems.has(item.label)
                      ? "rounded-t-lg"
                      : "rounded-lg"
                  } px-4 py-3 text-sm text-left font-medium transition-all duration-200 hover:bg-[#FFFFFF33] hover:shadow-md active:scale-95 ${
                    item.submenu && expandedItems.has(item.label)
                      ? "bg-[#1E3A8A] shadow-md"
                      : ""
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-blue-300 group-hover:text-blue-100 transition-colors duration-200">
                      {item.icon}
                    </span>
                    <span className="group-hover:text-white transition-colors duration-200">
                      {item.label}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    {item.badge && (
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-orange-500 text-xs font-bold text-white">
                        {item.badge}
                      </span>
                    )}
                    {item.submenu && (
                      <ChevronRight
                        className={`h-4 w-4 transition-transform duration-300 ${
                          expandedItems.has(item.label) ? "rotate-90" : ""
                        }`}
                      />
                    )}
                  </div>
                </button>

                {/* Submenu with animation */}
                {item.submenu && expandedItems.has(item.label) && (
                  <div className="px-4 space-y-1 bg-[#1E3A8A] rounded-b-lg py-1 animate-in fade-in slide-in-from-left-4 duration-200">
                    {item.submenu.map((subitem, subindex) => (
                      <button
                        key={subindex}
                        onClick={() => handleNavigationClick(subitem.label)}
                        className="my-2 flex w-full items-center justify-between gap-2 rounded px-3 py-2 text-sm font-medium text-slate-200 transition-all duration-200 hover:bg-[#FFFFFF33] hover:text-white"
                      >
                        {subitem.label}
                        {subitem.badge && (
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-orange-500 text-xs font-bold text-white">
                            {subitem.badge}
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          <footer className="p-8">
            <div className="flex flex-col items-center gap-2">
              <div className="flex h-8 w-16 items-center justify-center rounded-2xl bg-white text-xs text-[#0C1821] font-bold hover:scale-110 transition-transform duration-200">
                Dev
              </div>
              <p className="text-xs font-semibold text-[#FFFFFFB2]">v2.0</p>
            </div>
          </footer>
        </div>
      </aside>
    </>
  );
}
