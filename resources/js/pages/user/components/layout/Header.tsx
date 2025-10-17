import { useState } from "react";
import { useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Menu, X, User, LogOut } from "lucide-react";
import { useCart } from "../../hooks/use-cart";
import { Link, router, usePage } from "@inertiajs/react";
import { dashboard, login, register } from '@/routes';
import logo from "../../assets/logo.png";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";


const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const { items } = useCart();

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);


  const { auth }: any = usePage().props;
  const user = auth?.user;

  const navigation = [
    { name: "Home", href: "/user" },
    { name: "Menu", href: "/menu" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  const isActive = (href: string) => location.pathname === href;

  const handleLogout = () => {
    router.post("/logout");
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <img src={logo} alt="Jajan Yuk Logo" className="h-50 w-50 object-contain" />
          </Link>

          {/* Kondisi Navbar */}
          {!user ? (
            // === Belum login ===
            <div className="flex items-center space-x-4">
              <Link
                href={login()}
                className="inline-block rounded-sm border border-transparent px-5 py-1.5 text-sm leading-normal text-[#1b1b18] hover:border-[#19140035] dark:text-[#EDEDEC] dark:hover:border-[#3E3E3A]"
              >
                Log in
              </Link>
              <Link
                href={register()}
                className="py-1.5 px-3 rounded-sm bg-zinc-900 hover:bg-amber-600 text-white hover:text-black"
              >
                Register
              </Link>
            </div>
          ) : (
            <>
              {/* === User / Admin Nav === */}
              <nav className="hidden md:flex items-center space-x-8">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`text-sm font-medium transition-colors hover:text-primary ${isActive(item.href)
                      ? "text-primary font-semibold"
                      : "text-muted-foreground"
                      }`}
                  >
                    {item.name}
                  </Link>
                ))}
              </nav>

              {/* === Actions === */}
              <div className="flex items-center space-x-4">
                {user.role === "admin" ? (
                  <Link href="/dashboard">
                    <Button className="bg-zinc-900 hover:bg-amber-600 text-white hover:text-black">
                      Dashboard
                    </Button>
                  </Link>
                ) : (
                  <>
                    {/* Cart */}
                    <Link href="/cart">
                      <Button
                        variant="outline"
                        size="sm"
                        className="relative  bg-amber-400 hover:bg-zinc-900 border-amber-400 text-black hover:text-amber-500"
                      >
                        <ShoppingCart className="h-4 w-4 mr-2" />
                        <span className="hidden sm:inline">Cart</span>
                        {totalItems > 0 && (
                          <span className="absolute -top-2 -right-2  text-white bg-black text-xs rounded-full w-5 h-5 flex items-center justify-center">
                            {totalItems}
                          </span>
                        )}
                      </Button>
                    </Link>

                    {/* Profile */}
                    {/* Profile Dropdown */}
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="hidden md:flex">
                          <User className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent className="w-48" align="end">
                        <DropdownMenuLabel>
                          {user?.name || "Account"}
                        </DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          className="text-red-600 cursor-pointer"
                          onClick={handleLogout}
                        >
                          <LogOut className="h-4 w-4 mr-2" /> Logout
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>

                  </>
                )}

                {/* Mobile menu toggle */}
                <Button
                  variant="ghost"
                  size="icon"
                  className="md:hidden"
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                  {isMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
                </Button>
              </div>
            </>
          )}
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && user && (
          <div className="md:hidden border-t bg-background">
            <nav className="flex flex-col space-y-1 py-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`px-4 py-2 text-sm font-medium transition-colors hover:text-primary hover:bg-muted rounded-md ${isActive(item.href)
                    ? "text-primary font-semibold bg-muted"
                    : "text-muted-foreground"
                    }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}

              {user.role === "admin" ? (
                <Link href="/dashboard">
                  <Button className="w-full mt-2 bg-zinc-500 hover:bg-amber-600 text-white">
                    Dashboard
                  </Button>
                </Link>
              ) : (
                <div className="flex flex-col space-y-1 px-4 py-2">
                  {/* Profile Dropdown */}
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="hidden md:flex">
                        <User className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-48" align="end">
                      <DropdownMenuLabel>
                        {user?.name || "Account"}
                      </DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        className="text-red-600 cursor-pointer"
                        onClick={handleLogout}
                      >
                        <LogOut className="h-4 w-4 mr-2" /> Logout
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>

                </div>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
