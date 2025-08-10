import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function HeroSection() {
  return (
      <section className="relative w-full h-screen overflow-hidden">
           <img
             src="https://images.pexels.com/photos/23878720/pexels-photo-23878720.jpeg"
             alt="Hero Background"
             className="absolute inset-0 w-full h-full object-cover z-0"
           />
           <div className="absolute inset-0 bg-black/30 z-10 flex flex-col items-center justify-center text-center px-4">
             <h1 className="text-6xl md:text-7xl lg:text-8xl font-serif font-bold tracking-tight text-white drop-shadow-lg">
               Elevate Your Wardrobe
             </h1>
             <p className="text-xl md:text-2xl font-sans font-light text-white mt-4 max-w-2xl">
               Premium styles, timeless design. Discover pieces crafted for enduring elegance.
             </p>
             
             <Button
               asChild
               variant="outline"
               className="mt-8 px-8 py-6 text-lg border-white text-white hover:bg-white hover:text-neutral-800 transition-colors duration-300 rounded-none uppercase tracking-wider bg-transparent"
             >
               <Link href="/products">Shop Now</Link>
             </Button>
             
           </div>
         </section>
  );
}
