import { Metadata } from "next";
import ProjectsContent from "./ProjectsContent";

export const metadata: Metadata = {
    title: "Projects",
    description: "Build 8 real-world AI projects during the bootcamp — from chatbots to deployed web apps.",
};

export default function ProjectsPage() {
    return <ProjectsContent />;
}
