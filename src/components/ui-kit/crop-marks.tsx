const CORNERS = [
  "top-4 left-4 border-t border-l",
  "top-4 right-4 border-t border-r",
  "bottom-4 left-4 border-b border-l",
  "right-4 bottom-4 border-r border-b",
];

export function CropMarks() {
  return CORNERS.map((corner) => (
    <span
      key={corner}
      aria-hidden="true"
      className={`pointer-events-none absolute z-1 size-3.5 border-[#fbfaf8]/70 max-sm:hidden sm:size-4 ${corner}`}
    />
  ));
}
