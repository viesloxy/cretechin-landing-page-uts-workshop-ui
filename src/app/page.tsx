import Beranda from "@/sections/Beranda";
import CallToAction from "@/sections/CallToAction";
import Fitur from "@/sections/Fitur";
import Footer from "@/sections/Footer";
import LogoTicker from "@/sections/LogoTicker";
import Navbar from "@/sections/Navbar";
import Testimoni from "@/sections/Testimoni";
import TentangLearningCenter from "@/sections/TentangLearningCenter";
import TentangMarketplace from "@/sections/TentangMarketplace";

export default function Home() {
  return (
    <>
      <Navbar />
      <Beranda />
      <CallToAction />
      <LogoTicker />
      <TentangLearningCenter />
      <TentangMarketplace />
      <Testimoni />
      <Fitur />
      <Footer />
    </>
  );
}
