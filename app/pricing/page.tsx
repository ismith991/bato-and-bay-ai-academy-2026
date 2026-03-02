import { Metadata } from "next";
import PricingContent from "./PricingContent";

export const metadata: Metadata = {
    title: "Pricing",
    description: "Affordable AI bootcamp pricing starting at $219 CAD. Early Bird, Regular, and Premium plans with 7-day money-back guarantee.",
};

export default function PricingPage() {
    return <PricingContent />;
}
