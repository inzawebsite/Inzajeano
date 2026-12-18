"use client";

import { PortableText } from "@portabletext/react";
import React, { Suspense } from "react";
import GridImages from "../GridImages/GridImages";
import { portableTextComponents } from "../../../utils/portableTextConfig";

const NewsItem = ({ news }) => {
  const createMarkup = (htmlString) => {
    return { __html: htmlString };
  };

  return (
    <div>
      <h1 className="text-xl w-fit mb-2 !text-[#202020] hover-underline-animation cursor-progress">
        {news.title}
      </h1>
      <div className="flex flex-row gap-2 mb-3 flex-wrap">
        {news.images && <GridImages portfolioImages={news.images} />}
        {news.videos &&
          news.videos.map((vid, index) => (
            <div key={index} dangerouslySetInnerHTML={createMarkup(vid)} />
          ))}
      </div>
      <div className="flex flex-col prose max-w-[60ch]">
        {news.content && (
          <PortableText
            components={portableTextComponents}
            value={news.content}
          />
        )}
        <p className="!text-[#202020] mt-2">{news._createdAt.slice(0, 10)}</p>
      </div>
    </div>
  );
};

export default NewsItem;
