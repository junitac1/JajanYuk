import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft, Truck, Clock } from "lucide-react";
import { useCart } from "../hooks/use-cart";
import { toast } from "sonner";

const Cart = () => {
  const { items, updateQuantity, removeItem, clearCart, getTotalPrice } = useCart();
  const [promoCode, setPromoCode] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);

  const deliveryFee = 5000;
  const subtotal = getTotalPrice();
  const promoDiscount = appliedPromo === "WELCOME10" ? subtotal * 0.1 : 0;
  const total = subtotal + deliveryFee - promoDiscount;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  };

  const handleQuantityChange = (id: string, newQuantity: number) => {
    if (newQuantity < 1) {
      removeItem(id);
      toast.success("Item removed from cart");
    } else {
      updateQuantity(id, newQuantity);
    }
  };

  const handleRemoveItem = (id: string, name: string) => {
    removeItem(id);
    toast.success(`${name} removed from cart`);
  };

  const handleApplyPromo = () => {
    if (promoCode === "WELCOME10") {
      setAppliedPromo(promoCode);
      toast.success("Promo code applied! 10% discount added.");
    } else if (promoCode === "FREESHIP") {
      // In a real app, you'd handle this differently
      toast.success("Free shipping applied!");
    } else {
      toast.error("Invalid promo code. Try WELCOME10 for 10% off!");
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="container mx-auto px-4 py-16">
          <div className="text-center max-w-md mx-auto">
            <ShoppingBag className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-warm-text mb-4">
              Your cart is empty
            </h2>
            <p className="text-muted-foreground mb-8">
              Looks like you haven't added any delicious dishes to your cart yet.
            </p>
            <Link to="/menu">
              <Button variant="hero" size="lg">
                Browse Menu
              </Button>
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Header */}
      <section className="bg-gradient-warm py-8">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4 mb-4">
            <Link to="/menu">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Menu
              </Button>
            </Link>
          </div>
          <h1 className="text-3xl font-bold text-warm-text">Your Cart</h1>
          <p className="text-muted-foreground">
            Review your order and proceed to checkout
          </p>
        </div>
      </section>

      {/* Cart Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-warm-text">
                  Cart Items ({items.length})
                </h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    clearCart();
                    toast.success("Cart cleared");
                  }}
                  className="text-destructive hover:text-destructive"
                >
                  Clear All
                </Button>
              </div>

              {items.map((item) => (
                <Card key={item.id} className="shadow-card">
                  <CardContent className="p-4">
                    <div className="flex gap-4">
                      {/* Image */}
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-20 h-20 object-cover rounded-lg flex-shrink-0"
                      />
                      
                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1">
                            <h3 className="font-semibold text-warm-text">
                              {item.name}
                            </h3>
                            <Badge variant="outline" className="text-xs mt-1">
                              {item.category}
                            </Badge>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleRemoveItem(item.id, item.name)}
                            className="text-destructive hover:text-destructive p-1 h-auto"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                        
                        {item.description && (
                          <p className="text-sm text-muted-foreground mb-3 line-clamp-1">
                            {item.description}
                          </p>
                        )}
                        
                        <div className="flex items-center justify-between">
                          {/* Quantity Controls */}
                          <div className="flex items-center border rounded-lg">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                              className="h-8 w-8 p-0"
                            >
                              <Minus className="h-3 w-3" />
                            </Button>
                            <span className="px-3 py-1 text-sm font-medium">
                              {item.quantity}
                            </span>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                              className="h-8 w-8 p-0"
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                          </div>
                          
                          {/* Price */}
                          <div className="text-right">
                            <div className="font-semibold text-primary">
                              {formatPrice(item.price * item.quantity)}
                            </div>
                            {item.quantity > 1 && (
                              <div className="text-xs text-muted-foreground">
                                {formatPrice(item.price)} each
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="shadow-card sticky top-4">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-warm-text mb-6">
                    Order Summary
                  </h3>
                  
                  {/* Promo Code */}
                  <div className="mb-6">
                    <div className="flex gap-2 mb-2">
                      <Input
                        placeholder="Promo code"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                        className="flex-1"
                      />
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleApplyPromo}
                        disabled={!promoCode}
                      >
                        Apply
                      </Button>
                    </div>
                    {appliedPromo && (
                      <div className="text-xs text-green-600 font-medium">
                        ✓ {appliedPromo} applied
                      </div>
                    )}
                  </div>
                  
                  <Separator className="mb-4" />
                  
                  {/* Price Breakdown */}
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span className="font-medium">{formatPrice(subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Delivery Fee</span>
                      <span className="font-medium">{formatPrice(deliveryFee)}</span>
                    </div>
                    {promoDiscount > 0 && (
                      <div className="flex justify-between text-sm">
                        <span className="text-green-600">Discount (10%)</span>
                        <span className="font-medium text-green-600">
                          -{formatPrice(promoDiscount)}
                        </span>
                      </div>
                    )}
                  </div>
                  
                  <Separator className="mb-4" />
                  
                  <div className="flex justify-between text-lg font-semibold text-warm-text mb-6">
                    <span>Total</span>
                    <span>{formatPrice(total)}</span>
                  </div>
                  
                  {/* Delivery Info */}
                  <div className="bg-muted rounded-lg p-3 mb-6">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                      <Truck className="h-4 w-4" />
                      <span>Delivery Information</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="h-4 w-4 text-food-orange" />
                      <span>Estimated delivery: 30-45 minutes</span>
                    </div>
                  </div>
                  
                  {/* Checkout Button */}
                  <Link to="/order" className="w-full block">
                    <Button variant="hero" size="lg" className="w-full">
                      Proceed to Checkout
                    </Button>
                  </Link>
                  
                  <div className="text-xs text-center text-muted-foreground mt-3">
                    Free delivery on orders over Rp 50,000
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Cart;