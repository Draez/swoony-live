/** Osoittava käsi. Muoto määritellään kerran, ja <Kasi> viittaa siihen. */
export function KasiSymboli() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <symbol id="kasi" viewBox="0 0 116 72" overflow="visible">
        <rect x="0" y="16" width="17" height="52" rx="3" />
        <path d="M21 22c5-1 9-4 13-9 3-4 7-8 12-10 5-2 9 2 7 7-1 3-3 6-5 9h59c10 0 10 16 0 16H70v3H45c-3 0-3 3 0 3h22c2.500 3.500 2 8-1.500 10.500H46c-3 0-3 3 0 3h16.500c1.500 4-.5 8.500-4.500 9.500H45c-10 0-15-2-24-4z" />
      </symbol>
    </svg>
  );
}

export function Kasi({ width }: { width: number | "100%" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 116 72"
      width={width}
      fill="#1E17B8"
      style={{ flex: "none", display: "block", overflow: "visible", height: "auto" }}
    >
      <use href="#kasi" />
    </svg>
  );
}

export function Logo({ fontSize, gap, kasi }: { fontSize: number; gap: number; kasi: number }) {
  return (
    <span
      className="b"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap,
        fontSize,
        lineHeight: 1,
        whiteSpace: "nowrap",
        color: "#1E17B8",
      }}
    >
      Tuolla
      <Kasi width={kasi} />
    </span>
  );
}
