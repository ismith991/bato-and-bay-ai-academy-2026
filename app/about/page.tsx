import { Metadata } from "next";
import AboutContent from "./AboutContent";

export const metadata: Metadata = {
    title: "About Us",
    description: "Learn about Bato and Bay AI Academy — founded by Shreet Thakurathi and Ismith Tiwari to connect Nepali engineers with global AI opportunities.",
};

export default function AboutPage() {
    return <AboutContent />;
}
