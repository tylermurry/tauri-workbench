import { ArrowRight, Blend, Layers3, Type } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { PageId } from "@/app/navigation";
import { Page } from "./example";

const links = [
  { page: "colors", title: "Colors", description: "Surfaces, accents, and semantic states.", icon: Blend },
  { page: "typography", title: "Typography", description: "The type scale for desktop interfaces.", icon: Type },
  { page: "kitchen-sink", title: "Kitchen Sink", description: "Try desktop controls and component patterns.", icon: Layers3 },
] as const;

export function OverviewPage({ onNavigate }: { onNavigate: (id: PageId) => void }) {
  return (
    <Page title="Overview" description="Browse Foundations for design tokens, or try the components in Kitchen Sink.">
      <div className="overview-link-grid">
        {links.map(link => (
          <Button key={link.page} variant="ghost" className="overview-link" onClick={() => onNavigate(link.page)}>
            <span className="overview-link-icon"><link.icon /></span>
            <span><strong>{link.title}</strong><small>{link.description}</small></span>
            <ArrowRight className="overview-link-arrow" />
          </Button>
        ))}
      </div>
    </Page>
  );
}
