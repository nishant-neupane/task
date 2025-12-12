import { ArrowRight, Shield, Truck, Zap } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const Page = () => {
  return (
    <div className="container">
      <div>
        <div className=" overflow-hidden">
          <div className=" px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <div className="space-y-4">
                  <h1 className="text-5xl md:text-6xl font-bold text-balance text-foreground">
                    Premium Shopping Experience
                  </h1>
                  <p className="text-xl text-muted-foreground">
                    Discover curated products from top brands. Fast shipping,
                    secure payments, and exceptional customer service.
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <Link href="/product">
                    <button className="gap-2 flex items-center cursor-pointer">
                      Shop Now <ArrowRight size={20} />
                    </button>
                  </Link>
                  <button className="border border-black rounded-lg p-2 hover:scale-[1.03] duration-300 transition-all ease-in-out cursor-pointer">
                    Learn More
                  </button>
                </div>
              </div>
              <div className="hidden md:block">
                <Image
                  src="/hero.png"
                  alt="Hero"
                  height={200}
                  width={200}
                  className="w-full rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
