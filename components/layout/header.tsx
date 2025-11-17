"use client";

import React from "react";
import Image from "next/image";
import { Search, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ArrowDown, ArrowLeftToLine, Bell } from "../svgs/svg";
import logo from "../../public/logo.png";
import avatars from "../../public/avatars.png";
import { Divider } from "../ui/divider";

interface HeaderProps {
  onMenuClick: () => void;
}

export default function Header({ onMenuClick }: HeaderProps) {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="flex items-center justify-between gap-4 px-6 py-4">
        {/* Left side - Logo and Menu */}
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            onClick={onMenuClick}
            className="md:hidden"
            aria-label="Toggle menu"
          >
            <Image
              height={400}
              width={400}
              src={logo}
              alt="Flex Delivery Logo"
              className="h-full w-full object-contain"
            />
          </Button>

          <div className="hidden items-center gap-2 md:flex">
            <Image src={logo} alt="Flex Delivery Logo" />
            <ArrowLeftToLine />
          </div>
        </div>

        {/* Center - Search */}
        <div className="flex-1 max-w-[320px]">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6D747A] size-" />
            <input
              type="text"
              placeholder="Search for anything"
              className="w-full rounded-md bg-[#F9F9FA] py-2 pl-9 pr-4 text-sm placeholder-[#6D747A] focus:border-[#6D747A] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#6D747A]"
            />
          </div>
        </div>

        {/* Right side - Actions and Profile */}
        <div className="hidden md:flex items-center gap-4">
          {/* Quick actions dropdown */}
          <Button variant="ghost" size="sm" className="gap-2">
            <ArrowDown />
            Quick actions
          </Button>

          <Divider height={32} width={2} />

          {/* Notifications */}
          <Button variant="ghost" size="icon" aria-label="Notifications">
            <div className="relative">
              <Bell />
              <span className="absolute -right-1 -top-1 flex h-3 w-3 items-center justify-center rounded-full bg-orange-500 text-[10px] font-bold text-white">
                2
              </span>
            </div>
          </Button>

          <Divider height={32} width={2} />

          {/* User avatars */}
          <Image src={avatars} alt="Avatars" />

          <Divider height={32} width={2} />

          {/* User profile */}
          <div className="flex items-center gap-2">
            <div className="h-10 w-10 rounded-full border-2 border-[#eaecf2] bg-[#eaecf234] flex items-center justify-center text-sm font-bold text-black">
              BE
            </div>
            <div className="hidden sm:block">
              <p className="text-xs font-semibold text-slate-900">
                e6rhrdfrdsb
              </p>
              <p className="text-xs text-slate-500">ADMIN</p>
            </div>
            <ChevronDown className="h-4 w-4 text-slate-400" />
          </div>
        </div>
      </div>
    </header>
  );
}
