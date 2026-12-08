import { createFileRoute } from "@tanstack/react-router";
import PortfolioApp from "@/components_portfolio/PortfolioApp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dr Monika Singh Soni | Oral & Maxillofacial Surgeon, Research & Awards" },
      {
        name: "description",
        content:
          "Dr Monika Singh Soni — Oral & Maxillofacial Surgeon, consultant in Surat and Ahmedabad, with clinical research and award-winning scientific work.",
      },
      {
        property: "og:title",
        content: "Dr Monika Singh Soni | Oral & Maxillofacial Surgeon, Research & Awards",
      },
      {
        property: "og:description",
        content:
          "Dr Monika Singh Soni’s clinical practice, research publications, and professional honours.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <PortfolioApp />;
}
