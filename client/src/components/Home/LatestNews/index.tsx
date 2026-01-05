import React from "react";
import NewsPanel from "./NewsPanel";
import { News } from "@/types/news";

interface LatestNewsProps {
  generalNews?: News[];
  techNews?: News[];
}

const LatestNews: React.FC<LatestNewsProps> = ({ 
  generalNews = [],
  techNews = []
}) => {
  return (
    <div className="w-full py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Tin tức mới - 8/12 width */}
          <div className="lg:col-span-8">
            <NewsPanel
              title="TIN TỨC MỚI"
              news={generalNews}
              viewAllHref="/news"
              isMainPanel={true}
            />
          </div>

          {/* Tin tức công nghệ - 4/12 width */}
          <div className="lg:col-span-4">
            <NewsPanel
              title="TIN TỨC CÔNG NGHỆ"
              news={techNews}
              viewAllHref="/tech-news"
              isMainPanel={false}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default LatestNews;
