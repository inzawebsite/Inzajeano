"use client";
import { imageAlt, responsiveImage, sanityImage } from "../../../utils/UrlBuilder";
import usePDFStore from "../../../Store/PDFStore";
import { useRef, useState } from "react";
import { X } from "lucide-react";
import SliderWrapper from "../App/SliderWrapper";

const ImageItem = ({ img, index, pdf, portfolioImages }) => {
  const { addImage, images, removeImage } = usePDFStore();

  const [open, setOpen] = useState(false);
  const pdfImage = pdf ? sanityImage(img).width(1600).url() : null;

  const handleClick = async () => {
    if (!pdf) return;

    if (images.includes(pdfImage)) {
      removeImage(pdfImage);
    } else {
      addImage(pdfImage);
    }
  };

  const handleOpen = async () => {
    setOpen(true);
  };

  const swiperRef = useRef(null);

  return (
    <div
      key={index}
      onClick={() => {
        if (pdf) {
          handleClick();
        } else if (!open) {
          handleOpen();
        }
      }}
      className=""
    >
      {open && (
        <div
          style={{ backgroundColor: "rgba(0,0,0,0.8)" }}
          className="absolute flex items-center justify-center top-0 left-0 w-full h-full p-3 lg:p-10"
        >
          <div className="relative w-full h-full flex items-center justify-center">
            <X
              color="white"
              onClick={() => setOpen(false)}
              className="cursor-pointer absolute z-50 top-0 right-0"
            />
            <SliderWrapper 
            grid={true}
              index={index}
              swiperRef={swiperRef}
              portfolioImages={portfolioImages}
            />
          </div>
        </div>
      )}
      <img
        className="h-[200px] w-auto object-cover"
        style={{ opacity: images.includes(pdfImage) ? 0.4 : 1 }}
        {...responsiveImage(img, [240, 400, 640, 960], "(max-width: 640px) 85vw, 360px")}
        alt={imageAlt(img)}
        loading="lazy"
      />
    </div>
  );
};

export default ImageItem;
