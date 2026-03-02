import { Metadata } from "next";
import TeamContent from "./TeamContent";

export const metadata: Metadata = {
    title: "Our Team",
    description: "Meet the founders and instructors behind Bato and Bay AI Academy — Shreet Thakurathi, Ismith Tiwari, and our expert teaching team.",
};

export default function TeamPage() {
    return <TeamContent />;
}
