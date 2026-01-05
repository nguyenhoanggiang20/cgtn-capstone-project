import { notFound } from "next/navigation";
import Breadcrumb, { BreadcrumbItem } from "@/components/ui/Breadcrumb";
import { getCategoryById } from "@/services/categoryApi";
import { filterProduct } from "@/services/productApi";
import { Product } from "@/types/product";
import CategoryClient from "./CategoryClient";

interface CategoryPageProps {
  params: Promise<{
    id: string;
  }>;
  searchParams: Promise<{
    subcategory?: string;
  }>;
}

export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
  const { id: categoryId } = await params;
  const { subcategory: subcategoryId } = await searchParams;

  // Fetch category data
  const category = await getCategoryById(categoryId);

  if (!category) {
    notFound();
  }

  // Fetch products for this category (and optionally subcategory)
  // Note: Backend only filters by subcategoryId, not categoryId
  // So we need to filter by all subcategories if no specific subcategory is selected
  let products: Product[] = [];
  
  if (subcategoryId) {
    // Filter by specific subcategory
    // Backend expects subCategoryId (capital C) in query params
    const filterParams = {
      subCategoryId: subcategoryId,
    };
    products = await filterProduct(filterParams);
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
      products = Array.from(productsMap.values());
    } else {
      // Category has no subcategories, return empty array
      products = [];
    }
  }

  // Build breadcrumb
  const breadcrumbItems: BreadcrumbItem[] = [
    {
      label: "Trang chủ",
      href: "/",
    },
    {
      label: category.name,
    },
  ];

  // If viewing a subcategory, add it to breadcrumb
  if (subcategoryId) {
    const subcategory = category.subcategory?.find((sub) => sub._id === subcategoryId);
    if (subcategory) {
      breadcrumbItems.push({
        label: subcategory.name,
      });
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-6">
        {/* Breadcrumb */}
        <div className="mb-6">
          <Breadcrumb items={breadcrumbItems} />
        </div>

        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
            {subcategoryId
              ? category.subcategory?.find((sub) => sub._id === subcategoryId)?.name || category.name
              : category.name}
          </h1>
          <p className="text-gray-600">
            {subcategoryId
              ? `Khám phá các sản phẩm ${category.subcategory?.find((sub) => sub._id === subcategoryId)?.name || ""}`
              : `Khám phá bộ sưu tập ${category.name}`}
          </p>
        </div>

        {/* Category Content */}
        <CategoryClient
          category={category}
          initialProducts={products}
          selectedSubcategoryId={subcategoryId}
        />
      </div>
    </div>
  );
}

