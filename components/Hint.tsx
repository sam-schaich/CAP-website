import type { ReactNode } from "react";

export default function Hint({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <details
      style={{
        marginTop: 16,
        padding: "0.75rem 1rem",
        border: "1px solid #d6c6a8",
        borderRadius: 8,
        background: "#faf6ec",
      }}
    >
      <summary style={{ cursor: "pointer", fontWeight: "bold" }}>
        💡 Need a hint?
      </summary>
      <p style={{ marginTop: 12, marginBottom: 0 }}>
        <strong>{label}:</strong> {children}
      </p>
    </details>
  );
}