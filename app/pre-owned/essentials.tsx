import Link from "next/link";
import { ChevronRightIcon } from '@heroicons/react/24/outline';
import Image from "next/image";
export default function Essentials() {
    return (
        <div className="p-6 md:p-20">
            <div className="flex flex-col md:flex-row justify-between mt-20">
                <p className="text-[30px] md:text-[37px] font-bold mb-4 md:mb-0">iPad essentials.</p>
                <Link href="/iPad/accessories">
                    <div className="flex items-center">
                        <p className="text-[#0066CC] text-[18px]">iPad accessories</p>
                        <ChevronRightIcon className="w-5 h-5 ml-3 text-[#0066CC]" />
                    </div>
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-10">
                <div className="bg-white p-10 text-center items-center rounded-3xl">
                    <p className="text-[31px] font-bold mb-3">Apple Pencil</p>
                    <p className="text-[17px]">Dream it up. Jot it down.</p>
                    <div className="flex justify-center mb-10">
                        <p className="text-[#0066CC] text-[18px] mt-5 text-center">Learn more</p>
                        <ChevronRightIcon className="w-5 h-5 ml-3 mt-6 text-[#0066CC]" />
                    </div>


                    <Image
                        src="/iPad/pencil-banner.jpg"
                        alt="iPad Essentials"
                        width={760}
                        height={430}
                        className="object-contain max-h-full"
                    />
                </div>
                <div className="bg-white p-10 text-center items-center rounded-3xl">
                    <Image
                        src="/iPad/keyboard-banner.jpg"
                        alt="iPad Essentials"
                        width={760}
                        height={430}
                        className="object-contain max-h-full"
                    />
                    <p className="text-[31px] font-bold mb-3">Keyboards for iPad</p>
                    <p className="text-[17px]">Type it out. Take it with you.</p>


                    <div className="flex justify-center mb-10">
                        <p className="text-[#0066CC] text-[18px] mt-5 text-center">Learn more</p>
                        <ChevronRightIcon className="w-5 h-5 ml-3 mt-6 text-[#0066CC]" />
                    </div>
                </div>
            </div>
        </div>
    )
}