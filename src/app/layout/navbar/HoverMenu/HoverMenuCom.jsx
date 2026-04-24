import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ProductCard from "@/features/products/ProductCard";
import HoverSlider from "./HoverSlider";

const HoverMenuCom = ({ item }) => {
  const pathname = usePathname();
  
  const isActive = (path) => {
    return pathname === path || (path !== "/" && pathname.startsWith(path))
  }  
  
  return (
    <>
      {item.hoverMenuList && (
        <div className="grid grid-cols-8 grid-rows-7 border-1 border-borderCuz bg-fieldCuz shadow-lg">
          <div className="col-span-2 row-span-5 border-r border-borderCuz">
            <ul>
              {item.hoverMenuList.map((i) => (
                <li key={i.id} className="group/inner_01 relative w-full p-4 hover:bg-gray-100">
                  <Link href={i.path}
                    className={`font-semibold text-[13px] lgx:text-sm text-black ${isActive(i.path) ? "text-secondary" : ""} cursor-pointer block`}
                  >
                    {i.name}
                  </Link>

                  {/* Inner Hover Menu Part Start - 01 */}
                  {i.innerHoverMenuList_01 && (
                    <div className="absolute top-0 left-full w-189 lgx:w-240 h-101.5 bg-fieldCuz opacity-0 invisible group-hover/inner_01:opacity-100 group-hover/inner_01:visible transition-all duration-200 z-30">
                      <div className="grid grid-cols-8 grid-rows-4 w-full h-full">
                        <div className="col-span-3 lgx:col-span-2 row-span-4 bg-fieldCuz border-x border-borderCuz">
                          <ul>
                            {i.innerHoverMenuList_01.map((inner_01) => (
                              <li key={inner_01.id} className="group/inner_02 relative w-full p-4 hover:bg-gray-100">
                                <Link
                                  href={inner_01.path}
                                  className={`font-semibold text-[13px] lgx:text-sm text-black ${isActive(inner_01.path) ? "text-secondary" : ""} cursor-pointer block`}
                                >
                                  {inner_01.name}
                                </Link>

                                {/* Inner Hover Menu Part Start - 02 */}
                                {inner_01.innerHoverMenuList_02 && (
                                  <div className="absolute top-0 left-full w-120.25 lgx:w-180.25 h-101.5 bg-fieldCuz opacity-0 invisible group-hover/inner_02:opacity-100 group-hover/inner_02:visible transition-all duration-200 z-30">
                                    <div className="grid grid-cols-6 grid-rows-2 w-full h-full">
                                      <div className="col-span-3 lgx:col-span-2 row-span-2 bg-fieldCuz border-l border-x border-borderCuz">
                                        <ul>
                                          {inner_01.innerHoverMenuList_02.map(
                                            (inner_02) => (
                                              <li key={inner_02.id} className="p-4 hover:bg-gray-100">
                                                <Link
                                                  href={inner_02.path}
                                                  className={`font-semibold text-[13px] lgx:text-sm text-black ${isActive(inner_02.path) ? "text-secondary" : ""} cursor-pointer block`}
                                                >
                                                  {inner_02.name}
                                                </Link>
                                              </li>
                                            ),
                                          )}
                                        </ul>
                                      </div>
                                      <div className="col-span-3 lgx:col-span-4 row-span-2">
                                        <ProductCard startLimit={2} endLimit={4} showCount={1} flexGap="gap-3.25" MarginY="my-1.5" widthCuz="w-56" paddingCuz="p-4" imageWidth={138} imageHeight={120} paddingY="py-4" textCuz="text-lg" leadingCuz="leading-7" sortHidden="hidden" pagingHidden="hidden"/>
                                      </div>
                                    </div>
                                  </div>
                                )}
                                {/* Inner Hover Menu Part End - 02 */}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="col-span-5 lgx:col-span-6 row-span-4">
                          <ProductCard startLimit={1} endLimit={4} showCount={2} flexGap="gap-3.25" MarginY="my-1.5" widthCuz="w-56" paddingCuz="p-4" imageWidth={138} imageHeight={120} paddingY="py-4" textCuz="text-lg" leadingCuz="leading-7" sortHidden="hidden" pagingHidden="hidden"/>
                        </div>
                      </div>
                    </div>
                  )}
                  {/* Inner Hover Menu Part End - 01 */}
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-6 row-span-5">
            <ProductCard startLimit={0} endLimit={4} showCount={3} flexGap="gap-3.25" MarginY="my-1.5" widthCuz="w-56" paddingCuz="p-4" imageWidth={138} imageHeight={120} paddingY="py-4" textCuz="text-lg" leadingCuz="leading-7" sortHidden="hidden" pagingHidden="hidden"/>
          </div>

          {/* Hover BrandLogo slider part */}
          <div className="col-span-8 row-span-2 p-4 border-t border-borderCuz">
            <HoverSlider />
          </div>
        </div>
      )}
    </>
  );
};

export default HoverMenuCom;