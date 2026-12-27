const paths = {
  /** External page. */
  diagonal: "M6 18 18 6M8 6h10v10",
  /** Another page on this site. */
  right: "M4 12h16M13 5l7 7-7 7",
  /** Download, or a section lower on the same page. */
  down: "M12 4v16M5 13l7 7 7-7",
  up: "M12 20V4M5 11l7-7 7 7",
};

export function ArrowIcon({
  direction = "right",
  inline = false,
}: {
  direction?: keyof typeof paths;
  /** Follows underlined text. Omit the space before it so that the underline stops at the text. */
  inline?: boolean;
}) {
  return (
    <svg
      className={inline ? "arrow-icon arrow-icon--inline" : "arrow-icon"}
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path d={paths[direction]} stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}
