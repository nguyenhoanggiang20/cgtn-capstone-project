"use client";

import React, { useState, useEffect } from "react";
import CollectionHeader from "./CollectionHeader";
import ProductGrid from "./ProductGrid";
import {
  pcGamingTags,
} from "./mockCollectionData";
import { Product } from "@/types/product";

interface CollectionGroupProps {
  title?: string;
  tags?: string[];
  products?: Product[];
  viewAllHref?: string;
}

const CollectionGroup: React.FC<CollectionGroupProps> = ({
  title = "PC GAMING",
  tags = pcGamingTags,
  products = [],
  viewAllHref = "/pc-gaming",
}) => {
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(products);

  // Update filtered products when products prop changes
  useEffect(() => {
    setFilteredProducts(products);
    setSelectedTag(null); // Reset selection when products change
  }, [products]);

  // Parse price range from tag string
  const parsePriceRange = (tag: string): { min?: number; max?: number } => {
    // "Dưới X triệu" → max = X * 1,000,000 - 1
    if (tag.includes("Dưới") && tag.includes("triệu")) {
      const match = tag.match(/(\d+)/);
      if (match) {
        return { max: parseInt(match[1]) * 1000000 - 1 };
      }
    }
    
    // "Trên X triệu" → min = X * 1,000,000
    if (tag.includes("Trên") && tag.includes("triệu")) {
      const match = tag.match(/(\d+)/);
      if (match) {
        return { min: parseInt(match[1]) * 1000000 };
      }
    }
    
    // "X - Y triệu" → min = X * 1,000,000, max = Y * 1,000,000 - 1
    if (tag.includes("-") && tag.includes("triệu")) {
      const matches = tag.match(/(\d+)\s*-\s*(\d+)/);
      if (matches) {
        return {
          min: parseInt(matches[1]) * 1000000,
          max: parseInt(matches[2]) * 1000000 - 1
        };
      }
    }
    
    return {};
  };

  // Filter products by tag
  const filterProductsByTag = (products: Product[], tag: string): Product[] => {
    if (!tag) return products;
    
    const priceRange = parsePriceRange(tag);
    if (priceRange.min !== undefined || priceRange.max !== undefined) {
      return products.filter(p => {
        if (priceRange.min !== undefined && p.price < priceRange.min) return false;
        if (priceRange.max !== undefined && p.price > priceRange.max) return false;
        return true;
      });
    }
    
    // Fallback: if tag doesn't match price pattern, return all products
    return products;
  };

  // Handle tag click
  const handleTagClick = (tag: string) => {
    if (selectedTag === tag) {
      // Deselect if clicking the same tag
      setSelectedTag(null);
      setFilteredProducts(products);
    } else {
      // Select new tag
      setSelectedTag(tag);
      const filtered = filterProductsByTag(products, tag);
      setFilteredProducts(filtered);
    }
  };

  return (
    <div className="w-full py-8">
      <div className="container mx-auto px-4">
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <CollectionHeader 
            title={title} 
            tags={tags} 
            selectedTag={selectedTag}
            onTagClick={handleTagClick}
          />
          <ProductGrid products={filteredProducts} viewAllHref={viewAllHref} />
        </div>
      </div>
    </div>
  );
};

export default CollectionGroup;
