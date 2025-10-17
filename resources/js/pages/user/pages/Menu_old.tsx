import { useState } from "react";
import Header from ".././components/layout/Header";
import Footer from ".././components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from ".././components/ui/card";
import { Badge } from ".././components/ui/badge";
import { Input } from ".././components/ui/input";
import { Star, Plus, Heart, Search, Filter } from "lucide-react";
import { useCart } from ".././hooks/use-cart";
import { toast } from "sonner";
import popularDishes from ".././assets/popular-dishes.jpg";

const Menu = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const { addItem } = useCart();

  const categories = ["All", "Rice Dishes", "Noodles", "Grilled", "Traditional", "Healthy", "Soup"];

  const menuItems = [
    {
      id: "nasi-gudeg",
      name: "Classic Nasi Gudeg",
      description: "Traditional Javanese sweet jackfruit stew with rice, chicken, and egg",
      price: 25000,
      originalPrice: 35000,
      image: popularDishes,
      rating: 4.8,
      reviews: 324,
      category: "Traditional",
      isPopular: true,
      discount: "29% OFF"
    },
    {
      id: "gado-gado",
      name: "Gado-gado Special",
      description: "Fresh Indonesian salad with vegetables, tofu, and rich peanut sauce",
      price: 22000,
      image: popularDishes,
      rating: 4.7,
      reviews: 256,
      category: "Healthy",
      isNew: true
    },
    {
      id: "rendang",
      name: "Rendang Daging",
      description: "Slow-cooked beef in aromatic coconut curry, a true Indonesian masterpiece",
      price: 45000,
      image: popularDishes,
      rating: 4.9,
      reviews: 412,
      category: "Traditional",
      isPopular: true
    },
    {
      id: "sate-ayam",
      name: "Sate Ayam",
      description: "Grilled chicken skewers with sweet peanut sauce and lontong",
      price: 28000,
      image: popularDishes,
      rating: 4.6,
      reviews: 189,
      category: "Grilled"
    },
    {
      id: "bakso",
      name: "Bakso Special",
      description: "Indonesian meatball soup with noodles, tofu, and fresh vegetables",
      price: 18000,
      image: popularDishes,
      rating: 4.5,
      reviews: 298,
      category: "Soup"
    },
    {
      id: "mie-ayam",
      name: "Mie Ayam",
      description: "Chicken noodles with seasoned chicken, wontons, and savory broth",
      price: 20000,
      image: popularDishes,
      rating: 4.4,
      reviews: 167,
      category: "Noodles"
    },
    {
      id: "nasi-liwet",
      name: "Nasi Liwet",
      description: "Coconut rice cooked with spices, served with chicken and vegetables",
      price: 30000,
      image: popularDishes,
      rating: 4.6,
      reviews: 201,
      category: "Rice Dishes"
    },
    {
      id: "ayam-bakar",
      name: "Ayam Bakar",
      description: "Grilled chicken marinated in Indonesian spices with sambal",
      price: 32000,
      image: popularDishes,
      rating: 4.7,
      reviews: 278,
      category: "Grilled"
    }
  ];

  const filteredItems = menuItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleFavorite = (id: string) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(id)) {
      newFavorites.delete(id);
    } else {
      newFavorites.add(id);
    }
    setFavorites(newFavorites);
  };

  const handleAddToCart = (dish: typeof menuItems[0]) => {
    addItem({
      id: dish.id,
      name: dish.name,
      price: dish.price,
      image: dish.image,
      category: dish.category,
      description: dish.description
    });
    toast.success(`${dish.name} added to cart!`);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-warm py-12">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto">
            <h1 className="text-4xl lg:text-5xl font-bold text-warm-text mb-4">
              Our Menu
            </h1>
            <p className="text-muted-foreground text-lg mb-8">
              Discover authentic Indonesian flavors crafted with love and tradition
            </p>
            
            {/* Search */}
            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search dishes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Menu Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          {/* Categories */}
          <div className="mb-8">
            <div className="flex items-center gap-4 mb-6">
              <Filter className="h-5 w-5 text-muted-foreground" />
              <span className="font-medium text-warm-text">Categories:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className="transition-all"
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>

          {/* Results Count */}
          <div className="mb-6">
            <p className="text-muted-foreground">
              Showing {filteredItems.length} of {menuItems.length} dishes
            </p>
          </div>

          {/* Menu Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((dish) => (
              <Card key={dish.id} className="overflow-hidden shadow-card hover:shadow-warm transition-all duration-300 group">
                <CardContent className="p-0">
                  {/* Image */}
                  <div className="relative overflow-hidden">
                    <img
                      src={dish.image}
                      alt={dish.name}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    
                    {/* Badges */}
                    <div className="absolute top-3 left-3 flex gap-2 flex-wrap">
                      {dish.isPopular && (
                        <Badge className="bg-primary text-primary-foreground">
                          Popular
                        </Badge>
                      )}
                      {dish.isNew && (
                        <Badge className="bg-food-green text-white">
                          New
                        </Badge>
                      )}
                      {dish.discount && (
                        <Badge className="bg-food-orange text-white">
                          {dish.discount}
                        </Badge>
                      )}
                    </div>
                    
                    {/* Favorite Button */}
                    <button
                      onClick={() => toggleFavorite(dish.id)}
                      className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:shadow-lg transition-all"
                    >
                      <Heart
                        className={`h-4 w-4 ${
                          favorites.has(dish.id)
                            ? "text-red-500 fill-current"
                            : "text-gray-400"
                        }`}
                      />
                    </button>
                  </div>
                  
                  {/* Content */}
                  <div className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <h3 className="font-semibold text-warm-text text-lg mb-1 line-clamp-1">
                          {dish.name}
                        </h3>
                        <Badge variant="outline" className="text-xs">
                          {dish.category}
                        </Badge>
                      </div>
                    </div>
                    
                    <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                      {dish.description}
                    </p>
                    
                    {/* Rating */}
                    <div className="flex items-center space-x-1 mb-3">
                      <Star className="h-4 w-4 text-food-yellow fill-current" />
                      <span className="text-sm font-medium text-warm-text">
                        {dish.rating}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        ({dish.reviews})
                      </span>
                    </div>
                    
                    {/* Price & Add Button */}
                    <div className="flex items-center justify-between">
                      <div className="flex flex-col">
                        <span className="text-lg font-bold text-primary">
                          {formatPrice(dish.price)}
                        </span>
                        {dish.originalPrice && (
                          <span className="text-sm text-muted-foreground line-through">
                            {formatPrice(dish.originalPrice)}
                          </span>
                        )}
                      </div>
                      <Button
                        size="sm"
                        variant="order"
                        onClick={() => handleAddToCart(dish)}
                        className="hover:scale-105"
                      >
                        <Plus className="h-4 w-4 mr-1" />
                        Add
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Empty State */}
          {filteredItems.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg mb-4">
                No dishes found matching your search.
              </p>
              <Button variant="outline" onClick={() => {
                setSearchTerm("");
                setSelectedCategory("All");
              }}>
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Menu;