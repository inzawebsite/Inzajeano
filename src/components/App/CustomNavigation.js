"use client";

import ArrowLeftImage from "../../../public/assets/left-arrow.png";
import ArrowRightImage from "../../../public/assets/right-arrow.png";

export default function CustomNavigation({ onClickPrev, onClickNext }) {
  return (
    <div className="pointer-events-none absolute inset-0 z-40">
      <div
        onClick={onClickPrev}
        className="pointer-events-auto absolute inset-y-0 left-0 w-1/2"
        style={{ cursor: `url(${ArrowLeftImage.src}) 2 2, auto` }}
      />
      <div
        onClick={onClickNext}
        className="pointer-events-auto absolute inset-y-0 right-0 w-1/2"
        style={{ cursor: `url(${ArrowRightImage.src}) 2 2, auto` }}
      />
    </div>
  );
}
