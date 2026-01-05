"use client";

import SharedIcon from "@/components/shared/icons";
import { IconName } from "@/constants/icons";
import Link from "next/link";
import { useState, useMemo } from "react";
import { FaChevronRight } from "react-icons/fa";
import { Category } from "@/types/category";
import Swiper from "./Swiper";

interface MenuCategory {
  id: string;
  title: string;
  href: string;
  icon: string;
  submenu?: {
    title: string;
    items: {
      id: string;
      title: string;
      href: string;
    }[];
  }[];
}

interface HomeMegaMenuProps {
  categories: Category[];
}

const HomeMegaMenu = ({ categories }: HomeMegaMenuProps) => {
  // Map category names to icons based on keywords
  const getIconName = (categoryName: string): IconName => {
    const name = categoryName.toLowerCase();
    if (name.includes("pc") || name.includes("máy tính")) return "MENU";
    if (name.includes("cpu") || name.includes("vi xử lý")) return "MENU";
    if (name.includes("linh kiện") || name.includes("component")) return "MENU";
    if (name.includes("màn hình") || name.includes("monitor")) return "MENU";
    if (name.includes("gaming") || name.includes("game")) return "MENU";
    if (name.includes("laptop")) return "MENU";
    if (name.includes("bàn") || name.includes("ghế") || name.includes("furniture")) return "MENU";
    if (name.includes("streaming")) return "MENU";
    if (name.includes("phụ kiện") || name.includes("accessory")) return "MENU";
    if (name.includes("loa") || name.includes("speaker")) return "MENU";
    if (name.includes("tin tức") || name.includes("news")) return "MENU";
    return "MENU";
  };

  // Transform categories to menu format
  const menuData = useMemo<MenuCategory[]>(() => {
    return categories.map((category) => {
      const categoryName = category.name;
      
      // Generate href for category
      const categoryHref = `/category/${category._id}`;
      
      // Transform subcategories to submenu format
      const submenu: MenuCategory["submenu"] = category.subcategory && category.subcategory.length > 0
        ? [
            {
              title: categoryName,
              items: category.subcategory.map((subcat) => ({
                id: subcat._id,
                title: subcat.name,
                href: `/category/${category._id}?subcategory=${subcat._id}`,
              })),
            },
          ]
        : undefined;

      return {
        id: category._id,
        title: categoryName,
        href: categoryHref,
        icon: categoryName.toUpperCase().replace(/\s+/g, "_"),
        submenu,
      };
    });
  }, [categories]);

  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  if (menuData.length === 0) {
    return null;
  }

  return (
    <div className="flex h-full" onMouseLeave={() => setActiveCategory(null)}>
      {/* Main Categories */}
      <div className="w-full bg-white border-r border-gray-200 max-h-full overflow-y-auto">
        {menuData.map((category) => (
          <div
            key={category.id}
            onMouseEnter={() =>
              setActiveCategory(category.submenu ? category.title : null)
            }
            className={`relative ${
              activeCategory === category.title ? "bg-gray-50" : ""
            }`}
          >
            <div className="flex items-center gap-2 px-3 py-2 group hover:bg-gray-50 transition-all duration-300 text-base">
              <Link
                href={category.href}
                className="flex items-center gap-2 flex-1"
              >
                <SharedIcon
                  iconName={getIconName(category.title)}
                  width={16}
                  height={16}
                  type="ICON"
                  className="text-gray-500 group-hover:text-primary"
                />
                <span className="font-medium text-gray-700 group-hover:text-primary whitespace-nowrap transition-all duration-400 text-base">
                  {category.title}
                </span>
              </Link>
              {category.submenu && (
                <FaChevronRight className="text-black w-2 h-2 flex-shrink-0" />
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Submenu Panel */}
      {activeCategory &&
        menuData.find((cat) => cat.title === activeCategory)?.submenu && (
          <div className="absolute left-full top-0 min-w-[960px] h-full overflow-y-auto shadow-lg bg-white border border-gray-200 z-50">
            <div className="p-4">
              <div className="grid grid-cols-3 gap-4">
                {menuData
                  .find((cat) => cat.title === activeCategory)
                  ?.submenu?.map((submenu, index) => (
                    <div key={index} className="space-y-2">
                      <h3 className="font-medium text-gray-900 pb-1 border-b border-gray-200 text-sm">
                        {submenu.title}
                      </h3>
                      <ul className="space-y-1">
                        {submenu.items.slice(0, 8).map((item) => (
                          <li key={item.id}>
                            <Link
                              href={item.href}
                              className="text-xs text-gray-600 hover:text-primary block py-0.5"
                            >
                              {item.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        )}
    </div>
  );
};

interface HomeSwiperProps {
  categories: Category[];
}

const HomeSwiper = ({ categories }: HomeSwiperProps) => {
  return (
    <div className="flex w-full h-[480px] bg-gray-100">
      <div className="w-3/12 relative border border-gray-200 bg-white">
        <HomeMegaMenu categories={categories} />
      </div>
      <div className="w-9/12 bg-blue-300 m-3 rounded-xl overflow-hidden">
        <Swiper />
      </div>
    </div>
  );
};

export default HomeSwiper;
