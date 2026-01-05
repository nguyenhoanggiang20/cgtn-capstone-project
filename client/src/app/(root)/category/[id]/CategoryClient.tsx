"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { useSnackbar } from "notistack";
import {
  FaHeart,
  FaRegHeart,
  FaRegStar,
  FaShoppingCart,
  FaStar,
} from "react-icons/fa";
import { Product } from "@/types/product";
import { Category } from "@/types/category";
import { useCartStore } from "@/store";
import EmptyState from "@/components/shared/EmptyState";
import ProductCardSkeleton from "@/components/shared/ProductCardSkeleton";
import { filterProduct } from "@/services/productApi";

interface CategoryClientProps {
  category: Category;
  initialProducts: Product[];
  selectedSubcategoryId?: string;
}

const CategoryClient: React.FC<CategoryClientProps> = ({
  category,
  initialProducts: products,
  selectedSubcategoryId,
}) => {
  const router = useRouter();
  const [favorites, setFavorites] = useState<number[]>([]);
  
  // Filter products client-side to ensure they belong to the correct category/subcategory
  const filteredInitialProducts = useMemo(() => {
    return products.filter((product) => {
      if (selectedSubcategoryId) {
        // Check if product's subcategory matches
        return product.subcategory?._id === selectedSubcategoryId;
      } else {
        // Check if product's subcategory belongs to this category
        return category.subcategory?.some(
          (subcat) => subcat._id === product.subcategory?._id
        );
      }
    });
  }, [products, category.subcategory, selectedSubcategoryId]);

  const [allProducts, setAllProducts] = useState<Product[]>(filteredInitialProducts);
  const [selectedSubcategory, setSelectedSubcategory] = useState<string | undefined>(
    selectedSubcategoryId
  );
  const [isLoading, setIsLoading] = useState(false);
  const addItem = useCartStore((state) => state.addItem);
  const { enqueueSnackbar } = useSnackbar();

  // Update products when selectedSubcategoryId changes (e.g., from URL)
  useEffect(() => {
    const filtered = products.filter((product) => {
      if (selectedSubcategoryId) {
        return product.subcategory?._id === selectedSubcategoryId;
      } else {
        return category.subcategory?.some(
          (subcat) => subcat._id === product.subcategory?._id
        );
      }
    });
    setAllProducts(filtered);
    setSelectedSubcategory(selectedSubcategoryId);
  }, [selectedSubcategoryId, products, category.subcategory]);

  const formatPrice = (price: number) => {
    return price.toLocaleString("vi-VN") + "đ";
  };

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);

    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(
          <FaStar key={i} className="w-3 h-3 text-yellow-400 fill-current" />
        );
      } else {
        stars.push(<FaRegStar key={i} className="w-3 h-3 text-gray-300" />);
      }
    }
    return stars;
  };

  const toggleFavorite = (productId: string) => {
    const numId = parseInt(productId);
    setFavorites((prev) =>
      prev.includes(numId)
        ? prev.filter((id) => id !== numId)
        : [...prev, numId]
    );
  };

  const handleAddToCart = (product: Product, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, 1);
    enqueueSnackbar(
      `Đã thêm ${product.name} vào giỏ hàng`,
      {
        variant: "success",
        autoHideDuration: 3000,
      }
    );
  };

  const handleSubcategoryChange = async (subcategoryId: string | undefined) => {
    setSelectedSubcategory(subcategoryId);
    setIsLoading(true);

    try {
      let filtered: Product[] = [];

      if (subcategoryId) {
        // Filter by specific subcategory
        // Backend expects subCategoryId (capital C) in query params
        filtered = await filterProduct({ subCategoryId: subcategoryId });
      } else {
        // Filter by all subcategories in this category
        if (category.subcategory && category.subcategory.length > 0) {
          // Fetch products for each subcategory and combine
          const allProductsPromises = category.subcategory.map((subcat) =>
            filterProduct({ subCategoryId: subcat._id })
          );
          const allProductsArrays = await Promise.all(allProductsPromises);
          // Flatten and remove duplicates
          const productsMap = new Map();
          allProductsArrays.flat().forEach((product) => {
            if (!productsMap.has(product._id)) {
              productsMap.set(product._id, product);
            }
          });
          filtered = Array.from(productsMap.values());
        } else {
          filtered = [];
        }
      }

      // Additional client-side filtering to ensure products belong to the correct category/subcategory
      const filteredProducts = filtered.filter((product) => {
        if (subcategoryId) {
          // Check if product's subcategory matches
          return product.subcategory?._id === subcategoryId;
        } else {
          // Check if product's subcategory belongs to this category
          return category.subcategory?.some(
            (subcat) => subcat._id === product.subcategory?._id
          );
        }
      });

      setAllProducts(filteredProducts);

      // Update URL
      const url = subcategoryId
        ? `/category/${category._id}?subcategory=${subcategoryId}`
        : `/category/${category._id}`;
      router.push(url);
    } catch (error) {
      console.error("Filter error:", error);
      enqueueSnackbar("Có lỗi xảy ra khi lọc sản phẩm", { variant: "error" });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Subcategories Filter */}
      {category.subcategory && category.subcategory.length > 0 && (
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <h3 className="text-sm font-medium text-gray-700 mb-3">Danh mục con:</h3>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => handleSubcategoryChange(undefined)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                !selectedSubcategory
                  ? "bg-green-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Tất cả
            </button>
            {category.subcategory.map((subcat) => (
              <button
                key={subcat._id}
                onClick={() => handleSubcategoryChange(subcat._id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedSubcategory === subcat._id
                    ? "bg-green-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {subcat.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Products Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
      ) : allProducts.length === 0 ? (
        <EmptyState
          title="Không tìm thấy sản phẩm"
          message="Không có sản phẩm nào trong danh mục này"
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {allProducts.map((product) => (
            <div
              key={product._id}
              className="bg-white rounded-lg border border-gray-200 hover:border-green-300 transition-all duration-300 hover:shadow-lg group"
            >
              {/* Product Image */}
              <div className="relative aspect-square p-4">
                <Link href={`/products/${product._id}`}>
                  <Image
                    src={
                      product.images?.[0]?.url ||
                      product.image?.url ||
                      "/images/placeholder-product.svg"
                    }
                    alt={product.name}
                    fill
                    className="object-cover rounded-lg group-hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  />
                </Link>
                <button
                  onClick={() => toggleFavorite(product._id)}
                  className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-sm hover:shadow-md transition-shadow"
                >
                  {favorites.includes(parseInt(product._id)) ? (
                    <FaHeart className="w-4 h-4 text-red-500" />
                  ) : (
                    <FaRegHeart className="w-4 h-4 text-gray-400" />
                  )}
                </button>
              </div>

              {/* Product Info */}
              <div className="p-4 space-y-3">
                {product.brand && product.category && (
                  <div className="text-xs text-gray-500">
                    {product.brand} • {product.category}
                  </div>
                )}

                <Link href={`/products/${product._id}`}>
                  <h3 className="font-medium text-gray-900 line-clamp-2 hover:text-green-600 transition-colors">
                    {product.name}
                  </h3>
                </Link>

                {/* Rating */}
                {product.avg_review && (
                  <div className="flex items-center gap-1">
                    {renderStars(product.avg_review)}
                    {product.totalComment && (
                      <span className="text-xs text-gray-500 ml-1">
                        ({product.totalComment})
                      </span>
                    )}
                  </div>
                )}

                {/* Price */}
                <div className="space-y-1">
                  <div className="text-lg font-bold text-red-600">
                    {formatPrice(product.price)}
                  </div>
                </div>

                {/* Stock Status */}
                <div className="text-sm">
                  {product.available > 0 ? (
                    <span className="text-green-600">
                      ✓ Còn hàng ({product.available})
                    </span>
                  ) : (
                    <span className="text-red-600">✗ Hết hàng</span>
                  )}
                </div>

                {/* Add to Cart Button */}
                <button
                  onClick={(e) => handleAddToCart(product, e)}
                  disabled={product.available === 0}
                  className={`w-full py-2 px-4 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 ${
                    product.available > 0
                      ? "bg-green-600 text-white hover:bg-green-700"
                      : "bg-gray-300 text-gray-500 cursor-not-allowed"
                  }`}
                >
                  <FaShoppingCart className="w-4 h-4" />
                  {product.available > 0 ? "Thêm vào giỏ" : "Hết hàng"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CategoryClient;

