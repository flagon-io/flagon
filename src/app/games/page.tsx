import type { Metadata } from "next";
import { ProductIndex } from "@/components/product-index";

export const metadata: Metadata = {
  title: "Games",
  description:
    "The games Flagon, Inc. makes, each with its own site and its own team. Exoverse is a story game on the real earth, and past it, and Riffover is a rhythm game that plays along with the music app you already use.",
};

export default function Page() {
  return <ProductIndex kind="game" />;
}
