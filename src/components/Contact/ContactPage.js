import React from "react";
import { imageAlt, responsiveImage } from "../../../utils/UrlBuilder";
import { PortableText } from "@portabletext/react";
import { portableTextComponents } from "../../../utils/portableTextConfig";
import { linkContactEmail } from "./contactEmail";

const contactTextComponents = {
  ...portableTextComponents,
  marks: {
    ...portableTextComponents.marks,
    "public-contact-email": ({ value, children }) => (
      <a
        href={value.href}
        className="!text-[#595959] decoration-neutral-400 underline-offset-4 transition-colors hover:!text-black hover:decoration-black focus-visible:!text-black"
      >
        {children}
      </a>
    ),
  },
};

const ContactPage = ({ contactData }) => {
  return (
    <div className="flex flex-col pb-5">
      <div className="flex w-full flex-row gap-3 flex-wrap  ">
        {contactData.images &&
          contactData.images.map((img, index) => (
            <img
              key={index}
              className="h-auto max-w-full lg:h-[200px] lg:w-auto"
              {...responsiveImage(img, [240, 480, 768, 1100], "(min-width: 1024px) 320px, 100vw")}
              alt={imageAlt(img)}
              loading={index === 0 ? "eager" : "lazy"}
            />
          ))}
      </div>
      <div className="prose mt-20 max-w-[60ch] prose-p:!text-[#101010]">
        <PortableText components={contactTextComponents} value={linkContactEmail(contactData.content)} />
      </div>
    </div>
  );
};

export default ContactPage;
