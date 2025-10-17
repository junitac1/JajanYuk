import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Star } from "lucide-react";

const FeaturedDeals = () => {
  const deals = [
    {
      id: 1,
      title: "Classic Nasi Gudeg",
      subtitle: "Buy One Get One Free!",
      description: "Traditional Javanese cuisine with sweet jackfruit stew served with rice and chicken",
      originalPrice: "Rp 45,000",
      discountPrice: "Rp 25,000",
      discount: "44% OFF",
      image: "/placeholder.svg",
      rating: 4.8,
      time: "25-30 min"
    },
    {
      id: 2,
      title: "Gado-gado Special",
      subtitle: "Weekend Special Deal",
      description: "Fresh Indonesian salad with peanut sauce, tofu, and vegetables",
      originalPrice: "Rp 35,000", 
      discountPrice: "Rp 20,000",
      discount: "43% OFF",
      image: "/placeholder.svg",
      rating: 4.7,
      time: "15-20 min"
    }
  ];

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-4">
            🔥 Limited Offer
          </Badge>
          <h2 className="text-3xl lg:text-4xl font-bold text-warm-text mb-4">
            Today's Best Deals
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Hurry! These deals are fresh out of the oven—only for today!
          </p>
        </div>

        {/* Deals Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {deals.map((deal) => (
            <Card key={deal.id} className="overflow-hidden shadow-card hover:shadow-warm transition-all duration-300 group">
              <CardContent className="p-0">
                <div className="gradient-deal text-white p-6 relative overflow-hidden">
                  {/* Background Pattern */}
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white rounded-full transform translate-x-16 -translate-y-16"></div>
                    <div className="absolute bottom-0 left-0 w-24 h-24 bg-white rounded-full transform -translate-x-12 translate-y-12"></div>
                  </div>
                  
                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <Badge variant="secondary" className="bg-white/20 text-white border-white/30 mb-2">
                          {deal.discount}
                        </Badge>
                        <h3 className="text-2xl font-bold mb-1">{deal.title}</h3>
                        <p className="text-white/90 text-sm font-medium">{deal.subtitle}</p>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center space-x-1 mb-1">
                          <Star className="h-4 w-4 fill-current" />
                          <span className="text-sm font-medium">{deal.rating}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="h-4 w-4" />
                          <span className="text-sm">{deal.time}</span>
                        </div>
                      </div>
                    </div>
                    
                    <p className="text-white/80 text-sm mb-6 leading-relaxed">
                      {deal.description}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-baseline space-x-2">
                        <span className="text-2xl font-bold">{deal.discountPrice}</span>
                        <span className="text-white/60 line-through text-sm">{deal.originalPrice}</span>
                      </div>
                      <Button 
                        variant="secondary" 
                        className="bg-white text-primary hover:bg-white/90 font-semibold group-hover:scale-105 transition-transform"
                      >
                        Order Now
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-8">
          <Button variant="outline" size="lg">
            View All Deals
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedDeals;