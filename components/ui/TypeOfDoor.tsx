import { SubTitle } from "./title";

export default function CustomTypeDoor() {
    return (
        <div className="group border-2 w-50 h-100 hover:border-blue-500 transition-colors duration-300 rounded-4xl">
            <div className="w-50 h-80 bg-blue-700 transition-transform duration-300 group-hover:scale-110 rounded-4xl"></div>
            <div className=" flex justify-center items-center w-50 h-20">
                <SubTitle className="flex justify-center items-center transition-transform duration-300 group-hover:scale-125" title={"درب لابی"} />
            </div>
        </div>)
}