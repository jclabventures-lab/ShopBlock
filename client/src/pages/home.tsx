import { useState, useEffect } from "react";
import { Navbar } from "../components/navbar";
import { ProductCard } from "../components/product-card";
import { products } from "../lib/products";
import { cn } from "@/lib/utils";

// Hero images for sliding
import hero1 from '@assets/IMG_0326_1767090519844.jpeg';
import hero2 from '@assets/1765688613761_1767092010262.jpeg';
import hero3 from '@assets/1765688888449_1767092010262.jpeg';
import hero4 from '@assets/IMG_0867_1767092010262.jpeg';

const heroSlides = [
  {
    image: hero1,
    title: "Art of Block Printing",
    subtitle: "Authentic Jaipur Craft",
    desc: "Discover our new collection of handcrafted sarees and bags."
  },
  {
    image: hero2,
    title: "Heritage Weaves",
    subtitle: "Timeless Elegance",
    desc: "Every thread tells a story of tradition and grace."
  },
  {
    image: hero3,
    title: "Artisan Selection",
    subtitle: "Handcrafted Luxury",
    desc: "Premium sarees curated from the heart of Rajasthan."
  },
  {
    image: hero4,
    title: "Modern Tradition",
    subtitle: "Indigo Collection",
    desc: "Classical patterns reimagined for the modern woman."
  }
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pb-20">
        {/* Sliding Hero Section */}
        <section className="relative w-full aspect-[16/9] md:aspect-[21/9] overflow-hidden bg-muted">
          {heroSlides.map((slide, index) => (
            <div
              key={index}
              className={cn(
                "absolute inset-0 transition-opacity duration-1000 ease-in-out",
                index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
              )}
            >
              <img 
                src={slide.image} 
                alt={slide.title} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/25 flex flex-col justify-center items-start text-left text-white p-8 md:p-20">
                <div className={cn(
                  "max-w-xl transition-all duration-1000",
                  index === currentSlide ? "translate-x-0 opacity-100" : "translate-x-10 opacity-0"
                )}>
                  <span className="text-sm tracking-[0.3em] uppercase mb-4 block font-medium">{slide.subtitle}</span>
                  <h1 className="text-4xl md:text-7xl font-serif font-bold mb-6 leading-tight drop-shadow-lg text-white">
                    {slide.title.split(' ').map((word, i) => (
                      <span key={i}>{word} {i === 1 && <br/>}</span>
                    ))}
                  </h1>
                  <p className="text-lg md:text-xl font-light mb-8 drop-shadow-sm opacity-90 max-w-md">{slide.desc}</p>
                  <button className="bg-primary hover:bg-primary/90 text-white px-10 py-4 font-bold text-sm tracking-widest transition-all uppercase shadow-xl hover:translate-y-[-2px]">
                    Explore Collection
                  </button>
                </div>
              </div>
            </div>
          ))}
          
          {/* Slide Indicators */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-3">
            {heroSlides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentSlide(i)}
                className={cn(
                  "h-1.5 transition-all duration-500 rounded-full",
                  i === currentSlide ? "w-8 bg-white" : "w-2 bg-white/40"
                )}
              />
            ))}
          </div>
        </section>

        {/* Brand Philosophy */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4 text-center">
            <div className="max-w-2xl mx-auto">
              <h2 className="text-3xl font-serif font-bold mb-6 text-foreground">Our Heritage</h2>
              <p className="text-muted-foreground leading-relaxed italic">"Every block print tells a story of centuries-old tradition, meticulously passed down through generations of artisans in Jaipur."</p>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="container mx-auto px-4 py-8">
          <div className="flex overflow-x-auto gap-3 pb-4 scrollbar-hide no-scrollbar">
            {["All Items", "Sarees", "Handbags", "Home Decor", "Bedding", "Accessories"].map((cat, i) => (
              <button 
                key={cat}
                className={`px-8 py-2.5 rounded-full border text-sm font-semibold whitespace-nowrap transition-all ${i === 0 ? 'bg-primary text-white border-primary shadow-md' : 'bg-white text-foreground/70 border-border hover:border-primary hover:text-primary'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* Product Grid */}
        <section className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-serif font-bold text-foreground">Artisan Creations</h2>
            <button className="text-primary font-bold text-sm tracking-widest hover:underline uppercase transition-all">View All</button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-6 gap-y-12">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </main>

      <footer className="bg-foreground text-background py-16 mt-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-12 text-center md:text-left">
            <div>
              <h3 className="font-serif text-2xl mb-6">The Jaipur Block</h3>
              <p className="text-background/60 text-sm leading-relaxed">Preserving the timeless beauty of traditional Indian block printing through contemporary design and artisanal excellence.</p>
            </div>
            <div>
              <h4 className="font-bold text-xs tracking-widest uppercase mb-6 opacity-40">Quick Links</h4>
              <ul className="space-y-4 text-sm opacity-80">
                <li><a href="#" className="hover:text-primary transition-colors">Our Process</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Shipping Policy</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Contact Us</a></li>
              </ul>
            </div>
            <div className="text-center md:text-right">
              <h4 className="font-bold text-xs tracking-widest uppercase mb-6 opacity-40">Follow Our Journey</h4>
              <div className="flex justify-center md:justify-end gap-6">
                <span className="cursor-pointer hover:text-primary transition-colors">Instagram</span>
                <span className="cursor-pointer hover:text-primary transition-colors">Facebook</span>
              </div>
            </div>
          </div>
          <div className="border-t border-background/10 mt-16 pt-8 text-center text-[10px] tracking-widest uppercase opacity-40">
            © 2025 The Jaipur Block. All Rights Reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
