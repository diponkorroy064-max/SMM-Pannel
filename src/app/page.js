import Advantages from "@/components/Advantages";
import CtaBanner from "@/components/CtaBanner";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import PaymentMethods from "@/components/PaymentMethods";
import Services from "@/components/Services";
import SocialGrowthBD from "@/components/SocialGrowthBD";
import Stats from "@/components/Stats";
import WorkingProcess from "@/components/WorkingProcess";


export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Stats />
        <Services />
        <WorkingProcess />
        <PaymentMethods />
        <SocialGrowthBD />
        <Advantages />
        <FAQ />
        <CtaBanner />
        <Footer  />
      </main>
    </>
  );
}

