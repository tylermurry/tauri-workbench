import type { ReactNode } from "react";

export function Page({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return (
    <article className="catalog-page">
      <header className="page-heading"><h1>{title}</h1><p>{description}</p></header>
      {children}
    </article>
  );
}

export function Example({ title, description, children, heading: Heading = "h2" }: { title: string; description?: string; children: ReactNode; heading?: "h2" | "h3" }) {
  return (
    <section className="example">
      <header><Heading>{title}</Heading>{description && <p>{description}</p>}</header>
      <div className="example-preview">{children}</div>
    </section>
  );
}

export function Demo(props: Omit<Parameters<typeof Example>[0], "heading">) {
  return <Example {...props} heading="h3" />;
}

export function CodeSample({ children }: { children: string }) {
  return (
    <section className="example">
      <header><h2>Usage</h2></header>
      <pre className="code-sample"><code>{children}</code></pre>
    </section>
  );
}
