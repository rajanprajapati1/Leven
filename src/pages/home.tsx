"use client";

import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import HeroSection from "@/components/hero-section";
import CategoryHighlights from "@/components/category-highlights";
import ProductCard from "@/components/product-card";
import Testimonials from "@/components/testimonials";
import Newsletter from "@/components/newsletter";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Product } from "@/shared/schema";
import { ProductList } from "@/data/Productlist";

const pd: Product[] = (ProductList ?? [])?.slice(4, 12);

export default function Home() {
  const { data: bestsellerProducts = [], isLoading: isLoadingBestsellers } =
    useQuery<Product[]>({
      queryKey: ["/api/products/bestsellers"],
      initialData: pd,
    });

  return (
    <div>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <HeroSection />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <CategoryHighlights />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <PremiumSplitSection />
          </motion.div>

          {/* Bestselling Products */}
          <motion.section
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="relative py-16 bg-cream"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-charcoal mb-4">
                  Bestselling Products
                </h2>
                <p className="text-warm-gray text-lg">
                  Loved by customers nationwide
                </p>
              </div>

              {isLoadingBestsellers ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <div
                      key={i}
                      className="bg-white rounded-lg shadow-sm animate-pulse"
                    >
                      <div className="w-full h-64 bg-gray-200 rounded-t-lg"></div>
                      <div className="p-4 space-y-3">
                        <div className="h-4 bg-gray-200 rounded"></div>
                        <div className="h-3 bg-gray-200 rounded w-3/4"></div>
                        <div className="h-6 bg-gray-200 rounded w-1/2"></div>
                        <div className="h-10 bg-gray-200 rounded"></div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {bestsellerProducts?.map((product) => (
                    <ProductCard key={product?.slug} product={product} />
                  ))}
                </div>
              )}

              <div className="text-center mt-12">
                <Link href="/products">
                  <Button
                    size="lg"
                    className="bg-charcoal text-white hover:bg-charcoal/90 px-8 py-3"
                  >
                    View All Products
                  </Button>
                </Link>
              </div>
            </div>
          </motion.section>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Testimonials />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <Newsletter />
          </motion.div>
    </div>
  );
}

function PremiumSplitSection() {
  return (
    <section className="h-screen relative w-full grid grid-cols-1 md:grid-cols-2">
      {/* Left Image */}
      <div className="relative h-full w-full group">
        <img
          src="https://images.pexels.com/photos/10040313/pexels-photo-10040313.jpeg"
          alt="Premium Jacket"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center p-6">
          <h2 className="text-white text-3xl md:text-5xl font-light tracking-wide">
            Winter Luxe Jacket
          </h2>
          <p className="text-white/80 mt-3 max-w-md text-sm md:text-base leading-relaxed">
            Crafted from premium wool blend with a modern silhouette, perfect
            for the season’s refined look.
          </p>
          <span className="text-white text-lg md:text-xl font-medium mt-4">
            ₹8,999
          </span>
          <Link href="/products">
            <button className="mt-6 bg-white text-black px-6 py-3 text-sm md:text-base font-medium tracking-wider hover:bg-gray-200 transition">
              SHOP NOW
            </button>
          </Link>
        </div>
      </div>

      {/* Right Image */}
      <div className="relative h-full w-full group">
        <img
          src="https://images.pexels.com/photos/7859780/pexels-photo-7859780.jpeg"
          alt="Premium Suit"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center p-6">
          <h2 className="text-white text-3xl md:text-5xl font-light tracking-wide">
            Evening Elegance Suit
          </h2>
          <p className="text-white/80 mt-3 max-w-md text-sm md:text-base leading-relaxed">
            Minimal design with a luxurious drape, designed for sophisticated
            evenings and grand occasions.
          </p>
          <span className="text-white text-lg md:text-xl font-medium mt-4">
            ₹12,499
          </span>
          <Link href="/products">
            <button className="mt-6 bg-white text-black px-6 py-3 text-sm md:text-base font-medium tracking-wider hover:bg-gray-200 transition">
              SHOP NOW
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}
