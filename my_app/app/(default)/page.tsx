"use client";

import Footer from "@/components/footer";
import AssesmentCard from "@/components/landing-page/assesmentCard";
import Cards from "@/components/landing-page/cards";
import HeroSection from "@/components/landing-page/heroSection";



export default function Home() {
  return (
    <div className=" h-full mt-17  flex flex-col items-center text-center gap-10">
      <HeroSection />
      <AssesmentCard />
      <Cards />
      <Footer />
    </div>
  );
}
