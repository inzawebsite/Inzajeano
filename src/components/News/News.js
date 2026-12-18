import React from "react";
import NewsItem from "./NewsItem";

const News = ({ newsData }) => {
  return (
    <div className="flex flex-col gap-10 pb-5">
      {newsData.map((news) => (
        <NewsItem key={news._id} news={news} />
      ))}
    </div>
  );
};

export default News;
