// app/iphone/page.tsx
export const revalidate = 60;

import IPhoneEssentials from './essentials';
import IPhonePage from './main';
import InteractiveVideo from './videoComponent';
import Breadcrumbs, { crumbsForPath } from '@/components/seo/Breadcrumbs';
import { storefrontMetadata } from '@/lib/seo';

export const metadata = storefrontMetadata("/iphone-price-in-sri-lanka");

export default function MacPage() {
    return (
        <div className="md:p-0 max-w-[2000px] mx-auto mt-[220px] lg:mt-[0px]">
            <div className="w-full mx-auto px-6 md:px-10 flex flex-col  md:flex-row justify-between items-left gap-1 mb-0 pb-7 lg:pt-20">
                <h1 className="text-[30px] lg:text-[57px]  font-bold text-left">iPhone Price in Sri Lanka</h1>
                <Breadcrumbs crumbs={crumbsForPath("/iphone-price-in-sri-lanka")} />
                <p className="text-[15px] leading-[19px] lg:text-[22px]  font-bold leading-7 text-left md:text-right md:mt-5">
                    Designed to be loved.
                </p>
            </div>


            {/* <div className='h-[100vh]'>
                <InteractiveVideo />
            </div> */}

            <IPhonePage />
            <IPhoneEssentials />
        </div>
    );
}
