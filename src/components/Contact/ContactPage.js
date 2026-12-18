"use client";

import React from "react";
import { imageAlt, responsiveImage } from "../../../utils/UrlBuilder";
import { PortableText } from "@portabletext/react";
import { portableTextComponents } from "../../../utils/portableTextConfig";

const ContactPage = ({ contactData }) => {
  return (
    <div className="p-5 sm:p-5 w-screen lg:p-0 lg:pt-3 lg:pl-2 flex flex-col overflow-y-scroll">
      <div className="flex w-full flex-row gap-3 flex-wrap  ">
        {contactData.images &&
          contactData.images.map((img, index) => (
            <img
              key={index}
              className="w-auto lg:h-[200px]"
              {...responsiveImage(img, [240, 480, 768, 1100], "(min-width: 1024px) 320px, 100vw")}
              alt={imageAlt(img)}
              loading={index === 0 ? "eager" : "lazy"}
            />
          ))}
      </div>
      <div className="prose min-w-[80vw] mt-20 prose-p:!text-[#101010]">
        <PortableText components={portableTextComponents} value={contactData.content} />
      </div>
    </div>
  );
};

export default ContactPage;
