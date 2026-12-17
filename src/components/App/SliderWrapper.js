import Slider from "./Slider";

export default function SliderWrapper({ index, portfolioImages, swiperRef, grid }) {
  return (
    <div className="w-full h-full relative">
      <Slider
        grid={grid}
        index={index}
        images={portfolioImages}
        swiperRef={swiperRef}
      />
    </div>
  );
}
