import type { Metadata } from "next";
import { HomeTemplate } from "@/templates";
import { getRouteMetadata } from "@/lib/route-page";

export function generateMetadata(): Metadata { return getRouteMetadata([], "cn") ?? {}; }

export default function ChineseHomePage() { return <HomeTemplate />; }
