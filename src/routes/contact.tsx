import { createFileRoute } from "@tanstack/react-router";
import ContactPage from "@/pages/ContactUsPage";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
});