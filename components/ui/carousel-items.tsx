import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "./carousel";
import { CustomText } from "./title";

export default function CarouselItems() {
    return (

        <Carousel>
            <CarouselContent className="w-100 place-content-center place-items-center p-5">
                <CarouselItem className="bg-secondary p-5 mx-5 space-y-5 rounded-3xl w-100">
                    <div className=" w-80 p-5 h-100 place-content-center place-items-center">
                        <div className="bg-blue-500 w-60 h-80"></div>
                        <div className="place-content-center place-items-center">
                            <CustomText title={"درب اتاقی و سرویس سلیمانی روکش بلوط"} />
                            <CustomText title={"★★★★★"} />
                            <CustomText title={"120,000,000"} />
                        </div>
                    </div>
                </CarouselItem>
                <CarouselItem className="bg-secondary p-5 mx-5 space-y-5 rounded-3xl w-100">
                    <div className="w-80 p-5 h-100 place-content-center place-items-center">
                        <div className="bg-blue-500 w-60 h-80"></div>
                        <div className="place-content-center place-items-center">
                            <CustomText title={"درب اتاقی و سرویس سلیمانی روکش بلوط"} />
                            <CustomText title={"★★★★★"} />
                            <CustomText title={"120,000,000"} />
                        </div>
                    </div>
                </CarouselItem>
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
        </Carousel>
    )
}