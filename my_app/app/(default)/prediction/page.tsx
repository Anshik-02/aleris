import Footer from "@/components/footer";
import Hero from "@/components/prediction-1/hero";
import UserInfoCard from "@/components/prediction-1/userInfoCard";
import Result from "@/components/result";

export default function Prdiction() {

  return (
    <div className="h-full flex items-center flex-col  bg-gradient-to-b from-[#ffe6ec] via-white to-[#ffe6ec]">
      <Hero />
      <UserInfoCard />
      <Result type="heart"/>
      <Footer/>
    </div>
  );
}


