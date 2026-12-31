"use client";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "@/components/ui/navigation-menu";
import Image from "next/image";
import Link from "next/link";
import { CLOUCK, PHONE, SEARCH } from "./config/local";
import { BoldTitle, CustomText, HTitle, SubTitle, Title } from "@/components/ui/title";
import RootBox from "@/components/ui/box";
import CustomTypeDoor from "@/components/ui/TypeOfDoor";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import CarouselItems from "@/components/ui/carousel-items";

export default function Home() {
  const Items = [1, 1, 1, 1, 1, 1, , 1, 1]
  return (
    <RootBox>
      <div className="grid grid-cols-4 gap-5">
        <CustomTypeDoor />
        <CustomTypeDoor />
        <CustomTypeDoor />
        <CustomTypeDoor />
      </div>
      <div className="grid grid-cols-3 my-20">
        <Button>کاتالوگ درب های اتاقی و سرویسی</Button>
        <Button>کاتالوگ درب های اتاقی و سرویسی</Button>
        <Button>کاتالوگ درب های اتاقی و سرویسی</Button>
      </div>
      <div className="bg-amber-300  w-full h-100 p-5 rounded-4xl ">
        <div className="flex flex-row justify-center items-center  bg-black text-white w-full h-88.75 gap-70 rounded-2xl">
          <div >
            <Title title={"درب های ضد سرقت لوکس"} />
            <SubTitle title={"ANA DARB"} />
            <ul className="list-disc">
              <li>مدل تک قاب لوکس</li>
              <li>مدل تک قاب لوکس</li>
              <li>مدل تک قاب لوکس</li>
              <li>مدل تک قاب لوکس</li>
            </ul>
          </div>
          <div className="w-50 h-80 bg-blue-700"></div>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-10 place-content-center place-items-center">
        <div className="w-50 p-5 m-5">
          <div className="w-40 h-40 bg-blue-700"></div>
          <div className="flex items-center justify-center">
            <SubTitle title={"ارسال سریع"} />
          </div>
        </div>
        <div className="w-50 p-5 m-5">
          <div className="w-40 h-40 bg-blue-700"></div>
          <div className="flex items-center justify-center">
            <SubTitle title={"ارسال سریع"} />
          </div>
        </div>
        <div className="w-50 p-5 m-5">
          <div className="w-40 h-40 bg-blue-700"></div>
          <div className="flex items-center justify-center">
            <SubTitle title={"ارسال سریع"} />
          </div>
        </div>
      </div>
      <div className="w-full place-content-center place-items-center">
        <CustomText className="text-4xl" title={"محصولات پربازدید"} />
      </div>
      <Carousel>
        <CarouselContent className="w-100 place-content-center place-items-center p-5">
          {Items.map((_, index) => (
            <CarouselItem key={`DoorCarosel-${index}`} className="bg-secondary p-5 mx-5 space-y-5 rounded-3xl w-100">
              <div className=" w-80 p-5 h-100 place-content-center place-items-center">
                <div className="bg-blue-500 w-60 h-80"></div>
                <div className="place-content-center place-items-center">
                  <CustomText title={"درب اتاقی و سرویس سلیمانی روکش بلوط"} />
                  <CustomText title={"★★★★★"} />
                  <CustomText title={"120,000,000"} />
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
      <div className="flex p-10">
        <Image className="m-2" src={CLOUCK} alt={""} width={50} height={50} />
        <CustomText className="text-3xl" title={"آخریــن محصــولات"} />
      </div>
      <div className="w-full bg-yellow-300 h-50 rounded-4xl p-5 space-y-10">
        <BoldTitle className=" text-4xl " title={"درخــواست مشـــاوره"} />
        <CustomText className="text-2xl " title={"جهت درخواست مشاوره شماره تماس خود را وارد کرده تا در کمترین زمان همکاران ما جهت  \n پاسخگوی به سوالات شما تماس حاصل نمایند"} />
      </div>
      <div className="flex my-20">
        <div className="w-60 h-80 place-content-center place-items-center bg-white border-2 rounded-xl rounded-tr-[150px] my-30">
          <div className="w-50 h-70 rounded-tr-[150px] bg-blue-700"></div>
        </div>

        <div className="mx-20 place-content-center">
          <Carousel className="w-300 " dir="rtl" opts={{ direction: "rtl" }}>

            <div className="flex items-center gap-5">
              <HTitle className="text-4xl shrink-0" title={"درب ضد سرقت"} />
              <div className="flex-1 h-1 bg-gray-400"></div>
              <div className="flex gap-2">
                <CarouselPrevious className="static translate-y-0 [&_svg]:rotate-180" />
                <CarouselNext className="static translate-y-0 [&_svg]:rotate-180" />
              </div>
            </div>

            <CarouselContent className="w-100 p-5">
              {Items.map((_, index) => (
                <CarouselItem key={`DoorCarosel-${index}`} className="bg-secondary p-5 mx-5 space-y-5 rounded-3xl w-100">
                  <div className="w-80 p-5 h-100 place-content-center place-items-center">
                    <div className="bg-blue-500 w-60 h-80"></div>
                    <div className="place-content-center place-items-center">
                      <CustomText title={"درب اتاقی و سرویس سلیمانی روکش بلوط"} />
                      <CustomText title={"★★★★★"} />
                      <CustomText title={"120,000,000"} />
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
      </div>
      <div className="flex my-20">

        <div className="mx-20 place-content-center">
          <Carousel className="w-300 " dir="rtl" opts={{ direction: "rtl" }}>

            <div className="flex items-center gap-5">
              <HTitle className="text-4xl shrink-0" title={"درب اتاقی"} />
              <div className="flex-1 h-1 bg-gray-400"></div>
              <div className="flex gap-2">
                <CarouselPrevious className="static translate-y-0 [&_svg]:rotate-180" />
                <CarouselNext className="static translate-y-0 [&_svg]:rotate-180" />
              </div>
            </div>

            <CarouselContent className="w-100 p-5">
              {Items.map((_, index) => (
                <CarouselItem key={`DoorCarosel-${index}`} className="bg-secondary p-5 mx-5 space-y-5 rounded-3xl w-100">
                  <div className="w-80 p-5 h-100 place-content-center place-items-center">
                    <div className="bg-blue-500 w-60 h-80"></div>
                    <div className="place-content-center place-items-center">
                      <CustomText title={"درب اتاقی و سرویس سلیمانی روکش بلوط"} />
                      <CustomText title={"★★★★★"} />
                      <CustomText title={"120,000,000"} />
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
        <div className="w-60 h-80 place-content-center place-items-center bg-white border-2 rounded-xl rounded-tl-[150px] my-30">
          <div className="w-50 h-70 rounded-tl-[150px] bg-blue-700"></div>
        </div>
      </div>
    </RootBox>
  );
}
