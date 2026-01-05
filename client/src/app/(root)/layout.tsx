"use client"
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import PreFooter from "@/components/layout/PreFooter";
import NotificationProvider from "@/components/providers/NotificationProvider";
import React from "react";
import dynamic from "next/dynamic";

// Dynamic import with SSR disabled - react-chatbotify uses goober which accesses document at module load
const MyChatBot = dynamic(() => import("@/components/shared/MyChatBot"), {
  ssr: false,
});

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <NotificationProvider>
      <div>
        <Header />
        {children}
        <PreFooter />
        <Footer />
      </div>
      <MyChatBot />
    </NotificationProvider>
  );
};

export default Layout;
