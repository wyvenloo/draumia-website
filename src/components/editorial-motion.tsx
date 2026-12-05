import type { ReactNode } from "react";
import { ContentSectionAnimation } from "@/components/motion/content-section-animation";

export function EditorialMotion({ children }: { children: ReactNode }) {
  return <ContentSectionAnimation><div className="editorial-motion-surface">{children}</div></ContentSectionAnimation>;
}
