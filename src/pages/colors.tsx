import { Example, Page } from "./example";

const groups = [
  { title: "Surfaces", entries: [["Application", "--background"], ["Sidebar", "--sidebar"], ["Main surface", "--card"], ["Overlay", "--popover"], ["Hover", "--hover"], ["Border", "--border"]] },
  { title: "Text and interaction", entries: [["Primary text", "--foreground"], ["Secondary text", "--secondary-foreground"], ["Muted text", "--muted-foreground"], ["Primary accent", "--primary"], ["Selection", "--accent"], ["Focus ring", "--ring"]] },
  { title: "Feedback", entries: [["Success", "--success"], ["Warning", "--warning"], ["Destructive", "--destructive"]] },
];

export function ColorsPage() {
  return (
    <Page title="Colors" description="Semantic tokens for every surface and interaction. Switch appearance to compare the palettes.">
      {groups.map(group => (
        <Example key={group.title} title={group.title}>
          <div className="swatch-grid">
            {group.entries.map(([label, variable]) => (
              <div className="swatch" key={variable}>
                <div className="swatch-fill" style={{ backgroundColor: `var(${variable})` }} />
                <div><strong>{label}</strong><code>{variable}</code></div>
              </div>
            ))}
          </div>
        </Example>
      ))}
    </Page>
  );
}
