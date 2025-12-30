import { Product, useCart } from "../lib/store";
import { Plus, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const addToCart = useCart((state) => state.addToCart);
  const { toast } = useToast();
  const [isHovered, setIsHovered] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product);
    toast({
      title: "Added to Bag",
      description: `${product.name} has been added to your bag.`,
      duration: 2000,
      className: "bg-gray-900 text-white border-none",
    });
  };

  return (
    <div 
      className="group relative flex flex-col bg-white overflow-hidden cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      data-testid={`product-card-${product.id}`}
    >
      <div className="aspect-[3/4] overflow-hidden bg-gray-100 relative">
        <img
          src={product.image}
          alt={product.name}
          className={cn(
            "h-full w-full object-cover object-center transition-transform duration-700 ease-out",
            isHovered ? "scale-105" : "scale-100"
          )}
        />
        
        {/* Overlay Action Button */}
        <div className={cn(
          "absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/50 to-transparent transition-opacity duration-300 flex justify-center pb-6",
          isHovered ? "opacity-100" : "opacity-0"
        )}>
          <button
            onClick={handleAddToCart}
            className="w-full bg-white text-gray-900 py-2.5 px-4 rounded font-bold text-sm uppercase tracking-wide hover:bg-primary hover:text-white transition-colors shadow-lg flex items-center justify-center gap-2"
            data-testid={`button-add-cart-${product.id}`}
          >
            <Plus className="w-4 h-4" />
            Add to Bag
          </button>
        </div>
      </div>

      <div className="flex flex-col pt-3 pb-1 px-1">
        <h3 className="text-sm font-bold text-gray-900 truncate">{product.brand}</h3>
        <p className="text-sm text-gray-500 font-normal truncate mt-0.5">{product.name}</p>
        
        <div className="mt-1.5 flex items-baseline gap-2">
          <span className="text-sm font-bold text-gray-900">₹{product.price}</span>
          {product.originalPrice && (
            <span className="text-xs text-gray-400 line-through">₹{product.originalPrice}</span>
          )}
          {product.discount && (
            <span className="text-xs font-bold text-orange-500">({product.discount}% OFF)</span>
          )}
        </div>
      </div>
    </div>
  );
}
