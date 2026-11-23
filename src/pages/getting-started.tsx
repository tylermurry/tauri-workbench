import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Page } from "./example";

export function GettingStartedPage({ onBrowse }: { onBrowse: () => void }) {
  return (
    <Page title="Getting started" description="Use Tauri Workbench as a starting point for compact desktop apps.">
      <Button onClick={onBrowse}>Explore the design system <ArrowRight /></Button>

      <section className="example">
        <header>
          <h2>Run from source</h2>
          <p>From the project folder, install the dependencies and launch the desktop app.</p>
        </header>
        <pre className="code-sample"><code>{`bun install --frozen-lockfile
bun run tauri dev`}</code></pre>
      </section>

      <section className="example">
        <header>
          <h2>Build your first screen</h2>
          <p>Read <code>DESIGN.md</code> for layout and interaction conventions. Use the controls in <code>src/components/ui</code> and try them in Kitchen Sink before composing your screen.</p>
        </header>
      </section>
    </Page>
  );
}
