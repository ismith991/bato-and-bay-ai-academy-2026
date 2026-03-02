import { Metadata } from "next";
import SyllabusContent from "./SyllabusContent";

export const metadata: Metadata = {
    title: "Syllabus",
    description: "8-week intensive AI bootcamp syllabus — from Python to deploying AI agents. Practical, hands-on learning.",
};

export default function SyllabusPage() {
    return <SyllabusContent />;
}
