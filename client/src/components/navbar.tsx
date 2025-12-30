import { Link, useLocation } from "wouter";
import { ShoppingBag, Search, Menu, User } from "lucide-react";
import { useCart } from "../lib/store";
import { logo } from "../lib/products";

export function Navbar() {
  const [location] = useLocation();
  const items = useCart((state) => state.items);
  const itemCount = items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between gap-4">
        
        {/* Mobile Menu & Logo */}
        <div className="flex items-center gap-4">
          <button className="md:hidden p-1 hover:bg-muted rounded-full transition-colors">
            <Menu className="w-6 h-6 text-foreground" />
          </button>
          <Link href="/">
            <a className="flex items-center gap-3">
              <img src={logo} alt="The Jaipur Block Logo" className="h-12 w-12 rounded-full object-cover border border-primary/20 shadow-sm" />
              <span className="text-xl font-bold tracking-tight text-foreground font-serif hidden sm:block">
                The Jaipur Block
              </span>
            </a>
          </Link>
        </div>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-8 text-sm font-semibold text-foreground/80">
          <Link href="/"><a className="hover:text-primary transition-colors">SAREES</a></Link>
          <Link href="/"><a className="hover:text-primary transition-colors">HANDBAGS</a></Link>
          <Link href="/"><a className="hover:text-primary transition-colors">HOME</a></Link>
          <Link href="/"><a className="hover:text-primary transition-colors">CRAFT</a></Link>
          <Link href="/"><a className="hover:text-primary transition-colors">STORY</a></Link>
        </div>

        {/* Icons */}
        <div className="flex items-center gap-1 md:gap-3">
          <button className="p-2 text-foreground hover:text-primary transition-colors hidden sm:block">
            <Search className="w-5 h-5" />
          </button>
          <button className="p-2 text-foreground hover:text-primary transition-colors hidden sm:block">
            <User className="w-5 h-5" />
          </button>
          
          <Link href="/cart">
            <a className="p-2 text-foreground hover:text-primary transition-colors relative group">
              <ShoppingBag className="w-5 h-5" />
              {itemCount > 0 && (
                <span className="absolute top-0.5 right-0.5 inline-flex items-center justify-center px-1.5 py-0.5 text-[10px] font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-primary rounded-full min-w-[16px] h-[16px]">
                  {itemCount}
                </span>
              )}
            </a>
          </Link>
        </div>
      </div>
    </nav>
  );
}
