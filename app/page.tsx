import Image from "next/image";
import { Navbar1 } from "@/components/navbar1";
import { Hero } from "@/components/site-components/hero";
import About from "@/components/site-components/About-Section/about";
import { Carousel } from "@/components/site-components/Hero-Carousel/hero-carousel";
import SemiCircle from "@/components/site-components/Semi-Circle/Semicircle";
import Tabs from "@/components/site-components/Tabs/tabs";

export default function Home() {
  return (
    <div className="flex flex-col gap-y-40 ">
      {/*Nav Bar  & Hero Section*/}
      <div>
        <div className="hero-bg min-h-40 max-w-[100vw]">
          <Navbar1 />
        </div>

        <Hero />
        <Carousel />
      </div>

      {/*About Our Clients Section */}
      <div>
        <About />
      </div>

      {/*Semi Circle Section */}
      <div>
        <SemiCircle />
      </div>

      {/*Semi Circle Section */}
      <div>
        <Tabs />
      </div>
    </div>
  );
}
