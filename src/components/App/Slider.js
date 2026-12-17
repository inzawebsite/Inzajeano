"use client";
import React, { useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { motion } from "framer-motion";
import { EffectFade, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import { imageAlt, responsiveImage } from "../../../utils/UrlBuilder";
import useGlobalStore from "../../../Store/Store";
import CustomNavigation from "./CustomNavigation";
import { handleNext, handlePrev } from "../../../utils/SliderUtils";

const Slider = ({ index: initialIndex, images, open, swiperRef, grid }) => {
  const { setImageNumber, setTotalNumber } = useGlobalStore();
  const imageRef = useRef();

  return ( 
    <Swiper
      ref={swiperRef}
      effect={"fade"}
      initialSlide={initialIndex || 0}
      onSlideChange={() => {
        setImageNumber(swiperRef.current.swiper.realIndex + 1);
        setTotalNumber(swiperRef.current.swiper.slides.length);
      }}
      className="h-full "
      navigation={true}
      lazyPreloadPrevNext={1}
      modules={[EffectFade, Navigation, Pagination]}
    >
      {images.map((image, index) => (
        <SwiperSlide
          className={` !flex !items-center !justify-center !w-full !h-full ${
            open ? "!flex  !justify-center !items-center" : ""
          }`}
          key={index}
        >
          <motion.div
            className="!w-full  justify-center items-center relative overflow-hidden"
            style={{ display: grid ? "flex" : "" }}
            transition={{ duration: 0.5, type: "smooth", ease: "easeInOut" }}
            animate={{
              opacity: index === swiperRef?.current?.swiper?.realIndex ? 1 : 0,
            }}
          >
            {swiperRef?.current?.swiper?.realIndex === index && (
              <CustomNavigation
                grid={grid}
                swiperRef={swiperRef}
                onClickPrev={() => handlePrev(swiperRef, setImageNumber)}
                onClickNext={() => handleNext(swiperRef, setImageNumber)}
              />
            )}
            <motion.img
              ref={imageRef}
              style={{ objectFit: "cover" }}
              className="sliderImage lg:h-screen p-2 md:p-2 lg:p-7 "
              {...responsiveImage(image, [384, 640, 960, 1280, 1600, 2200, 3000],
                "(min-width: 1024px) calc(100vw - 200px), 100vw")}
              alt={imageAlt(image)}
              loading={index === (initialIndex ?? 0) ? "eager" : "lazy"}
            />
          </motion.div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default Slider;
