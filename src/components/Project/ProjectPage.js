"use client";
import React, { useEffect, useRef, useState } from "react";
import Siderbar from "../Sidebar/Siderbar";
import SliderWrapper from "../App/SliderWrapper";
import useGlobalStore from "../../../Store/Store";
import { AnimatePresence, motion } from "framer-motion";
import GridImages from "../GridImages/GridImages";
import { PortableText } from "@portabletext/react";
import Head from "next/head";
import { portableTextComponents } from "../../../utils/portableTextConfig";

const App = ({ portfolioImages, projectData }) => {
  const swiperRef = useRef(null);

  const { slider, info, setInfo, setSlider } = useGlobalStore();

  useEffect(() => {
    setSlider(true); 
  }, []);

  return (
    <div className="h-[100svh] w-full overflow-hidden flex flex-col lg:grid lg:grid-cols-[200px_minmax(0,1fr)] lg:grid-rows-[minmax(0,1fr)] lg:gap-5">
      <Siderbar swiperRef={swiperRef} slideCount={portfolioImages?.length ?? 0} />

      <main className="relative h-full w-full min-h-0 min-w-0 lg:[--desktop-gallery-bottom:calc(var(--desktop-sidebar-nav-bottom)_+_var(--desktop-sidebar-info-space))]">
        
        {slider && portfolioImages && portfolioImages.length > 0 && (
          <SliderWrapper
            swiperRef={swiperRef}
            portfolioImages={portfolioImages}
          />
        )}
        {!slider && portfolioImages && portfolioImages.length > 0 && (
          <div className="p-5 w-full  lg:p-7 ">
            <GridImages portfolioImages={portfolioImages} />
          </div>
        )}
        <AnimatePresence>
          {info && projectData && (
            <motion.div
              onClick={() => setInfo(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              style={{ backgroundColor: "rgba(255,255,255,0.85)" }}
              className="fixed p-5 lg:p-7 z-[999] top-0 w-full h-screen overflow-y-scroll "
            >
              <div className="max-w-[80vw] mt-16 prose prose-p:!text-[#101010]">
                <PortableText components={portableTextComponents} value={projectData.info} />
                <div className="flex flex-col mt-5">
                  {projectData.links &&
                    projectData.links.map((link, index) => (
                      <a
                        key={index}
                        target="_blank"
                        className="font-extrabold w-fit hover-underline-animation cursor-progress text-[#202020]"
                        href={link.url}
                      >
                        {link.title}
                      </a>
                    ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default App;
