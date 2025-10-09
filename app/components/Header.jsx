import { ChevronDown, Menu } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

export const Header = () => {
  return (
    <header className="px-8 py-3 fixed z-50  shadow-green-700 shadow-md w-full bg-white flex items-center justify-between md:gap-12">
        <Link href="/index.html" className="flex items-center gap-2 text-xl font-semibold text-green-700">
          <Image width={70} height={70} src="/images/logo.png" alt="logo" />
          <div>St Marcina <span className="block font-normal text-sm">Hospital</span></div>
        </Link>
        <nav className="lg:flex hidden">
        <ul className="gap-6 text-green-700 text-base block lg:flex" role="list">
          <li className="active" role="listitem">
            <Link href="/">Home</Link>
          </li>
          <li  role="listitem">
            <Link href="/about">About Us</Link>
          </li>
          <li role="listitem" className="dropdown">
            <Link href="#" className="flex flex-nowrap items-center">Services <ChevronDown size={20} className="aria-hidden"/></Link>
            
            <ul role="list" className="hidden hover:block flex-col">
              <li role="listitem" className="">
                <Link href="/neurology">Neurology</Link>
              </li>
              <li role="listitem" className="">
                <Link href="/body_surgery">Body Surgery</Link>
              </li>
              <li role="listitem" className="">
                <Link href="/laboratory">Laboratory</Link>
              </li>
              <li role="listitem" className="">
                <Link href="/gynaecology">Gynaecology</Link>
              </li>
              <li role="listitem" className="">
                <Link href="/dental_care">Dental Care</Link>
              </li>
              <li role="listitem" className="">
                <Link href="/cardiology">Cardiology</Link>
              </li>
              <li role="listitem" className="">
                <Link href="/vaccination">Vaccination</Link>
              </li>
            </ul>
          </li>
          <li role="listitem" className="">
            <Link href="#" className="flex flex-nowrap items-center">Maternity <ChevronDown size={20} className="aria-hidden"/></Link>
            
            <ul role="list" className="hidden">
              <li role="listitem" className="maternity-services">
                <Link href="/antenatal_care">Antenatal care</Link>
              </li>
              <li role="listitem" className="maternity-services">
                <Link href="/postnatal_care">Postnatal Care</Link>
              </li>
              <li role="listitem" className="maternity-services">
                <Link href="/obstetrics">Obstetrics</Link>
              </li>
            </ul>
          </li>
          <li  role="listitem">
            <Link href="/contact">Contact Us</Link>
          </li>
        </ul>
        </nav>
        <div className="flex gap-10 items-center">
          <div className="md:block hidden">
            <ul className="flex gap-3" role="list">
              <li className="bg-green-700 py-3 px-4 rounded-xl text-green-50"><Link href="/login">Login</Link></li>
              <li className="bg-green-700 py-3 px-4 rounded-xl text-green-50"><Link href="#">Make Appointment</Link></li>
            </ul>
          </div>
          <div className="block lg:hidden"><Menu /></div>
        </div>
    </header>

  )
}

