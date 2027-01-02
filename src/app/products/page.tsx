import type { Metadata } from "next";
import { ProductIndex } from "@/components/product-index";

export const metadata: Metadata = {
  title: "Products",
  description:
    "The software Flagon, Inc. builds, each product with its own site and its own team. Flagon Chat is one chat app for work and everyone else, and Cask is a media server you run at home.",
};

export default function Page() {
  return <ProductIndex kind="product" />;
}
