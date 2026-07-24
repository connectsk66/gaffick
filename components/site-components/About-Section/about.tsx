import React from "react";
import { CarouselSpacing } from "@/components/site-components/Section-Carousel/carousel";
import EmblaCarousel from "../Embla/EmblaCarousel";

const OPTIONS = { axis: "y" };
const SLIDE_COUNT = 5;
const SLIDES = Array.from(Array(SLIDE_COUNT).keys());

export default function About() {
  return (
    <section className="max-w-7xl mx-auto px-4 text-center flex flex-col gap-y-6 mb-16">
      {/* Heading */}
      <h2 className="heading-gradient text-5xl md:text-6xl font-semibold">
        Our Clients
      </h2>

      {/* Description */}
      <p className="text-lg md:text-xl max-w-3xl mx-auto ">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua.
      </p>

      {/* First Block */}
      <div className="flex flex-col md:flex-row items-center  gap-10 mt-10">
        {/* Left Content */}
        <div className="max-w-xl text-left space-y-4">
          <h3 className="heading-gradient text-3xl md:text-4xl font-semibold">
            Web Design & Development Service On Your Command
          </h3>

          <p className="">
            We provide high-quality web design and development services tailored
            to your business needs. Build modern, scalable, and beautiful web
            experiences with us.
          </p>
        </div>

        {/* Right Content (Image) */}
        <div className="w-full ">
          <EmblaCarousel slides={SLIDES} options={OPTIONS} />
        </div>
      </div>

      {/* Second Block */}
      <div className="flex flex-col md:flex-row-reverse items-center  gap-10 mt-10">
        {/* Left Content */}
        <div className="max-w-xl text-left space-y-4">
          <h3 className="heading-gradient text-3xl md:text-4xl font-semibold">
            Web Design & Development Service On Your Command
          </h3>

          <p className="">
            We provide high-quality web design and development services tailored
            to your business needs. Build modern, scalable, and beautiful web
            experiences with us.
          </p>
        </div>

        {/* Right Content (Image) */}
        <div className="w-full ">
          <EmblaCarousel slides={SLIDES} options={OPTIONS} />
        </div>
      </div>

      {/* Third Block */}
      <div className="flex flex-col md:flex-row items-center  gap-10 mt-10">
        {/* Left Content */}
        <div className="max-w-xl text-left space-y-4">
          <h3 className="heading-gradient text-3xl md:text-4xl font-semibold">
            Web Design & Development Service On Your Command
          </h3>

          <p className="">
            We provide high-quality web design and development services tailored
            to your business needs. Build modern, scalable, and beautiful web
            experiences with us.
          </p>
        </div>

        {/* Right Content (Image) */}
        <div className="w-full ">
          <EmblaCarousel slides={SLIDES} options={OPTIONS} />
        </div>
      </div>

      {/* Fourth Block */}
      <div className="flex flex-col md:flex-row-reverse items-center  gap-10 mt-10">
        {/* Left Content */}
        <div className="max-w-xl text-left space-y-4">
          <h3 className="heading-gradient text-3xl md:text-4xl font-semibold">
            Web Design & Development Service On Your Command
          </h3>

          <p className="">
            We provide high-quality web design and development services tailored
            to your business needs. Build modern, scalable, and beautiful web
            experiences with us.
          </p>
        </div>

        {/* Right Content (Image) */}
        <div className="w-full ">
          <EmblaCarousel slides={SLIDES} options={OPTIONS} />
        </div>
      </div>

      {/* Fifth Block */}
      <div className="flex flex-col md:flex-row items-center  gap-10 mt-10">
        {/* Left Content */}
        <div className="max-w-xl text-left space-y-4">
          <h3 className="heading-gradient text-3xl md:text-4xl font-semibold">
            Web Design & Development Service On Your Command
          </h3>

          <p className="">
            We provide high-quality web design and development services tailored
            to your business needs. Build modern, scalable, and beautiful web
            experiences with us.
          </p>
        </div>

        {/* Right Content (Image) */}
        <div className="w-full ">
          <EmblaCarousel slides={SLIDES} options={OPTIONS} />
        </div>
      </div>

      {/* Sixth Block */}
      <div className="flex flex-col md:flex-row-reverse items-center  gap-10 mt-10">
        {/* Left Content */}
        <div className="max-w-xl text-left space-y-4">
          <h3 className="heading-gradient text-3xl md:text-4xl font-semibold">
            Web Design & Development Service On Your Command
          </h3>

          <p className="">
            We provide high-quality web design and development services tailored
            to your business needs. Build modern, scalable, and beautiful web
            experiences with us.
          </p>
        </div>

        {/* Right Content (Image) */}
        <div className="w-full ">
          <EmblaCarousel slides={SLIDES} options={OPTIONS} />
        </div>
      </div>

      {/* Seventh Block */}
      <div className="flex flex-col md:flex-row items-center  gap-10 mt-10">
        {/* Left Content */}
        <div className="max-w-xl text-left space-y-4">
          <h3 className="heading-gradient text-3xl md:text-4xl font-semibold">
            Web Design & Development Service On Your Command
          </h3>

          <p className="">
            We provide high-quality web design and development services tailored
            to your business needs. Build modern, scalable, and beautiful web
            experiences with us.
          </p>
        </div>

        {/* Right Content (Image) */}
        <div className="w-full ">
          <EmblaCarousel slides={SLIDES} options={OPTIONS} />
        </div>
      </div>
    </section>
  );
}
