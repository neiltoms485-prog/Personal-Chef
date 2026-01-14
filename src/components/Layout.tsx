import type { ReactNode } from "react";

type LayoutProps = {
  title?: string;
  children: ReactNode;
};

export default function Layout({ title, children }: LayoutProps) {
  return (
    <main style={{ maxWidth: 1100, margin: "0 auto", padding: "32px 16px" }}>
      {title ? <h1 style={{ marginTop: 0 }}>{title}</h1> : null}
      {children}
    </main>
  );
}