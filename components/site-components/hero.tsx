import React from "react";

import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <div className=" w-[900] ml-auto mr-auto text-center flex flex-col gap-y-4 mb-10 ">
      <h1 className="heading-gradient text-6xl font-semibold">
        {" "}
        Web Design & Development Service On your Command
      </h1>

      <p className="text-xl max-w-200 ml-auto mr-auto">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. 
      </p>

      <div className="flex flex-row gap-x-4 ml-auto mr-auto">
        <button className="Btn">Call</button>
        <button className="Btn">Call</button>
      </div>
    </div>
  );
}

export { Hero };
