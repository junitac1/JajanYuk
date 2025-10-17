import { Button } from "@/components/ui/button";
import { ArrowRight, Star, Clock, Truck } from "lucide-react";
import { Link } from "react-router-dom";
import heroFood from "../../assets/hero-food.jpg";
import { usePage } from "@inertiajs/react";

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

const Hero = () => {
  const { props } = usePage<PageProps>();
  const user = props.auth?.user;


  return (
    <section className="relative overflow-hidden bg-gradient-warm">
      <div className="container mx-auto px-4 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-6xl font-bold text-warm-text leading-tight">
                Your favorite foods,{" "}
                <span className="food-red">just a click away!</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-lg">
                Hot & fresh Indonesian food, delivered fast. Authentic flavors, modern convenience,
                made with love just for you.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="hero" size="xl" className="w-full sm:w-auto">
                Order Now
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
              {!user ? (
                <Link to="/login">
                  <Button variant="outline" size="xl" className="w-full sm:w-auto bg-amber-400 px-2">
                    View Menu
                  </Button>
                </Link>
              ) : (
                <Link to="/menu">
                  <Button variant="outline" size="xl" className="w-full sm:w-auto bg-amber-400 px-2">
                    View Menu
                  </Button>
                </Link>
              )}
            </div>

            {/* Features */}
            <div className="flex flex-wrap gap-6 pt-4">
              <div className="flex items-center space-x-2 text-sm">
                <div className="bg-secondary p-2 rounded-full">
                  <Clock className="h-4 w-4 text-secondary-foreground" />
                </div>
                <span className="text-muted-foreground">30 min delivery</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <div className="bg-secondary p-2 rounded-full">
                  <Truck className="h-4 w-4 text-secondary-foreground" />
                </div>
                <span className="text-muted-foreground">Free delivery</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <div className="bg-secondary p-2 rounded-full">
                  <Star className="h-4 w-4 text-secondary-foreground" />
                </div>
                <span className="text-muted-foreground">4.8 rating</span>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="relative z-10">
              <img
                src={heroFood}
                alt="Delicious Indonesian nasi goreng with sunny side up egg"
                className="w-full h-auto rounded-3xl shadow-warm"
              />

              {/* Floating Cards */}
              <div className="absolute -top-4 -left-4 bg-amber-400 rounded-2xl p-4 shadow-card hidden lg:block">
                <div className="flex items-center space-x-3">
                  <div className="bg-food-orange w-8 h-8 rounded-full flex items-center justify-center">
                    <Star className="h-9 w-9 " />
                  </div>
                  <div className="text-sm">
                    <div className="font-semibold text-warm-text">4.8 Rating</div>
                    <div className="text-muted-foreground">2.5k+ reviews</div>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-4 -right-4 bg-amber-400 rounded-2xl p-4 shadow-card hidden lg:block">
                <div className="flex items-center space-x-3">
                  <div className="bg-food-green w-8 h-8 rounded-full flex items-center justify-center">
                    <Truck className="h-8 w-8 text-black" />
                  </div>
                  <div className="text-sm">
                    <div className="font-semibold text-warm-text">Fast Delivery</div>
                    <div className="text-muted-foreground">Within 30 min</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Background decoration */}
            <div className="absolute inset-0 bg-gradient-primary rounded-3xl transform rotate-3 scale-105 opacity-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;