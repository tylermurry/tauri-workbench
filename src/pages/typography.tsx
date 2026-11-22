import { CodeSample, Example, Page } from "./example";
import { ExternalLink } from "lucide-react";

export function TypographyPage() {
  return (
    <Page title="Typography" description="A compact scale for page titles, section headers, labels, and code.">
      <a className="catalog-docs-link" href="https://ui.shadcn.com/docs/components/typography" target="_blank" rel="noreferrer">
        shadcn/ui documentation <ExternalLink size={13} aria-hidden="true" />
      </a>
      <Example title="Type scale">
        <div className="type-scale">
          <div><span className="type-page">Project settings</span><code>20px · 650</code></div>
          <div><span className="type-section">Workspace preferences</span><code>14px · 650</code></div>
          <div><span>Choose how the workspace opens.</span><code>13px · 400</code></div>
          <div><span className="text-xs font-medium text-secondary-foreground">Default project</span><code>12px · 500</code></div>
          <div><span className="font-mono text-xs">NTH-104</span><code>12px · monospace</code></div>
        </div>
      </Example>
      <CodeSample>{`<h1>Project settings</h1>\n<h2>Workspace preferences</h2>\n<p className="text-xs text-muted-foreground">Applies to this device.</p>`}</CodeSample>
    </Page>
  );
}
