import Slider from "./Slider";

export default function SliderWrapper({ index, portfolioImages, swiperRef, grid }) {
  return (
    <div className="relative h-full w-full min-h-0 min-w-0">
      <Slider
        grid={grid}
        index={index}
        images={portfolioImages}
        swiperRef={swiperRef}
      />
    </div>
  );
}
