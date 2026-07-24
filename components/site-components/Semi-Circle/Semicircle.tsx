import React from "react";
import { Button } from "@/components/ui/button";

export default function Semicircle() {
  return (
    <section className="max-w-7xl mx-auto px-4 text-center flex flex-col gap-y-6 mb-16">
      {/* Heading */}
      <h2 className="heading-gradient text-5xl md:text-6xl font-semibold">
        Our Clients
      </h2>

      {/* Description */}
      <p className="text-lg md:text-xl max-w-3xl mx-auto">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua.
      </p>

      <div className="flex justify-center ">
        <button className="Btn">Call</button>
      </div>

      <div className="flex justify-center ">
        <img src="../assets/semi-circle-bg.png"></img>
      </div>
    </section>
  );
}
