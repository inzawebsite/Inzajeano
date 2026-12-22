"use client";

import React, { useEffect, useRef } from "react";
import SiteFrame from "./SiteFrame";
import SliderWrapper from "./SliderWrapper";
import useGlobalStore from "../../../Store/Store";
import GridImages from "../GridImages/GridImages";

const App = ({ portfolioImages }) => {
  const swiperRef = useRef(null);

  const { slider, setSlider } = useGlobalStore();

  useEffect(() => {
    setSlider(true);
  }, []);

  return (
    <SiteFrame swiperRef={swiperRef} slideCount={portfolioImages.length}>
      <h1 className="sr-only">Inzajeano Latif — Documentary and Portrait Photographer</h1>
      {slider && portfolioImages.length > 0 && (
        <SliderWrapper
          swiperRef={swiperRef}
          portfolioImages={portfolioImages}
        />
      )}

      {!slider && (
        <div className="h-full p-5 [&>div]:max-h-full lg:p-0">
          <GridImages portfolioImages={portfolioImages} />
        </div>
      )}
    </SiteFrame>
  );
};

export default App;
