"use client";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "@/components/ui/navigation-menu";
import Image from "next/image";
import Link from "next/link";
import { CLOUCK, PHONE, SEARCH } from "./config/local";
import { CustomText, SubTitle, Title } from "@/components/ui/title";
import RootBox from "@/components/ui/box";
import CustomTypeDoor from "@/components/ui/TypeOfDoor";
import { Button } from "@/components/ui/button";

export default function Home() {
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
            <Title className="text-white" title={"درب های ضد سرقت لوکس"} />
            <SubTitle className="text-white" title={"ANA DARB"} />
            <ul className="list-disc">
              <li className="text-white">مدل تک قاب لوکس</li>
              <li className="text-white">مدل تک قاب لوکس</li>
              <li className="text-white">مدل تک قاب لوکس</li>
              <li className="text-white">مدل تک قاب لوکس</li>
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
    </RootBox>
  );
}
