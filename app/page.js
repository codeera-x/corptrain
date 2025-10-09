"use client"
import Image from "next/image";  
import React from 'react'
import { Header } from './components/Header'
import Link from "next/link";
import { Hospital, icons } from "lucide-react";
import { whyUs } from "./utilities/constant";
import WhyUs from "./components/WhyUs";

const Home = () => {
  return (
   <main>
    <section className="relative overlay w-full" style={{
      backgroundImage: "url('/images/hero5.jpg')", 
      backgroundRepeat: "no-repeat",
      backgroundSize: "cover",
      height: "100vh"
     }}>

      <div className="top-40 relative z-30 flex flex-col gap-3 w-full lg:w-1/2 pt-10 px-8">
          <h1 className="text-white text-4xl font-bold mb-3">Compassionate Healthcare with a Higher Calling</h1>
          <p className="text-white pb-4 text-xl">
            Delivering quality, <span className="text-green-700">patient-centered</span> care guided by excellence and
            empathy.
          </p>

        <div><Link href="#" className="bg-white border-2 border-green-200 font-semibold py-2.5 px-5 rounded-xl text-green-700 hover:text-white hover:bg-green-700" >Book an Appointment</Link></div>
      </div>
    </section>

    <section className="mx-auto max-w-6xl px-4 py-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {whyUs.map((item) => (
          <WhyUs
            key={item.index}
            icon={item.icon}
            heading={item.heading}
            paragraph={item.paragraph}/>
        ))}
      </section>
   </main>
  )
}

export default Home

