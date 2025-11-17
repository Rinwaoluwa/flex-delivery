"use client";

import { useState } from "react";
import Header from "@/components/layout/header";
import Sidebar from "@/components/layout/sidebar";
import MainContent from "@/components/layout/main-content";
import Footer from "@/components/layout/footer";
import { NavigationProvider } from "@/contexts/navigation-context";

export default function Home() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <NavigationProvider>
      <div className="h-screen flex flex-col bg-[#F9F9FA]">
        <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
        <div className="flex flex-1 overflow-hidden">
          <Sidebar
            isOpen={sidebarOpen}
            onToggle={() => setSidebarOpen(!sidebarOpen)}
          />
          <div className="flex flex-1 flex-col overflow-hidden">
            <MainContent />

            {/* <Footer /> */}
          </div>
        </div>
      </div>
    </NavigationProvider>
  );
}
