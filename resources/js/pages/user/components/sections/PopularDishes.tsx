import { useState } from "react";
import { usePage } from "@inertiajs/react";
import Header from "../layout/Header";
import Footer from "../layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { Star, Plus, Heart, LockKeyhole } from "lucide-react";
import { useCart } from "../../hooks/use-cart";
import { toast } from "sonner";
import { Link } from "@inertiajs/react";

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
  const limitedMenus = createmenus.slice(0, 8);
  const user = props.auth?.user;

  const [favorites, setFavorites] = useState<Set<number>>(new Set());
  const { addItem } = useCart();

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
  // const getBadgeColor = (category: string) => {
  //   switch (category) {
  //     case "Snack":
  //       return "bg-yellow-100 text-yellow-800";
  //     case "Salad":
  //       return "bg-green-100 text-green-800";
  //     case "Tradisional":
  //       return "bg-red-100 text-red-800";
  //     default:
  //       return "bg-gray-100 text-gray-800";
  //   }
  // };

  return (
    <div className="min-h-screen">

      {/* Header */}
      <div className="text-center mb-12 mt-10">
        <Badge variant="secondary" className="mb-4">
          ⭐ Customer Favorites
        </Badge>
        <h2 className="text-3xl lg:text-4xl font-bold text-warm-text mb-4">
          Most Loved Dishes
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Discover our delicious range of ready meals, crafted with fresh ingredients and
          bold flavors customers can't get enough of.
        </p>
      </div>

      {/* Menu Content */}
      <section className="py-10">
        <div className="container mx-auto px-4">
          {/* Menu Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {limitedMenus.map((menu) => (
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
                        className={`h-4 w-4 ${favorites.has(menu.id)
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
                          {menu.nama_menu}
                        </h3>
                        <Badge
                          className={`text-xs ${(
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
                    {/* Price & Add Button */}
                    <div className="flex items-center justify-between">
                      <div className="flex flex-col">
                        <span className="text-lg font-bold text-primary">
                          {formatPrice(menu.harga_menu)}
                        </span>
                      </div>

                      {!user ? (
                        // kalau belum login redirect ke login
                        <Link
                          href="/login"
                          className="px-3 py-2 bg-primary text-primary-foreground rounded-md shadow-button hover:scale-105 transition-bounce flex items-center"
                        >
                          <Plus className="h-4 w-4 mr-1 " />
                          Add
                        </Link>
                      ) : user.role === "admin" ? (
                        // kalau admin -> tombol disabled
                        <Button
                          size="sm"
                          variant="order"
                          disabled
                          className="bg-gray-200 text-gray-500 cursor-not-allowed"
                        >
                          <Plus className="h-4 w-4 mr-1 " />
                          Add
                        </Button>
                      ) : (
                        // kalau user biasa -> bisa add to cart
                        <Button
                          size="sm"
                          variant="order"
                          onClick={() => handleAddToCart(menu)}
                          className="hover:scale-105 bg-white"
                        >
                          <Plus className="h-4 w-4 mr-1 " />
                          Add
                        </Button>
                      )}
                    </div>

                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Empty State */}
          {createmenus.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg mb-4">
                No dishes available.
              </p>
            </div>
          )}
        </div>
      </section>
      <div className="text-center ">
        {!user ? (
          <Link
            href="/login">
            <Button variant="outline" size="xl" className="px-4 py-1 bg-black text-white rounded-lg shadow hover:bg-amber-300 transition animate-pulse">
              View more ..
            </Button>
          </Link>
        ) : (
          <Link className="text-muted-foreground text-lg mb-4"
            href="/menu">
            <Button variant="outline" size="xl" className="px-4 py-1 bg-black text-white rounded-lg shadow hover:bg-amber-300 transition animate-pulse">
              View more ..
            </Button>
          </Link>
        )}
      </div>
    </div>
  );
}
