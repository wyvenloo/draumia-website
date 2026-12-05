import { Capabilities } from "@/components/capabilities";
import { EditorialIntro } from "@/components/editorial-intro";
import { EditorialMotion } from "@/components/editorial-motion";
import { Hero } from "@/components/hero";
import { HomeHeroActions } from "@/components/home-hero-actions";
import { LowerPageMotion } from "@/components/lower-page-motion";
import { PageBrandEntrance } from "@/components/motion/page-brand-entrance";
import { ProjectGrid } from "@/components/project-grid";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export function HomeTemplate() {
  return <><PageBrandEntrance pageKey="home" /><SiteHeader /><LowerPageMotion><main><Hero actions={<HomeHeroActions />} /><EditorialMotion><EditorialIntro /><ProjectGrid /><Capabilities /></EditorialMotion></main><SiteFooter /></LowerPageMotion></>;
}
