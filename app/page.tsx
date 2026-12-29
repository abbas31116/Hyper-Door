"use client";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "@/components/ui/navigation-menu";
import Image from "next/image";
import Link from "next/link";
import { CLOUCK, SEARCH } from "./config/local";

export default function Home() {
  return (
    <div className="w-full h-16 p-5 max-w-[1680px] mx-auto">
      <div>
        <div className="w-25 h-25 rounded-4xl bg-blue-600"></div>
        <InputGroup>
          <InputGroupInput placeholder="جست و جو کردن..." />
          <InputGroupAddon>
          <Image src={SEARCH} alt={""} width={25} height={25}/>
          </InputGroupAddon>
        </InputGroup>
        <div>
        <Image src={CLOUCK} alt={""} width={25} height={25}/>
          
        </div>
      </div>
      <div className="hidden md:flex items-center">
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Item One</NavigationMenuTrigger>
              <NavigationMenuContent>
                <NavigationMenuLink>Link</NavigationMenuLink>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>    </div>
    </div>
  );
}
