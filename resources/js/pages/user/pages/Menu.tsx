import { useState } from "react";
import { usePage } from "@inertiajs/react";
import Header from ".././components/layout/Header";
import Footer from ".././components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from ".././components/ui/card";
import { Badge } from ".././components/ui/badge";
import { Input } from ".././components/ui/input";
import { Star, Plus, Heart, Search, Filter } from "lucide-react";
import { useCart } from ".././hooks/use-cart";
import { toast } from "sonner";


interface Kategori {
  id: number;
  nama_kategori: string;
}

interface Menu {
  id: number;
  nama_menu: string;
  deskripsi_menu: string;
  harga_menu: number;
  gambar_menu: string;
  kategori_id: number;   // foreign key
  kategori?: Kategori;   // relasi kategori
}

interface PageProps {
  createmenus: Menu[];
  [key: string]: any;
}

export default function MenuPage() {
  const { props } = usePage<PageProps>();
  const createmenus = props.createmenus || [];
    const user = props.auth?.user;

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [favorites, setFavorites] = useState<Set<number>>(new Set());
  const { addItem } = useCart();

  // ambil kategori unik dari relasi
  const categories = [
    "All",
    ...new Set(
      createmenus
        .map((m) => m.kategori?.nama_kategori)
        .filter((nama): nama is string => Boolean(nama))
    ),
  ];

  // filter berdasarkan search + kategori
  const filteredItems = createmenus.filter((menu) => {
    const matchesSearch =
      menu.nama_menu.toLowerCase().includes(searchTerm.toLowerCase()) ||
      menu.deskripsi_menu.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || menu.kategori?.nama_kategori === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleFavorite = (id: number) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(id)) {
      newFavorites.delete(id);
    } else {
      newFavorites.add(id);
    }
    setFavorites(newFavorites);
  };

  const handleAddToCart = (menu: Menu) => {
    addItem({
      id: menu.id.toString(),
      name: menu.nama_menu,
      price: menu.harga_menu,
      image: `/storage/${menu.gambar_menu}`,
      category: menu.kategori?.nama_kategori || "Uncategorized",
      description: menu.deskripsi_menu,
    });
    toast.success(`${menu.nama_menu} added to cart!`);
  };

  const formatPrice = (price: number) => {
    return "Rp " + price.toLocaleString("id-ID", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  // badge warna
  const getBadgeColor = (category: string) => {
    switch (category) {
      case "Snack":
        return "bg-yellow-100 text-yellow-800";
      case "Salad":
        return "bg-green-100 text-green-800";
      case "Tradisional":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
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
              Showing {filteredItems.length} of {createmenus.length} dishes
            </p>
          </div>

          {/* Menu Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((menu) => (
              <Card
                key={menu.id}
                className="overflow-hidden shadow-card hover:shadow-warm transition-all duration-300 group"
              >
                <CardContent className="px-0 py-6">
                  {/* Image */}
                  <div className="relative overflow-hidden">
                    <img
                      src={`/storage/${menu.gambar_menu}`}
                      alt={menu.nama_menu}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                    />

                    {/* Favorite Button */}
                    <button
                      onClick={() => toggleFavorite(menu.id)}
                      className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:shadow-lg transition-all"
                    >
                      <Heart
                        className={`h-4 w-4 ${favorites.has(menu.id) ? "text-red-500 fill-current" : "text-gray-400"
                          }`}
                      />
                    </button>
                  </div>

                  {/* Content */}
                  <div className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <h3 className="font-semibold text-warm-text text-lg mb-1 line-clamp-1">
                          {menu.nama_menu}
                        </h3>
                        <Badge
                          className={`text-xs ${getBadgeColor(
                            menu.kategori?.nama_kategori || "Other"
                          )}`}
                        >
                          {menu.kategori?.nama_kategori || "Other"}
                        </Badge>
                      </div>
                    </div>

                    <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                      {menu.deskripsi_menu}
                    </p>

                    {/* Dummy Rating */}
                    <div className="flex items-center space-x-1 mb-3">
                      <Star className="h-4 w-4 text-food-yellow fill-current" />
                      <span className="text-sm font-medium text-warm-text">4.5</span>
                      <span className="text-sm text-muted-foreground">(100)</span>
                    </div>

                    {/* Price & Add Button */}
                    <div className="flex items-center justify-between">
                      <div className="flex flex-col">
                        <span className="text-lg font-bold text-primary">
                          {formatPrice(menu.harga_menu)}
                        </span>
                      </div>
                      <Button
                        size="sm"
                        variant="order"
                        onClick={() => handleAddToCart(menu)}
                        className="hover:scale-105 bg-white"
                        disabled={user?.role === "admin"}  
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
              <Button
                variant="outline"
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCategory("All");
                }}
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
