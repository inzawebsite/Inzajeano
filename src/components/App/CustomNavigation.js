"use client";

import { useEffect, useState } from "react";
import ArrowLeftImage from "../../../public/assets/left-arrow.png";
import ArrowRightImage from "../../../public/assets/right-arrow.png";

export default function CustomNavigation({ onClickPrev, onClickNext, swiperRef, slideIndex, grid }) {
  const [dimensions, setDimensions] = useState(null);

  useEffect(() => {
    if (grid) return;

    const swiper = swiperRef.current?.swiper;
    const image = swiper?.slides?.[slideIndex]?.querySelector("img");
    if (!image || !swiper.el) return;

    function measure() {
      const imageWidth = image.width;
      const sliderWidth = swiper.el.clientWidth;
      if (!image.complete || !image.naturalWidth || imageWidth <= 0 || sliderWidth <= 0) {
        setDimensions(null);
        return;
      }
      setDimensions((previous) => (
        previous?.imageWidth === imageWidth && previous.sliderWidth === sliderWidth
          ? previous
          : { imageWidth, sliderWidth }
      ));
    }

    const observer = new ResizeObserver(measure);
    observer.observe(image);
    observer.observe(swiper.el);
    image.addEventListener("load", measure);
    image.addEventListener("error", measure);
    measure();

    return () => {
      observer.disconnect();
      image.removeEventListener("load", measure);
      image.removeEventListener("error", measure);
    };
  }, [grid, slideIndex, swiperRef]);

  const measured = !grid && dimensions;
  const split = measured ? Math.min(measured.imageWidth / 2, measured.sliderWidth) : null;

  return (
    <div className="absolute inset-y-0 flex flex-row justify-between w-full z-40 pointer-events-none">
      <div
        onClick={onClickPrev}
        className="h-[100vh] absolute bottom-0 left-0 pointer-events-auto"
        style={{
          cursor: `url(${ArrowLeftImage.src}) 2 2, auto`,
          width: measured ? `${split}px` : "50%",
        }}
      />
      <div
        onClick={onClickNext}
        className="absolute inset-y-0 right-0 pointer-events-auto"
        style={{
          cursor: `url(${ArrowRightImage.src}) 2 2, auto`,
          width: measured ? `${measured.sliderWidth - split}px` : "50%",
        }}
      />
    </div>
  );
}
