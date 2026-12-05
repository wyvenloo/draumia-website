import type { Metadata } from "next";
import { HomeTemplate } from "@/templates";
import { getRouteMetadata } from "@/lib/route-page";

export const metadata: Metadata = getRouteMetadata([], "en") ?? {};

export default function HomePage() {
  return <HomeTemplate />;
}
