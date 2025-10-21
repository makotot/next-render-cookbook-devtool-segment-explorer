export default function DevtoolDefault() {
  return (
    <div
      aria-hidden
      style={{
        position: "fixed",
        right: 8,
        bottom: 8,
        fontSize: 10,
        color: "#64748b",
        background: "rgba(100,116,139,0.08)",
        padding: "2px 6px",
        borderRadius: 4,
        pointerEvents: "none",
        zIndex: 40,
      }}
    >
      @devtool default
    </div>
  );
}

