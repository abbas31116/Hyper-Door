"use client"
import Image from "next/image"
import { CLOUCK, PHONE, SEARCH } from "@/app/config/local"
import { InputGroup, InputGroupAddon, InputGroupInput } from "../ui/input-group"
import { CustomText, SubTitle } from "../ui/title"
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "../ui/navigation-menu"
import RootBox from "../ui/box"

export default function CustomHeader() {
    return (
        <RootBox dir="rtl">
            <div className="flex  h-25 my-5 items-center content-center">
                <div className=" flex w-full items-center content-center">
                    <div className="w-25 h-25 bg-blue-700 rounded-3xl m-10"></div>
                    <InputGroup>
                        <InputGroupInput placeholder="جست و جو کردن..." />
                        <InputGroupAddon>
                        </InputGroupAddon>
                        <Image src={SEARCH} alt={""} width={25} height={25} />
                    </InputGroup>
                </div>
                <div className="m-3">
                    <Image className="float-right m-2" src={CLOUCK} alt={""} width={25} height={25} />
                    <CustomText className="m-2" title={"ساعت کاری 10 الی 21:30"} />
                </div>
            </div>
            <div className="m-10">
                <div className="border-2 rounded-[50px] p-10 flex relative">
                    <div>
                        <NavigationMenu dir="rtl" viewport={false}>
                            <NavigationMenuList>
                                <NavigationMenuItem>
                                    <NavigationMenuTrigger>دسته بندی محصولات</NavigationMenuTrigger>
                                    <NavigationMenuContent>
                                        <NavigationMenuLink>درب لابی</NavigationMenuLink>
                                        <NavigationMenuLink>درب ضد سرقت</NavigationMenuLink>
                                        <NavigationMenuLink>درب اتاقی</NavigationMenuLink>
                                        <NavigationMenuLink>انواع دستگیره ها</NavigationMenuLink>
                                    </NavigationMenuContent>
                                </NavigationMenuItem>
                            </NavigationMenuList>
                            <NavigationMenuLink>انواع دستگیره ها</NavigationMenuLink>
                            <NavigationMenuLink>انواع دستگیره ها</NavigationMenuLink>
                            <NavigationMenuLink>انواع دستگیره ها</NavigationMenuLink>
                            <NavigationMenuLink>انواع دستگیره ها</NavigationMenuLink>
                        </NavigationMenu>
                    </div>
                    <div className="flex absolute left-5">
                        <Image src={PHONE} alt={""} width={50} height={50} />
                        <div className="absolute left-20">
                            <SubTitle title={"تماس با ما"} />
                            <CustomText title={"09304762259"} />
                        </div>
                    </div>
                </div>
            </div>
        </RootBox>
    )
}