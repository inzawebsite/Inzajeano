"use client";
import { imageAlt, responsiveImage, sanityImage } from "../../../utils/UrlBuilder";
import usePDFStore from "../../../Store/PDFStore";
import { useRef, useState } from "react";
import { X } from "lucide-react";
import { handleNext, handlePrev } from "../../../utils/SliderUtils";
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

  const trigger = useRef(null);
  function close() {
    setOpen(false);
    trigger.current?.focus({ preventScroll: true });
  }

  const swiperRef = useRef(null);

  return (
    <div className="min-w-0">
      <button
        ref={trigger}
        type="button"
        aria-label={`${pdf ? "Select" : "Open"} image ${index + 1}`}
        aria-pressed={pdf ? images.includes(pdfImage) : undefined}
        onClick={pdf ? handleClick : () => setOpen(true)}
        className="block min-h-6 min-w-6 max-w-full"
      >
        <img
          className="h-[200px] w-auto object-contain"
          style={{ opacity: images.includes(pdfImage) ? 0.4 : 1 }}
          {...responsiveImage(img, [240, 400, 640, 960], "(max-width: 640px) 85vw, 360px")}
          alt={imageAlt(img)}
          loading="lazy"
        />
      </button>
      {open && (
        <div
          role="dialog"
          aria-label="Image viewer"
          onKeyDown={(event) => {
            if (event.key === "Escape") close();
            if (event.key === "ArrowLeft") handlePrev(swiperRef);
            if (event.key === "ArrowRight") handleNext(swiperRef);
          }}
          className="absolute inset-0 z-10 bg-black/80 p-3 lg:p-10"
        >
          <div className="relative w-full h-full flex items-center justify-center">
            <button
              type="button"
              autoFocus
              aria-label="Close image viewer"
              onClick={close}
              className="absolute right-0 top-0 z-50 h-6 w-6"
            >
              <X color="white" />
            </button>
            <SliderWrapper
              grid={true}
              index={index}
              swiperRef={swiperRef}
              portfolioImages={portfolioImages}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default ImageItem;
