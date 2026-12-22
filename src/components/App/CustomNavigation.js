"use client";

// The white keyline keeps the cursor legible over dark photographs.
function arrowCursor(path, hotspot) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="${path}" stroke="white" stroke-width="3.5"/>
    <path d="${path}" stroke="#171717" stroke-width="1.75"/>
  </svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}") ${hotspot} 11, pointer`;
}

const previousCursor = arrowCursor("M15 3 7 11 15 19", 7);
const nextCursor = arrowCursor("M7 3 15 11 7 19", 15);

export default function CustomNavigation({ onClickPrev, onClickNext, surround = false }) {
  return (
    // The stage centre is 32px right of centre (208px sidebar, 144px credit).
    // Behind Swiper, extend the same click zones into the desktop margins.
    <div className={surround
      ? "pointer-events-none fixed inset-y-0 left-0 -right-16 hidden lg:[@media(pointer:fine)]:block"
      : "pointer-events-none absolute inset-0 z-40"
    }>
      <div
        onClick={onClickPrev}
        className="pointer-events-auto absolute inset-y-0 left-0 w-1/2"
        style={{ cursor: previousCursor }}
      />
      <div
        onClick={onClickNext}
        className="pointer-events-auto absolute inset-y-0 right-0 w-1/2"
        style={{ cursor: nextCursor }}
      />
    </div>
  );
}
