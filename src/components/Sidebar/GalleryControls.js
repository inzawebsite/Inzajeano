"use client";

import useGlobalStore from "../../../Store/Store";
import { handleNext, handlePrev } from "../../../utils/SliderUtils";

const galleryControl = "relative inline-flex h-10 w-10 shrink-0 lg:h-6 lg:w-6 items-center justify-center p-0 text-neutral-600 transition-colors hover:text-black focus-visible:text-black disabled:cursor-default lg:after:absolute lg:after:-inset-2 lg:after:content-['']";

const counterText = "whitespace-nowrap text-sm font-normal leading-none text-neutral-600 lg:text-base lg:leading-none";

function Chevron({ next = false }) {
  return (
    <svg aria-hidden="true" width="9" height="15" viewBox="0 0 6 10" fill="none" className="text-inherit max-lg:h-4 max-lg:w-2.5 lg:absolute lg:left-0 lg:translate-y-[5px]">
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
    <svg
      aria-hidden="true"
      width="14"
      height="14"
      viewBox="0 0 10 10"
      fill="none"
      className="text-inherit max-lg:h-4 max-lg:w-4 max-lg:translate-x-[1.5px] max-lg:[@media(max-resolution:1dppx)]:translate-x-0.5 lg:absolute lg:right-0 lg:translate-y-[5px]"
    >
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
    <div className="mt-1 flex w-full flex-wrap items-center gap-x-2 max-lg:mb-3 lg:mt-auto lg:max-w-[160px] lg:shrink-0 lg:flex-col lg:items-stretch">
      {/* On mobile, match the menu's 9px half-width to the 4.8px chevron half-width. */}
      <div className="contents lg:flex lg:items-center lg:justify-between">
        <p className={`inline-flex select-none items-center max-lg:order-last max-lg:ml-auto max-lg:translate-x-[4.2px] lg:gap-2.5 ${counterText}`}>
          {/* Space the painted 9px chevron while retaining its 24px button. */}
          <button
            type="button"
            aria-label="Previous slide"
            className={`${galleryControl} lg:-mr-[15px]`}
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
            <span className="absolute inset-x-0 top-0 font-normal text-inherit lg:translate-y-2">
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
        {/* The first stroke of Avenir's capital I sits inside the wordmark's left edge. */}
        <button
          type="button"
          className={`${galleryControl} max-lg:justify-start`}
          aria-label={slider ? "Show image grid" : "Show slideshow"}
          disabled={slideCount === 0}
          onClick={() => setSlider(!slider)}
        >
          <GalleryViewIcon slider={slider} />
        </button>
      </div>
      {infoLabel && (
        <button
          type="button"
          aria-expanded={info}
          onClick={() => setInfo(!info)}
          className={`${infoColor} inline-flex min-h-10 items-center text-left text-sm font-normal leading-none underline decoration-neutral-300 underline-offset-4 transition-colors hover:decoration-black focus-visible:decoration-black lg:order-first lg:mb-3 lg:min-h-6 lg:w-full lg:text-base lg:leading-none`}
        >
          {infoLabel}
        </button>
      )}
    </div>
  );
}
