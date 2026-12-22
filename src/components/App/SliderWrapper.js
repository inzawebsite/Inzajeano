import Slider from "./Slider";
import CustomNavigation from "./CustomNavigation";
import { handleNext, handlePrev } from "../../../utils/SliderUtils";

export default function SliderWrapper({ index, portfolioImages, swiperRef, grid }) {
  return (
    <div className="relative h-full w-full min-h-0 min-w-0">
      {!grid && portfolioImages.length > 1 && (
        <CustomNavigation
          surround
          onClickPrev={() => handlePrev(swiperRef)}
          onClickNext={() => handleNext(swiperRef)}
        />
      )}
      <Slider
        grid={grid}
        index={index}
        images={portfolioImages}
        swiperRef={swiperRef}
      />
    </div>
  );
}
