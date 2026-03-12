const ThemeToggle = ({ isDark, onToggle }) => {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      style={{
        position: "relative",
        width: 52,
        height: 28,
        borderRadius: 999,
        border: `1px solid ${isDark ? "#4f46e5" : "#e5e7eb"}`,
        background: isDark ? "#111827" : "#f9fafb",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 6px",
        cursor: "pointer",
        boxShadow: "0 6px 16px rgba(15,23,42,0.15)",
        transition:
          "background 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease",
      }}
    >
      <span
        style={{
          fontSize: 12,
          opacity: isDark ? 0.4 : 1,
          color: isDark ? "#e5e7eb" : "#f59e0b",
        }}
      >
        ☀️
      </span>
      <span
        style={{
          fontSize: 12,
          opacity: isDark ? 1 : 0.4,
          color: "#a5b4fc",
        }}
      >
        🌙
      </span>
      <span
        style={{
          position: "absolute",
          top: 3,
          left: isDark ? 27 : 3,
          width: 22,
          height: 22,
          borderRadius: "50%",
          background: "#ffffff",
          boxShadow: "0 2px 6px rgba(15,23,42,0.25)",
          transition: "left 0.25s ease, transform 0.1s ease",
        }}
      />
    </button>
  );
};

export default ThemeToggle;
