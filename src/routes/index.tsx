import { createFileRoute } from "@tanstack/react-router";
import { Portfolio } from "@/components/portfolio/Portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Santhosh Kumaar G S — CSE Student & AI/ML Developer" },
      {
        name: "description",
        content:
          "Portfolio of Santhosh Kumaar G S — Computer Science Engineering student building AI-powered solutions, intelligent software, and modern web applications.",
      },
      { property: "og:title", content: "Santhosh Kumaar G S — CSE Student & AI/ML Developer" },
      {
        property: "og:description",
        content:
          "AI, Machine Learning, Data Science, and Web Development projects by a CSE student at PSNA College of Engineering and Technology.",
      },
    ],
  }),
  component: Portfolio,
});
