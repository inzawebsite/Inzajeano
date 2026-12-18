"use client";

import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import { imageAlt, responsiveImage } from "../../../utils/UrlBuilder";
import useGlobalStore from "../../../Store/Store";
import CustomNavigation from "./CustomNavigation";
import { handleNext, handlePrev } from "../../../utils/SliderUtils";

const slideWidths = [384, 640, 768, 960, 1280, 1600, 1920, 2200];
const slideSizes = "(min-width: 1024px) calc(100vw - 200px), 100vw";

export default function Slider({ index: initialIndex = 0, images, swiperRef, grid }) {
  const { setImageNumber, setTotalNumber } = useGlobalStore();
  const [{ activeIndex, moved }, setPosition] = useState({ activeIndex: initialIndex, moved: false });
  const [initialSettled, setInitialSettled] = useState(false);
  const { length } = images;

  function updateActiveSlide(swiper) {
    setPosition((previous) => previous.activeIndex === swiper.realIndex
      ? previous
      : { activeIndex: swiper.realIndex, moved: true });
    setImageNumber(swiper.realIndex + 1);
  }

  function initialize(swiper) {
    updateActiveSlide(swiper);
    setTotalNumber(length);
    // The eager image may have finished before hydration attached its handlers.
    if (swiper.slides[initialIndex]?.querySelector("img")?.complete) setInitialSettled(true);
  }

  // Fade slides overlap, so a hidden slide with a src can still load as if it were visible.
  // Warm the next image after the first settles. Once browsing starts, keep
  // both neighbors available for next/previous navigation and the outgoing fade.
  const neighbors = [(activeIndex + 1) % length];
  if (moved) neighbors.push((activeIndex + length - 1) % length);

  return (
    <Swiper
      ref={swiperRef}
      effect="fade"
      fadeEffect={{ crossFade: true }}
      speed={500}
      initialSlide={initialIndex}
      onSwiper={initialize}
      onSlideChange={updateActiveSlide}
      className="gallery-swiper h-full min-h-0 min-w-0 overflow-hidden"
      modules={[EffectFade]}
    >
      {images.map((image, index) => {
        const active = index === activeIndex;
        const initial = index === initialIndex;
        const showImage = active || ((initialSettled || moved) && neighbors.includes(index));
        const imageProps = showImage ? responsiveImage(image, slideWidths, slideSizes) : null;
        const { width, height } = imageProps ?? {};
        // Lock the reserved ratio to the asset dimensions before any CDN variant decodes.
        const aspectRatio = width && height ? `${width} / ${height}` : undefined;

        return (
          <SwiperSlide
            aria-hidden={!active}
            className="!flex !items-center !justify-center !w-full !h-full min-h-0 min-w-0 lg:!items-start"
            style={{ "--gallery-slide-offset": `${index * -100}%` }}
            key={image._key ?? index}
          >
            <div
              className="relative !w-full min-h-0 min-w-0 justify-center items-center overflow-hidden p-2 lg:h-full lg:items-start lg:px-7 lg:pt-[var(--desktop-gallery-top)] lg:pb-[var(--desktop-gallery-bottom)]"
              style={{ display: grid ? "flex" : undefined }}
            >
              {active && (
                <CustomNavigation
                  onClickPrev={() => handlePrev(swiperRef)}
                  onClickNext={() => handleNext(swiperRef)}
                />
              )}
              {imageProps && (
                <img
                  className="sliderImage h-auto w-full object-contain object-center lg:h-full lg:max-h-full lg:max-w-full lg:object-left-top"
                  style={{ aspectRatio }}
                  {...imageProps}
                  alt={imageAlt(image)}
                  loading={initial ? "eager" : "lazy"}
                  fetchPriority={initial ? "high" : active ? "auto" : "low"}
                  onLoad={initial ? () => setInitialSettled(true) : undefined}
                  onError={initial ? () => setInitialSettled(true) : undefined}
                />
              )}
            </div>
          </SwiperSlide>
        );
      })}
    </Swiper>
  );
}
