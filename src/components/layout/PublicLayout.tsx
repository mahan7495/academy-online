"use client";

import { useState } from "react";
import { Footer } from "@/components/layout/Footer";
import { MobileSidebar } from "@/components/layout/MobileSidebar";
import { Navbar } from "@/components/layout/Navbar";

type PublicLayoutProps = {
  children: React.ReactNode;
  activeLink?: string;
};

export function PublicLayout({ children, activeLink }: PublicLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <>
      <MobileSidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      <Navbar
        activeLink={activeLink}
        onMenuClick={() => setIsSidebarOpen(true)}
      />
      {children}
      <Footer />
    </>
  );
}
