import { Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const Footer = () => {
  return (
    <footer className="bg-green-700 px-8 py-4 text-white border-t-2 border-yellow-300">
      <div className="grid md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-12 mb-6">
        <div>
          <div className="flex items-center gap-4 mb-1">
            <Image width="60" height="60" src="/images/logos2.png" alt="logo" />
            <span className="font-bold md:text-md lg:text-lg">
              St. Marcina Hospital
            </span>
          </div>
          <p className="mb-3">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Vel fuga
            corporis voluptatum architecto illo voluptatem in placeat ducimus.
          </p>

          <div className="mb-3">
            <Link
              href="mailto:info@stmarcinahosital.com"
              className="flex flex-nowrap items-center gap-2">
              <Mail className="text-yellow-200 aria-hidden" />
              info@stmarcinahosital.com
            </Link>
          </div>

          <div>
            <Link
              href="/contact#map"
              className="flex flex-nowrap gap-2">
              <MapPin className="text-yellow-200 aria-hidden" />
              11, Temidire Street,MKO Abiola Way, Ibadan
            </Link>
          </div>
        </div>

        <div>
          <h3 className="font-bold md:text-md lg:text-lg mb-4 lg:mt-4">Quick Links</h3>
          <ul role="list">
            <li className="mb-2" role="listitem">
              <Link className="hover:text-yellow-300" href="/">Home</Link>
            </li>
            <li className="mb-2" role="listitem">
              <Link className="hover:text-yellow-300" href="/aboutus">About Us</Link>
            </li>
            <li className="mb-2" role="listitem">
              <Link className="hover:text-yellow-300" href="#">Services</Link>
            </li>
            <li className="mb-2" role="listitem">
              <Link className="hover:text-yellow-300" href="#">Maternity</Link>
            </li>
            <li className="mb-2" role="listitem">
              <Link className="hover:text-yellow-300" href="/contact">Contact Us</Link>
            </li>
            <li className="mb-2" role="listitem">
              <Link className="hover:text-yellow-300" href="#">FAQs</Link>
            </li>
            <li role="listitem">
              <Link className="hover:text-yellow-300" href="#">Emergency</Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold md:text-md lg:text-lg mb-4 lg:mt-4">Services</h3>
          <ul role="list">
            <li className="mb-2" role="listitem">
              <Link className="hover:text-yellow-300" href="/neurology">Neurology</Link>
            </li>
            <li className="mb-2" role="listitem">
              <Link className="hover:text-yellow-300" href="/body_surgery">Body Surgery</Link>
            </li>
            <li className="mb-2" role="listitem">
              <Link className="hover:text-yellow-300" href="/laboratory">Laboratory</Link>
            </li>
            <li className="mb-2" role="listitem">
              <Link className="hover:text-yellow-300" href="/gynaecology">Gynaecology</Link>
            </li>
            <li className="mb-2" role="listitem">
              <Link className="hover:text-yellow-300" href="/dental_care">Dental Care</Link>
            </li>
            <li className="mb-2" role="listitem">
              <Link className="hover:text-yellow-300" href="/cardiology">Cardiology</Link>
            </li>
            <li role="listitem">
              <Link className="hover:text-yellow-300" href="/vaccination">Vaccination</Link>
            </li>
          </ul>
        </div>
        
        <div className="md:mt-4">
          <h3 className="font-bold md:text-md lg:text-lg mb-4">
            Book an Appointment
          </h3>
          <p className="mb-4">The doctorate staff members are well trained professionals</p>
          <Link
            href="tel:+2348167437365"
            className="flex flex-nowrap items-center gap-2">
            <Phone size={18} className="text-yellow-200 aria-hidden" /> +234-8167-437-365
          </Link>
        </div>

      </div>
      <div className="border-t border-yellow-300 pt-8 mt-12 text-sm text-black">
        <p className="text-center">
          <Link className="pr-3 hover:text-yellow-300" href="#">Terms & Conditions </Link>
          <Link className="border-l border-yellow-300 pl-3 hover:text-yellow-300" href="#"> Privacy Policy</Link>
        </p>
        <p className="text-center py-3">All Rights Reserved &copy; St. Marcina Hospital ltd. 2025 </p>
      </div>
    </footer>
  );
};

export default Footer;
