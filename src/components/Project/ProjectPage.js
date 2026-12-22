"use client";
import React, { useEffect, useRef } from "react";
import SiteFrame from "../App/SiteFrame";
import SliderWrapper from "../App/SliderWrapper";
import useGlobalStore from "../../../Store/Store";
import { AnimatePresence, motion } from "framer-motion";
import GridImages from "../GridImages/GridImages";
import { PortableText } from "@portabletext/react";
import { usePathname } from "next/navigation";
import { portableTextComponents } from "../../../utils/portableTextConfig";

const App = ({ portfolioImages, projectData }) => {
  const swiperRef = useRef(null);
  const hasInfo = projectData?.info?.some((block) =>
    block.children?.some((span) => span.text?.trim())
  ) || projectData?.links?.some((link) => link.url);
  const infoLabel = usePathname().startsWith("/commission/") ? "Commission info" : "Project info";

  const { slider, info, setInfo, setSlider } = useGlobalStore();

  useEffect(() => {
    setSlider(true);
  }, []);

  return (
    <SiteFrame swiperRef={swiperRef} slideCount={portfolioImages?.length ?? 0} infoLabel={hasInfo ? infoLabel : undefined}>
      {slider && portfolioImages && portfolioImages.length > 0 && (
        <SliderWrapper
          swiperRef={swiperRef}
          portfolioImages={portfolioImages}
        />
      )}
      {!slider && portfolioImages && portfolioImages.length > 0 && (
        <div className="w-full p-5 lg:h-full lg:p-0 lg:[&>div]:max-h-full">
          <GridImages portfolioImages={portfolioImages} />
        </div>
      )}
      <AnimatePresence>
        {info && hasInfo && (
          <motion.div
            onClick={() => setInfo(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            style={{ backgroundColor: "rgba(255,255,255,0.85)" }}
            className="fixed p-5 lg:p-7 z-[999] top-0 w-full h-screen overflow-y-scroll lg:absolute lg:inset-0 lg:h-full"
          >
            <div className="max-w-[80vw] mt-16 prose prose-p:!text-[#101010]">
              <PortableText components={portableTextComponents} value={projectData.info} />
              <div className="flex flex-col mt-5">
                {projectData.links &&
                  projectData.links.map((link, index) => (
                    <a
                      key={index}
                      target="_blank"
                      className="font-extrabold min-h-6 min-w-6 w-fit hover-underline-animation text-[#202020]"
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
    </SiteFrame>
  );
};

export default App;
