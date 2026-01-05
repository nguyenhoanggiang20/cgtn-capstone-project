import BannerGroup from "@/components/Home/BannerGroup";
import CategoryGroup from "@/components/Home/CategoryGroup";
import CollectionGroup from "@/components/Home/CollectionGroup";
import FlashSale from "@/components/Home/FlashSale";
import FourBanners from "@/components/Home/FourBanners";
import HomeSwiper from "@/components/Home/HomeSwiper";
import KeyboardCollection from "@/components/Home/KeyboardCollection";
import LatestNews from "@/components/Home/LatestNews";
import MonitorCollection from "@/components/Home/MonitorCollection";
import NewCollection from "@/components/Home/NewCollection";
import TodayCoupons from "@/components/Home/TodayCoupons";
import { getAllCategories } from "@/services/categoryApi";
import { getActiveCoupons } from "@/services/couponApi";
import { getNewestProducts, getBestSellingProducts, filterProduct } from "@/services/productApi";
import { getAllNews } from "@/services/newsApi";
import { getSampleByName, FlashSaleData } from "@/services/sampleApi";
import { Product } from "@/types/product";

export default async function HomePage() {
  const categories = await getAllCategories();
  const newestProducts = await getNewestProducts(8);
  const bestSellingProducts = await getBestSellingProducts(8);
  
  // Helper function to get products by category name or keywords
  const getProductsByCategoryName = async (searchTerms: string[]): Promise<Product[]> => {
    try {
      // Find category by matching any of the search terms
      const category = categories.find(c => {
        const categoryName = c.name?.toLowerCase() || '';
        return searchTerms.some(term => 
          categoryName === term.toLowerCase() || 
          categoryName.includes(term.toLowerCase())
        );
      });

      if (!category) {
        console.warn(`Category not found for search terms: ${searchTerms.join(', ')}`);
        console.log('Available categories:', categories.map(c => c.name));
        return [];
      }

      if (!category.subcategory || category.subcategory.length === 0) {
        console.warn(`Category "${category.name}" has no subcategories`);
        return [];
      }

      console.log(`Found category "${category.name}" with ${category.subcategory.length} subcategories`);

      // Fetch products for each subcategory and combine
      const allProductsPromises = category.subcategory.map(async (subcat) => {
        try {
          const products = await filterProduct({ subCategoryId: subcat._id });
          console.log(`Subcategory "${subcat.name}" (${subcat._id}): ${products.length} products`);
          return products;
        } catch (error) {
          console.error(`Error fetching products for subcategory ${subcat._id}:`, error);
          return [];
        }
      });
      
      const allProductsArrays = await Promise.all(allProductsPromises);
      
      // Flatten and remove duplicates
      const productsMap = new Map();
      allProductsArrays.flat().forEach((product) => {
        if (product && product._id && !productsMap.has(product._id)) {
          productsMap.set(product._id, product);
        }
      });
      
      const result = Array.from(productsMap.values());
      console.log(`Total products for category "${category.name}": ${result.length}`);
      return result;
    } catch (error) {
      console.error(`Error fetching products for search terms ${searchTerms.join(', ')}:`, error);
      return [];
    }
  };
  
  // Filter products for different collections
  // Use multiple search terms to be more flexible
  const pcGamingProducts = await getProductsByCategoryName(["pc tgg", "pc gaming", "pc", "gaming"]);
  const monitorProducts = await getProductsByCategoryName(["màn hình", "monitor", "màn"]);
  const keyboardProducts = await getProductsByCategoryName(["gaming gear"]);
  
  // Fetch news
  const generalNewsData = await getAllNews('general', 1, 6).catch(() => ({ news: [], total: 0, page: 1, limit: 6 }));
  const techNewsData = await getAllNews('tech', 1, 4).catch(() => ({ news: [], total: 0, page: 1, limit: 4 }));
  
  // Fetch flash sale data
  const flashSaleSample = await getSampleByName('flash-sale-products').catch(() => null);
  const flashSaleData: FlashSaleData | null = 
    flashSaleSample?.data && 
    typeof flashSaleSample.data === 'object' && 
    'title' in flashSaleSample.data && 
    'products' in flashSaleSample.data && 
    'endTime' in flashSaleSample.data
      ? (flashSaleSample.data as FlashSaleData)
      : null;
  
  // Fetch active coupons
  const activeCoupons = await getActiveCoupons().catch(() => []);
  
  return (
    <div className="bg-[#f5f5f5]">
      <div className="min-h-[150px] container mx-auto">
        <HomeSwiper categories={categories} />
        <BannerGroup />
        <TodayCoupons coupons={activeCoupons} />
        <CategoryGroup initialCategories={categories} />
        <FlashSale flashSaleData={flashSaleData} />
        <NewCollection newestProducts={newestProducts} bestSellingProducts={bestSellingProducts} />
        <FourBanners />
        <CollectionGroup title="PC GAMING" products={pcGamingProducts} viewAllHref="/products?category=pc-gaming" />
        <MonitorCollection products={monitorProducts} />
        <KeyboardCollection products={keyboardProducts} />
        <LatestNews generalNews={generalNewsData.news} techNews={techNewsData.news} />
      </div>
    </div>
  );
}