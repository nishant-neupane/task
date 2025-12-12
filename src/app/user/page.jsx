import { ArrowRight } from "lucide-react";
import Link from "next/link";
import React from "react";

const page = () => {
  return (
    <div className="container">
      <div className="space-y-8">
        <div className="space-y-4">
          <h1 className="text-5xl md:text-6xl font-bold text-balance text-foreground">
            Premium Shopping Experience
          </h1>
          <p className="text-xl text-muted-foreground">
            Discover curated products from top brands. Fast shipping, secure
            payments, and exceptional customer service.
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
    </div>
  );
};

export default page;
