"use client";

import React from "react";

interface CollectionHeaderProps {
  title: string;
  tags: string[];
  selectedTag?: string | null;
  onTagClick: (tag: string) => void;
}

const CollectionHeader: React.FC<CollectionHeaderProps> = ({ title, tags, selectedTag, onTagClick }) => {
  return (
    <div className="flex items-center justify-between p-6 border-b border-gray-100">
      {/* Title */}
      <h2 className="border-l-4 border-primary pl-3 text-2xl font-bold text-gray-800">
        {title}
      </h2>

      {/* Tags */}
      <div className="flex items-center gap-3">
        {tags.map((tag, index) => {
          const isSelected = selectedTag === tag;
          return (
            <button
              key={index}
              onClick={() => onTagClick(tag)}
              className={`px-4 py-2 text-sm rounded-full transition-all duration-300 cursor-pointer ${
                isSelected
                  ? "bg-primary text-white"
                  : "bg-gray-100 hover:bg-primary hover:text-white text-gray-700"
              }`}
            >
              {tag}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default CollectionHeader;
