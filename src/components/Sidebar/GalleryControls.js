"use client";

import useGlobalStore from "../../../Store/Store";
import { handleNext, handlePrev } from "../../../utils/SliderUtils";

const galleryControl = "relative inline-flex h-6 w-6 shrink-0 items-center justify-center p-0 text-neutral-600 transition-colors hover:text-black focus-visible:text-black disabled:cursor-default after:absolute after:-inset-2 after:content-['']";

const counterText = "whitespace-nowrap text-[11px] leading-none tracking-wide text-neutral-600";

function Chevron({ next = false }) {
  return (
    <svg aria-hidden="true" width="6" height="10" viewBox="0 0 6 10" fill="none" className="absolute left-0 translate-y-[7.5px] text-inherit">
      <path
        d={next ? "M.625 1.125 5.375 5 .625 8.875" : "M5.375 1.125 .625 5 5.375 8.875"}
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-inherit"
      />
    </svg>
  );
}

function GalleryViewIcon({ slider }) {
  return (
    <svg aria-hidden="true" width="9" height="9" viewBox="0 0 10 10" fill="none" className="absolute right-0 translate-y-[7.5px] text-inherit">
      <path
        d={slider
          ? "M.5 .5h3.25v3.25H.5z M6.25 .5h3.25v3.25H6.25z M.5 6.25h3.25v3.25H.5z M6.25 6.25h3.25v3.25H6.25z"
          : "M.5 1.5h9v7H.5z M4 3.25 7 5 4 6.75z"}
        stroke="currentColor"
        strokeWidth="1"
        strokeLinejoin="round"
        className="text-inherit"
      />
    </svg>
  );
}

export default function GalleryControls({ swiperRef, slideCount, infoLabel }) {
  const { slider, imageNumber, setSlider, info, setInfo } = useGlobalStore();
  const currentSlide = Math.min(Math.max(imageNumber, 1), slideCount);
  const infoColor = info ? "text-black" : "text-neutral-600 hover:text-black focus-visible:text-black";
  const widestCounter = `${"9".repeat(String(slideCount).length)} of ${slideCount}`;

  return (
    <div className="hidden w-full max-w-[144px] shrink-0 flex-col lg:mt-auto lg:flex">
      {infoLabel && (
        <button
          type="button"
          aria-expanded={info}
          onClick={() => setInfo(!info)}
          className={`${infoColor} mb-3 inline-flex min-h-6 w-full items-center text-left text-[11px] leading-none underline decoration-neutral-300 underline-offset-4 transition-colors hover:decoration-black focus-visible:decoration-black`}
        >
          {infoLabel}
        </button>
      )}
      {/* Align the painted controls with the stage while keeping 24px buttons. */}
      <div className="flex items-center justify-between">
        <p className={`inline-flex select-none items-center gap-2.5 ${counterText}`}>
          {/* Space the painted 6px chevron while retaining its 24px button. */}
          <button
            type="button"
            aria-label="Previous slide"
            className={`${galleryControl} -mr-[18px]`}
            disabled={!slider || slideCount < 2}
            onClick={() => handlePrev(swiperRef)}
          >
            <Chevron />
          </button>
          <span className="relative inline-block text-center text-inherit tabular-nums">
            <span aria-hidden="true" className="invisible block">
              {widestCounter}
            </span>
            {/* Match the icons' optical offset while reserving space for both digits. */}
            <span className="absolute inset-x-0 top-0 translate-x-[0.25px] translate-y-[9px] text-inherit">
              {`${currentSlide} of ${slideCount}`}
            </span>
          </span>
          <button
            type="button"
            aria-label="Next slide"
            className={galleryControl}
            disabled={!slider || slideCount < 2}
            onClick={() => handleNext(swiperRef)}
          >
            <Chevron next />
          </button>
        </p>
        <button
          type="button"
          className={galleryControl}
          aria-label={slider ? "Show image grid" : "Show slideshow"}
          onClick={() => setSlider(!slider)}
        >
          <GalleryViewIcon slider={slider} />
        </button>
      </div>
    </div>
  );
}
