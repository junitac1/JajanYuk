import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "../components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowLeft, 
  MapPin, 
  CreditCard, 
  Wallet, 
  Smartphone,
  Clock,
  CheckCircle 
} from "lucide-react";
import { useCart } from "../hooks/use-cart";
import { toast } from "sonner";

const Order = () => {
  const navigate = useNavigate();
  const { items, getTotalPrice, clearCart } = useCart();
  const [orderData, setOrderData] = useState({
    // Delivery Information
    fullName: "",
    phone: "",
    address: "",
    addressDetail: "",
    notes: "",
    // Payment
    paymentMethod: "cod",
  });

  const deliveryFee = 5000;
  const subtotal = getTotalPrice();
  const total = subtotal + deliveryFee;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setOrderData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!orderData.fullName || !orderData.phone || !orderData.address) {
      toast.error("Please fill in all required fields");
      return;
    }

    // Simulate order processing
    toast.loading("Processing your order...");
    
    setTimeout(() => {
      toast.dismiss();
      toast.success("Order placed successfully! 🎉");
      
      // Clear cart and redirect
      clearCart();
      
      // In a real app, you'd redirect to an order confirmation page
      setTimeout(() => {
        navigate("/");
      }, 2000);
    }, 2000);
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="container mx-auto px-4 py-16">
          <div className="text-center max-w-md mx-auto">
            <h2 className="text-2xl font-bold text-warm-text mb-4">
              No items to order
            </h2>
            <p className="text-muted-foreground mb-8">
              Your cart is empty. Please add items before proceeding to checkout.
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

  const paymentMethods = [
    {
      id: "cod",
      name: "Cash on Delivery",
      description: "Pay when your order arrives",
      icon: <Wallet className="h-5 w-5" />,
    },
    {
      id: "gopay",
      name: "GoPay",
      description: "Digital wallet payment",
      icon: <Smartphone className="h-5 w-5" />,
    },
    {
      id: "ovo",
      name: "OVO", 
      description: "Digital wallet payment",
      icon: <Smartphone className="h-5 w-5" />,
    },
    {
      id: "bank",
      name: "Bank Transfer",
      description: "Transfer to our bank account",
      icon: <CreditCard className="h-5 w-5" />,
    },
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Header */}
      <section className="bg-gradient-warm py-8">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4 mb-4">
            <Link to="/cart">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Cart
              </Button>
            </Link>
          </div>
          <h1 className="text-3xl font-bold text-warm-text">Checkout</h1>
          <p className="text-muted-foreground">
            Complete your order details below
          </p>
        </div>
      </section>

      <form onSubmit={handleSubmitOrder}>
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Order Form */}
              <div className="lg:col-span-2 space-y-8">
                {/* Delivery Information */}
                <Card className="shadow-card">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <MapPin className="h-5 w-5 text-primary" />
                      Delivery Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="fullName">Full Name *</Label>
                        <Input
                          id="fullName"
                          name="fullName"
                          value={orderData.fullName}
                          onChange={handleInputChange}
                          placeholder="Enter your full name"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number *</Label>
                        <Input
                          id="phone"
                          name="phone"
                          value={orderData.phone}
                          onChange={handleInputChange}
                          placeholder="+62 812 3456 7890"
                          required
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="address">Delivery Address *</Label>
                      <Input
                        id="address"
                        name="address"
                        value={orderData.address}
                        onChange={handleInputChange}
                        placeholder="Street address, building name, floor"
                        required
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="addressDetail">Address Details</Label>
                      <Input
                        id="addressDetail"
                        name="addressDetail"
                        value={orderData.addressDetail}
                        onChange={handleInputChange}
                        placeholder="Apartment, suite, unit, building, floor, etc."
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="notes">Special Notes</Label>
                      <Textarea
                        id="notes"
                        name="notes"
                        value={orderData.notes}
                        onChange={handleInputChange}
                        placeholder="Any special instructions for the delivery driver..."
                        rows={3}
                      />
                    </div>
                    
                    <div className="bg-muted rounded-lg p-4">
                      <div className="flex items-center gap-2 text-sm mb-2">
                        <Clock className="h-4 w-4 text-food-orange" />
                        <span className="font-medium">Estimated Delivery Time</span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        30-45 minutes from order confirmation
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {/* Payment Method */}
                <Card className="shadow-card">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CreditCard className="h-5 w-5 text-primary" />
                      Payment Method
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <RadioGroup 
                      value={orderData.paymentMethod} 
                      onValueChange={(value) => setOrderData(prev => ({ ...prev, paymentMethod: value }))}
                      className="space-y-4"
                    >
                      {paymentMethods.map((method) => (
                        <div key={method.id} className="flex items-center space-x-3 border rounded-lg p-4 hover:bg-muted/50 transition-colors">
                          <RadioGroupItem value={method.id} id={method.id} />
                          <div className="flex items-center gap-3 flex-1">
                            <div className="text-muted-foreground">
                              {method.icon}
                            </div>
                            <div>
                              <Label htmlFor={method.id} className="font-medium cursor-pointer">
                                {method.name}
                              </Label>
                              <p className="text-sm text-muted-foreground">
                                {method.description}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </RadioGroup>
                  </CardContent>
                </Card>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <Card className="shadow-card sticky top-4">
                  <CardHeader>
                    <CardTitle>Order Summary</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Items */}
                    <div className="space-y-3">
                      {items.map((item) => (
                        <div key={item.id} className="flex justify-between text-sm">
                          <div className="flex-1">
                            <div className="font-medium">{item.name}</div>
                            <div className="text-muted-foreground">
                              Qty: {item.quantity} × {formatPrice(item.price)}
                            </div>
                          </div>
                          <div className="font-medium">
                            {formatPrice(item.price * item.quantity)}
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    <Separator />
                    
                    {/* Price Breakdown */}
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Subtotal</span>
                        <span className="font-medium">{formatPrice(subtotal)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Delivery Fee</span>
                        <span className="font-medium">{formatPrice(deliveryFee)}</span>
                      </div>
                    </div>
                    
                    <Separator />
                    
                    <div className="flex justify-between text-lg font-semibold text-warm-text">
                      <span>Total</span>
                      <span>{formatPrice(total)}</span>
                    </div>
                    
                    {/* Order Button */}
                    <Button 
                      type="submit" 
                      variant="hero" 
                      size="lg" 
                      className="w-full"
                    >
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Place Order
                    </Button>
                    
                    <div className="text-xs text-center text-muted-foreground">
                      By placing this order, you agree to our terms and conditions
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </form>

      <Footer />
    </div>
  );
};

export default Order;