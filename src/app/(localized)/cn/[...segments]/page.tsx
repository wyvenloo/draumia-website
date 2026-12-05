import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EditorialPage } from "@/components/editorial-page";
import { getRouteMetadata, getStaticRouteParams } from "@/lib/route-page";
import { resolveEditorialRoute } from "@/lib/editorial-route";

export const dynamicParams = false;
export function generateStaticParams() { return getStaticRouteParams(); }

export async function generateMetadata({ params }: { params: Promise<{ segments: string[] }> }): Promise<Metadata> {
  const { segments } = await params;
  return getRouteMetadata(segments, "cn") ?? {};
}

export default async function ChineseRoutePage({ params }: { params: Promise<{ segments: string[] }> }) {
  const { segments } = await params;
  const model = resolveEditorialRoute(segments, "cn");
  if (!model) notFound();
  return <EditorialPage model={model} />;
}
