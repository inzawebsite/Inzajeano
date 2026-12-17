export function handlePrev(swiperRef) {
  const swiper = swiperRef.current?.swiper;
  if (!swiper) return;
  if (swiper.realIndex === 0) swiper.slideTo(swiper.slides.length - 1);
  else swiper.slidePrev();
}

export function handleNext(swiperRef) {
  const swiper = swiperRef.current?.swiper;
  if (!swiper) return;
  if (swiper.realIndex === swiper.slides.length - 1) swiper.slideTo(0);
  else swiper.slideNext();
}
