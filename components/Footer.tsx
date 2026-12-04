"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { FaFacebookF, FaTiktok, FaInstagram } from "react-icons/fa";
import { FaHeadset, FaCreditCard, FaMoneyBillWave, FaTruck } from "react-icons/fa"

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">

      <section className="bg-blue-600 flex justify-center py-12 px-6 text-white">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 max-w-6xl w-full">

          <div className="flex flex-col items-center md:items-start text-center md:text-left p-4 rounded-lg hover:bg-blue-700 transition-colors">
            <FaHeadset className="text-4xl mb-3" />
            <h3 className="font-semibold text-xl mb-2">24/7 Service</h3>
            <p className="text-sm leading-relaxed max-w-[200px]">
              Tech Perfection, Expert Guidance, and Friendly Assistance.
            </p>
          </div>

          <div className="flex flex-col items-center md:items-start text-center md:text-left p-4 rounded-lg hover:bg-blue-700 transition-colors">
            <FaCreditCard className="text-4xl mb-3" />
            <h3 className="font-semibold text-xl mb-2">Secure Payments</h3>
            <p className="text-sm leading-relaxed max-w-[200px]">
              Seamless and secure digital transactions for peace of mind.
            </p>
          </div>

          <div className="flex flex-col items-center md:items-start text-center md:text-left p-4 rounded-lg hover:bg-blue-700 transition-colors">
            <FaMoneyBillWave className="text-4xl mb-3" />
            <h3 className="font-semibold text-xl mb-2">Installment Plans</h3>
            <p className="text-sm leading-relaxed max-w-[200px]">
              Convenient and affordable installment solutions tailored for you.
            </p>
          </div>

          <div className="flex flex-col items-center md:items-start text-center md:text-left p-4 rounded-lg hover:bg-blue-700 transition-colors">
            <FaTruck className="text-4xl mb-3" />
            <h3 className="font-semibold text-xl mb-2">Islandwide Delivery</h3>
            <p className="text-sm leading-relaxed max-w-[200px]">
              Fast and reliable delivery services covering the entire island.
            </p>
          </div>

        </div>
      </section>


      {/* Main Footer Section */}
      <section className="container mx-auto px-6 py-12 flex flex-col md:flex-row gap-12">
        {/* Company Info - 1.5x wider */}
        <div className="md:w-1/2 lg:w-[50%]">
          <Image
            src="https://Thundermac-Images.b-cdn.net/logo.webp"
            alt="ThunderMac Logo"
            width={140}
            height={45}
            className="object-contain h-9 w-auto"
          />
          <p className="text-gray-300 mt-6 leading-relaxed text-sm md:text-base max-w-lg">
            Your One-Stop Destination for Premium Apple Products and Expert
            Repair & Services in Sri Lanka. As the industry leader, we offer
            unbeatable prices, top-notch quality, and a commitment to customer
            satisfaction that&apos;s second to none. Explore our genuine Apple
            product range and rely on Thundermac for all your repair and
            service needs, elevating your tech experience to the next level.
          </p>
        </div>

        {/* Shop Links */}
        <nav className="flex-1">
          <h3 className="font-bold mb-4 text-lg">Shop</h3>
          <ul className="space-y-4 text-gray-300"> {/* Increased to 4 for more spacing */}
            <li>
              <Link href="/mac" className="hover:text-white transition">
                Mac
              </Link>
            </li>
            <li>
              <Link href="/iphone" className="hover:text-white transition">
                iPhone
              </Link>
            </li>
            <li>
              <Link href="/ipad" className="hover:text-white transition">
                iPad
              </Link>
            </li>
            <li>
              <Link href="/watch" className="hover:text-white transition">
                Watch
              </Link>
            </li>
            <li>
              <Link href="/accessories" className="hover:text-white transition">
                Accessories
              </Link>
            </li>
            <li>
              <Link href="/iphone-price-in-sri-lanka" className="hover:text-white transition">
                iPhone Price in Sri Lanka
              </Link>
            </li>
            <li>
              <Link href="/macbook-price-in-sri-lanka" className="hover:text-white transition">
                MacBook Price in Sri Lanka
              </Link>
            </li>
          </ul>

        </nav>

        {/* Contact Info */}
        <address className="flex-1 not-italic">
          <h3 className="font-bold mb-4 text-lg">Contact Us</h3>
          <p className="text-gray-300 mb-2">No 7C, Isipathana Mawatha, Colombo 05.</p>
          <p className="text-gray-300 mb-2">+94 777 710 555</p>
          <p className="text-gray-300 mb-4">support@thundermac.com</p>
          <div className="flex space-x-4">
            <Link href="https://www.facebook.com/expertmac/" target="_blank">
              <FaFacebookF className="text-xl cursor-pointer hover:text-blue-400 transition" />
            </Link>
            <Link href="https://www.tiktok.com/@thundermac_" target="_blank">
              <FaTiktok className="text-xl cursor-pointer hover:text-blue-400 transition" />
            </Link>
            <Link href="https://www.instagram.com/_thundermac_/?hl=en" target="_blank">
              <FaInstagram className="text-xl cursor-pointer hover:text-blue-400 transition" />
            </Link>
          </div>

        </address>
      </section>

      {/* Bottom Footer */}
      <div className="border-t border-gray-700 py-4 text-center text-gray-400 text-sm">
        © {new Date().getFullYear()} ThunderMac - All Rights Reserved
      </div>
    </footer>
  );
}
