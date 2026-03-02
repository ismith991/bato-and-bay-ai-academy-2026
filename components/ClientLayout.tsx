"use client";

import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const AIChatWidget = dynamic(() => import("@/components/AIChatWidget"), { ssr: false });

export default function ClientLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <Navbar />
            <main>{children}</main>
            <Footer />
            <AIChatWidget />
        </>
    );
}
