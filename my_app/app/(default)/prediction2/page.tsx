import Footer from "@/components/footer";
import Hero from "@/components/prediction-1/hero";
import UserInfoCard from "@/components/prediction-2/userInfoCard";

import Result from "@/components/result";


export default function Prdiction() {

  return (
    <div className="h-full flex items-center flex-col  bg-gradient-to-b from-[#C6F7F5] via-white to-[#C6F7F5]">
      <Hero />
      <UserInfoCard />
      <Result type="kidney"/>
      <Footer/>
    </div>
  );
}


