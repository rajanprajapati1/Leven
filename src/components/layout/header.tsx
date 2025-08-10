import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Search, User, ShoppingBag, Menu, X, Truck, Phone, MapPin, Shield, Heart, Package, LogOut, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useCart } from "@/hooks/use-cart";
import { useAuth } from "@/hooks/use-auth";
import { useWishlist } from "@/hooks/use-wishlist";

export default function Header() {
  const [location] = useLocation();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { getItemCount } = useCart();
  const { user, isAuthenticated, logout } = useAuth();
  const { getWishlistCount } = useWishlist();
  
  const itemCount = getItemCount();
  const wishlistCount = getWishlistCount();

  const navigation = [
    { name: "Suits", href: "/products?category=suits" },
    { name: "Shirts", href: "/products?category=shirts" },
    { name: "Jackets", href: "/products?category=jackets" },
    { name: "Trousers", href: "/products?category=trousers" },
    { name: "Collections", href: "/products" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];
  

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      {/* Top Bar */}
      <div className="border-b border-gray-100 py-2 text-sm text-warm-gray hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex space-x-6">
              <span className="flex items-center">
                <Truck className="h-4 w-4 mr-1" />
                Free shipping on orders above ₹2000
              </span>
              <span className="flex items-center">
                <Phone className="h-4 w-4 mr-1" />
                +91 98765 43210
              </span>
            </div>
            <div className="flex space-x-4">
              <span className="flex items-center">
                <MapPin className="h-4 w-4 mr-1" />
                Made in India
              </span>
              <span className="flex items-center">
                <Shield className="h-4 w-4 mr-1" />
                Secure Checkout
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center">
            <Link href="/" data-testid="link-home">
              <h1 className="text-2xl md:text-3xl font-serif font-bold text-charcoal hover:text-warm-beige transition-colors">
                Léven
              </h1>
            </Link>
            
            <div className="hidden ml-8 lg:block">
              <nav className="flex space-x-8">
                {navigation.map((item) => (
                  <Link 
                    key={item.name} 
                    href={item.href}
                    data-testid={`link-${item.name.toLowerCase()}`}
                  >
                    <span className={`font-medium transition-colors ${
                      location === item.href || location.startsWith(item.href.split('?')[0])
                        ? 'text-warm-beige'
                        : 'text-charcoal hover:text-warm-beige'
                    }`}>
                      {item.name}
                    </span>
                  </Link>
                ))}
              </nav>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {/* Search */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              data-testid="button-search"
              className="text-charcoal hover:text-warm-beige"
            >
              {isSearchOpen ? <X className="h-5 w-5" /> : <Search className="h-5 w-5" />}
            </Button>

            {/* Wishlist */}
            <Link href="/wishlist" data-testid="link-wishlist">
              <Button
                variant="ghost"
                size="icon"
                className="text-charcoal hover:text-warm-beige relative"
              >
                <Heart className="h-5 w-5" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium">
                    {wishlistCount}
                  </span>
                )}
              </Button>
            </Link>

            {/* User Account */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  data-testid="button-user"
                  className="text-charcoal hover:text-warm-beige"
                >
                  <User className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                {isAuthenticated && user ? (
                  <>
                    <div className="px-3 py-2 text-sm">
                      <div className="font-medium text-charcoal">Welcome back!</div>
                      <div className="text-warm-gray truncate">{user.name}</div>
                    </div>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link href="/orders" className="flex items-center w-full">
                        <Package className="h-4 w-4 mr-2" />
                        My Orders
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/wishlist" className="flex items-center w-full">
                        <Heart className="h-4 w-4 mr-2" />
                        Wishlist ({wishlistCount})
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={logout} className="flex items-center w-full text-red-600">
                      <LogOut className="h-4 w-4 mr-2" />
                      Sign Out
                    </DropdownMenuItem>
                  </>
                ) : (
                  <>
                    <DropdownMenuItem asChild>
                      <Link href="/login" className="flex items-center w-full">
                        <LogIn className="h-4 w-4 mr-2" />
                        Sign In
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/signup" className="flex items-center w-full">
                        <User className="h-4 w-4 mr-2" />
                        Create Account
                      </Link>
                    </DropdownMenuItem>
                  </>
                )}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Shopping Cart */}
            <Link href="/cart" data-testid="link-cart">
              <Button
                variant="ghost"
                size="icon"
                className="text-charcoal hover:text-warm-beige relative"
              >
                <ShoppingBag className="h-5 w-5" />
                {itemCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-terracotta text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium">
                    {itemCount}
                  </span>
                )}
              </Button>
            </Link>

            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="lg:hidden text-charcoal"
                  data-testid="button-mobile-menu"
                >
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <SheetHeader>
                  <SheetTitle className="font-serif text-charcoal">Léven</SheetTitle>
                </SheetHeader>
                <nav className="flex flex-col space-y-4 mt-8">
                  {navigation.map((item) => (
                    <Link key={item.name} href={item.href}>
                      <span className="text-charcoal hover:text-warm-beige transition-colors font-medium text-lg">
                        {item.name}
                      </span>
                    </Link>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        {/* Search Bar */}
        {isSearchOpen && (
          <div className="pb-4">
            <div className="max-w-md mx-auto">
              <Input
                type="search"
                placeholder="Search for Jackets, Suits, Shirts..."
                className="w-full"
                data-testid="input-search"
              />
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
