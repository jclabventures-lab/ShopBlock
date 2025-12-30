import { Navbar } from "../components/navbar";
import { useCart } from "../lib/store";
import { Trash2, Plus, Minus, MessageCircle, ShoppingBag } from "lucide-react";
import { Link } from "wouter";

export default function Cart() {
  const { items, removeFromCart, updateQuantity, total } = useCart();
  const cartTotal = total();
  const shipping = cartTotal > 2000 ? 0 : 150;
  const finalTotal = cartTotal + shipping;

  const handleWhatsAppCheckout = () => {
    const phoneNumber = "919876543210"; // Updated for The Jaipur Block
    
    let message = `नमस्ते The Jaipur Block! %0aI would like to place an order for the following handcrafted items:%0a%0a`;
    
    items.forEach(item => {
      message += `✨ *${item.name}*%0a`;
      message += `   Quantity: ${item.quantity} x ₹${item.price} = ₹${item.quantity * item.price}%0a%0a`;
    });
    
    message += `----------------------------%0a`;
    message += `Subtotal: ₹${cartTotal}%0a`;
    message += `Shipping: ${shipping === 0 ? 'FREE' : '₹' + shipping}%0a`;
    message += `*Grand Total: ₹${finalTotal}*%0a`;
    message += `----------------------------%0a%0a`;
    message += `Please confirm my order and share the payment details.`;

    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-32 flex flex-col items-center justify-center text-center">
          <div className="w-40 h-40 bg-muted/50 rounded-full flex items-center justify-center mb-8 animate-in zoom-in duration-500">
            <ShoppingBag className="w-16 h-16 text-muted-foreground/30" />
          </div>
          <h2 className="text-3xl font-serif font-bold text-foreground mb-4">Your bag is empty</h2>
          <p className="text-muted-foreground mb-10 max-w-sm">It looks like you haven't added any of our artisan creations to your bag yet.</p>
          <Link href="/">
            <a className="bg-primary text-white px-12 py-4 rounded-full font-bold text-sm tracking-widest hover:bg-primary/90 transition-all uppercase shadow-lg shadow-primary/20 hover:scale-105 active:scale-95">
              Start Shopping
            </a>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <Navbar />
      
      <div className="container mx-auto px-4 py-12">
        <div className="flex items-baseline gap-4 mb-10">
          <h1 className="text-4xl font-serif font-bold text-foreground">Shopping Bag</h1>
          <span className="text-sm font-semibold text-muted-foreground uppercase tracking-widest">{items.length} artisan items</span>
        </div>
        
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Cart Items */}
          <div className="flex-1 space-y-6">
            {items.map((item) => (
              <div key={item.id} className="bg-white p-6 rounded-2xl border border-border flex flex-col sm:flex-row gap-6 relative group hover:shadow-xl hover:shadow-primary/5 transition-all duration-300">
                <div className="w-full sm:w-32 h-40 flex-shrink-0 bg-muted rounded-xl overflow-hidden shadow-inner">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                
                <div className="flex-1 flex flex-col justify-between py-1">
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-bold text-xl text-foreground leading-tight tracking-tight mb-1">{item.name}</h3>
                        <span className="text-xs font-bold text-primary uppercase tracking-widest">{item.brand}</span>
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-muted-foreground hover:text-destructive transition-colors p-2 hover:bg-destructive/5 rounded-full"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="flex items-center gap-3 mt-4">
                      <span className="text-lg font-bold text-foreground">₹{item.price}</span>
                      {item.originalPrice && (
                        <span className="text-sm text-muted-foreground line-through opacity-60">₹{item.originalPrice}</span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-6">
                    <div className="flex items-center bg-muted/50 rounded-full p-1 border border-border">
                      <button 
                        onClick={() => updateQuantity(item.id, -1)}
                        className="p-2 hover:bg-white rounded-full transition-all shadow-sm disabled:opacity-30"
                        disabled={item.quantity <= 1}
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="px-4 text-sm font-bold w-10 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, 1)}
                        className="p-2 hover:bg-white rounded-full transition-all shadow-sm"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    <span className="font-bold text-primary">₹{item.price * item.quantity}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:w-[400px]">
            <div className="bg-white p-8 rounded-3xl border border-border sticky top-28 shadow-2xl shadow-primary/5">
              <h3 className="font-bold text-foreground mb-8 text-sm uppercase tracking-[0.2em]">Order Summary</h3>
              
              <div className="space-y-4 mb-8 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span className="font-semibold text-foreground">₹{cartTotal}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Shipping Fee</span>
                  <span>{shipping === 0 ? <span className="text-green-600 font-bold uppercase tracking-wider text-[10px]">Free</span> : <span className="font-semibold text-foreground">₹${shipping}</span>}</span>
                </div>
                {shipping > 0 && (
                  <p className="text-[10px] text-primary/60 italic">Free shipping on orders above ₹2000</p>
                )}
              </div>

              <div className="border-t border-border pt-6 mb-8">
                <div className="flex justify-between font-bold text-foreground text-2xl tracking-tight">
                  <span>Total</span>
                  <span>₹{finalTotal}</span>
                </div>
              </div>

              <button 
                onClick={handleWhatsAppCheckout}
                className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white py-5 rounded-2xl font-bold text-sm tracking-widest transition-all flex items-center justify-center gap-3 shadow-xl shadow-green-500/20 active:scale-[0.98]"
              >
                <MessageCircle className="w-6 h-6" />
                CHECKOUT ON WHATSAPP
              </button>
              
              <div className="mt-8 text-center">
                <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-medium mb-4">Secure Artisan Checkout</p>
                <div className="flex justify-center gap-3 opacity-30 grayscale hover:grayscale-0 transition-all duration-500">
                  <div className="w-12 h-6 border border-border rounded flex items-center justify-center text-[8px] font-bold">VISA</div>
                  <div className="w-12 h-6 border border-border rounded flex items-center justify-center text-[8px] font-bold">MC</div>
                  <div className="w-12 h-6 border border-border rounded flex items-center justify-center text-[8px] font-bold">UPI</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
