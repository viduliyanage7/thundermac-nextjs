"use client";
import Image from "next/image";
import { useState } from "react";
import ReactMarkdown from "react-markdown";

type CategoryType = "Mac" | "iPhone" | "iPad" | "Apple Watch repair" | "AirPods Repairs" | "Software and OS Support";

interface OpenSectionState {
    category: CategoryType | null;
    index: number | null;
}


export default function HomePage() {
    const [openSection, setOpenSection] = useState<OpenSectionState>({
        category: null,
        index: null,
    });
    const toggleSection = (category: CategoryType, index: number) => {
        setOpenSection(prev =>
            prev.category === category && prev.index === index
                ? { category: null, index: null }
                : { category, index }
        );
    };

    const macRepairs = [
        { title: "Logic Board & Chip-Level Repair", content: "Fix motherboard issues, power failures, and chip-level defects." },
        {
            title: "MacBook Screen & Display Repairs",
            content: `
- **No Video Issues** – Fix black screen or no display problems.
- **Backlight Repairs** – Solve dim screens, flickering, or dead backlights.
- **Display Lines & Ghosting Issues** – Fix horizontal/vertical lines, dead pixels.
- **Genuine Apple Display Replacement** – High-quality original Apple screens for flawless display performance.
  `
        },

        { title: "Battery & Charging Issues", content: "Battery replacements and charging port repairs for all Mac models." },
        { title: "Keyboard & Trackpad Repairs", content: "Fix unresponsive keyboards and trackpads." },
        { title: "SSD & RAM Upgrades", content: "Upgrade your MacBook's SSD and RAM for better performance." },
    ];

    const iphoneRepairs = [
        { title: "No Power Repair", content: "We specialize in fixing No Power issues and restoring functionality to your device." },
        { title: "Battery & Charging Issues", content: "Battery replacements and charging port fixes for all iPhone models." },
        { title: "iPhone Screen & Display Repairs", content: "We repair and replace cracked or faulty iPhone screens." },
        { title: "Face ID Repairs", content: "Fix Face ID recognition issues and sensor problems." },
        { title: "Water & Physical Damage Repairs", content: "Comprehensive repairs for liquid damage and external casing issues." },
    ];
    const ipadRepairs = [
        { title: "Logic Board & Chip-Level Repair", content: "Fix motherboard issues, power failures, and chip-level defects." },
        { title: "MacBook Screen & Display Repairs", content: "We replace damaged or faulty MacBook screens and displays." },
        { title: "Battery & Charging Issues", content: "Battery replacements and charging port repairs for all Mac models." },
        { title: "Keyboard & Trackpad Repairs", content: "Fix unresponsive keyboards and trackpads." },
        { title: "SSD & RAM Upgrades", content: "Upgrade your MacBook's SSD and RAM for better performance." },
    ];

    const watchRepairs = [
        { title: "No Power Repair", content: "We restore functionality to iPads that won’t power on." },
        { title: "Battery & Charging Issues", content: "Battery replacements and charging repairs for iPads." },
        { title: "Screen & Display Repairs", content: "Repair broken or unresponsive iPad displays." },
        { title: "Digital Crown & Button Repairs", content: "Fix touchscreen issues and Apple Pencil connectivity." },
        { title: "Water Damage Repairs", content: "Advanced logic board and chip-level fixes for iPads." },
        { title: "Speaker & Microphone Issues", content: "Advanced logic board and chip-level fixes for iPads." },
        { title: "Software & Performance Issues", content: "Advanced logic board and chip-level fixes for iPads." },
    ];

    const airpodsRepairs = [
        { title: "Battery & Charging Issues", content: "We specialize in fixing No Power issues and restoring functionality to your device." },
    ];

    const software = [
        { title: "Software Installations & Updates", content: "We restore functionality to iPads that won’t power on." },
        { title: "Data Backup & Recovery", content: "Battery replacements and charging repairs for iPads." },
        { title: "Backup & Restoration", content: "Repair broken or unresponsive iPad displays." },
        { title: "Software Troubleshooting", content: "Fix touchscreen issues and Apple Pencil connectivity." },
    ];


    const renderAccordion = (data: { title: string; content: string }[], category: CategoryType, imageSrc: string) => (
        <div className="w-full bg-white p-4 shadow-md rounded-lg">
            <Image
                src={imageSrc}
                alt={`${category} Repair Image`}
                width={760}
                height={430}
                className="w-full h-58 object-cover rounded-xl"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />

            <h2 className="pl-2 text-[25px] font-bold mb-4 mt-5">{category} Repairs</h2>
            {data.map((item, index) => (
                <div key={index} className="mb-2">
                    <button
                        onClick={() => toggleSection(category, index)}
                        className="w-full flex justify-between items-center py-2 px-3 bg-gray-100 rounded hover:bg-gray-200"
                    >
                        <span>{item.title}</span>
                        <span>{openSection.category === category && openSection.index === index ? "-" : "+"}</span>
                    </button>
                    {openSection.category === category && openSection.index === index && (
                        <div className="p-3 text-gray-600 bg-gray-50 rounded-b">
                            <ReactMarkdown>{item.content}</ReactMarkdown>
                        </div>
                    )}
                </div>
            ))}
        </div>
    );


    return (
        <div>
            <Image
                src="https://Thundermac-Images.b-cdn.net/services-hero.webp"
                alt="Services Hero"
                width={760}
                height={430}
                className="object-contain max-h-full w-full"
            />

            <div className="flex justify-center py-10 bg-gray-50">
                <div className="max-w-4xl px-6">
                    <h1 className="text-3xl font-bold mb-6 text-center">
                        Expert Apple Repair & Service in Sri Lanka
                    </h1>

                    <p className="mb-4">
                        Looking for <strong>reliable Apple repair in Sri Lanka</strong>? At Thundermac, we have been Sri Lanka’s
                        <strong> trusted Apple repair specialist for over 10 years</strong>, providing
                        <strong> advanced, board-level and chip-level repairs</strong> for MacBooks, iPhones, iPads, Apple Watches, and more.
                    </p>

                    <p className="mb-4">
                        We specialize in highly skilled repairs for complex Apple device issues, going beyond
                        standard repairs like battery replacements or screen repairs. Whether it’s a MacBook
                        motherboard repair, iPhone chip-level fix, or advanced troubleshooting, we’ve got you covered!
                    </p>

                    <p>
                        Our <strong>professionals</strong> use <strong>genuine Apple parts</strong>, offering the best solutions for all your Apple devices.
                        With <strong>10+ years</strong> of expertise, you can trust us with even the most
                        <strong> challenging Apple device issues</strong>.
                    </p>
                </div>
            </div>

            <div className="max-w-[1300px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 py-10 bg-gray-50 px-4 justify-items-center">

                {renderAccordion(macRepairs, "Mac", "https://Thundermac-Images.b-cdn.net/mac-repair-600x400.webp")}
                {renderAccordion(iphoneRepairs, "iPhone", "https://Thundermac-Images.b-cdn.net/iphone-repair-1-600x400.webp")}
                {renderAccordion(ipadRepairs, "iPad", "https://Thundermac-Images.b-cdn.net/ipad-repair-600x400.webp")}
                {renderAccordion(watchRepairs, "Apple Watch repair", "https://Thundermac-Images.b-cdn.net/frame_94-600x400.webp")}
                {renderAccordion(airpodsRepairs, "AirPods Repairs", "https://Thundermac-Images.b-cdn.net/frame_942-600x400.webp")}
                {renderAccordion(software, "Software and OS Support", "https://Thundermac-Images.b-cdn.net/frame_943-600x400.webp")}
            </div>
        </div>
    );
}
