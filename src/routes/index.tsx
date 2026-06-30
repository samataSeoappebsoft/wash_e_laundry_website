// src/routes/index.tsx
import { createFileRoute } from "@tanstack/react-router";
import IndexPage from "../pages/IndexPage";

export const Route = createFileRoute("/")({
  component: IndexPage,
  head: () => ({
    meta: [
      {
        title:
          "Wash-e Laundry — Premium laundry, washed with love · Free pickup",
      },
      {
        name: "description",
        content:
          "Free doorstep pickup. Hohenstein-certified machines. Eco-friendly process. Laundry & dry cleaning delivered in 24 hours across 40+ Indian cities. Flat 45% off your first order.",
      },
    ],
  }),
});
