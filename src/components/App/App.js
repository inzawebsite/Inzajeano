"use client";

import React, { useEffect, useRef } from "react";
import Siderbar from "../Sidebar/Siderbar";
import SliderWrapper from "./SliderWrapper";
import useGlobalStore from "../../../Store/Store";
import GridImages from "../GridImages/GridImages";
import { AnimatePresence } from "framer-motion";

const App = ({ portfolioImages }) => {
  const swiperRef = useRef(null);

  const { slider, setSlider } = useGlobalStore();

  useEffect(() => {
    setSlider(true);
  }, []);

  return (
    <div className="h-[100svh] w-full overflow-hidden flex flex-col lg:grid lg:grid-cols-[200px_minmax(0,1fr)] lg:grid-rows-[minmax(0,1fr)]">
      <Siderbar swiperRef={swiperRef} slideCount={portfolioImages.length} />
      {slider && portfolioImages.length > 0 && (
        <SliderWrapper
          swiperRef={swiperRef}
          portfolioImages={portfolioImages}
        />
      )}

      {!slider && (
        <div className="p-5 lg:p-10">
          <GridImages portfolioImages={portfolioImages} />
        </div>
      )}
    </div>
  );
};

export default App;
