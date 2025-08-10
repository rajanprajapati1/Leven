import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Heart, ShoppingBag, Trash2, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { useWishlist } from "@/hooks/use-wishlist";
import { useCart } from "@/hooks/use-cart";
import  { Product } from "@/shared/schema";
import { ProductList } from "@/data/Productlist";
import { getFirstImage } from "@/lib/utils";



export default function Wishlist() {
  const [products, setProducts] = useState<Product[]>([]);
  const { items, removeFromWishlist, clearWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { toast } = useToast();

  useEffect(() => {
    // Load wishlist products - in a real app this would be an API call
    const wishlistProducts = items.map(item => 
      ProductList?.find(p => p?.slug === item?.productId)
    ).filter(Boolean) as Product[];
    
    setProducts(wishlistProducts);
  }, [items]);

  const handleRemoveFromWishlist = (productId: string) => {
    removeFromWishlist(productId);
    toast({
      title: "Removed from wishlist",
      description: "Item has been removed from your wishlist.",
    });
  };

  const handleMoveToCart = (product: Product) => {
    const cartProduct = {
      id: product.slug, // Use slug as ID if that's your identifier
      name: product.name || '',
      images: [getFirstImage(product)],
      price: product.price || '0',
      originalPrice: product.originalPrice,
      color: product.color,
      fabric: product.fabric
    };
    addToCart(cartProduct, 1, product?.sizes[0]);
    removeFromWishlist(product.slug);
    toast({
      title: "Moved to cart",
      description: `${product.name} has been added to your cart.`,
    });
  };

  const handleClearWishlist = () => {
    clearWishlist();
    toast({
      title: "Wishlist cleared",
      description: "All items have been removed from your wishlist.",
    });
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <Link href="/" className="inline-flex items-center text-terracotta hover:text-terracotta/80 mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Link>
            <h1 className="text-3xl font-serif font-bold text-charcoal mb-4">My Wishlist</h1>
          </div>

          <div className="text-center py-16">
            <Heart className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h2 className="text-2xl font-serif text-charcoal mb-2">Your wishlist is empty</h2>
            <p className="text-warm-gray mb-6">Save your favorite items to view them here</p>
            <Button asChild className="bg-terracotta hover:bg-terracotta/90">
              <Link href="/products">Start Shopping</Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <Link href="/" className="inline-flex items-center text-terracotta hover:text-terracotta/80 mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Link>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-serif font-bold text-charcoal mb-2">My Wishlist</h1>
              <p className="text-warm-gray">{items.length} item{items.length !== 1 ? 's' : ''} saved</p>
            </div>
            <Button 
              variant="outline" 
              onClick={handleClearWishlist}
              className="text-red-600 border-red-600 hover:bg-red-50"
              data-testid="button-clear-wishlist"
            >
              Clear Wishlist
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <Card key={product.slug} className="group hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <div className="relative">
                  <img
                    src={getFirstImage(product)}
                    alt={product?.name}
                    className="w-full object-cover rounded-t-lg"
                    data-testid={`img-product-${product?.slug}`}
                  />
                  {product?.originalPrice && (
                    <Badge className="absolute top-3 left-3 bg-red-500">
                      {Math.round(((parseFloat(product?.originalPrice.replace(/[₹,]/g, '')) - parseFloat(product?.price.replace(/[₹,]/g, ''))) / parseFloat(product?.originalPrice.replace(/[₹,]/g, ''))) * 100)}% OFF
                    </Badge>
                  )}
                  <Button
                    size="icon"
                    variant="secondary"
                    className="absolute top-3 right-3 h-8 w-8"
                    onClick={() => handleRemoveFromWishlist(product?.slug)}
                    data-testid={`button-remove-wishlist-${product?.slug}`}
                  >
                    <Trash2 className="h-4 w-4 text-red-600" />
                  </Button>
                </div>

                <div className="p-4">
                  <h3 className="font-serif font-medium text-charcoal mb-2 line-clamp-2" data-testid={`text-name-${product.slug}`}>
                    {product.name}
                  </h3>
                  
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-lg font-bold text-charcoal" data-testid={`text-price-${product.slug}`}>
                      {product.price}
                    </span>
                    {product.originalPrice && (
                      <span className="text-sm text-gray-500 line-through">
                        {product.originalPrice}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-2">
                    <Button
                      onClick={() => handleMoveToCart(product)}
                      className="bg-terracotta hover:bg-terracotta/90 flex items-center gap-2"
                      data-testid={`button-move-to-cart-${product.slug}`}
                    >
                      <ShoppingBag className="h-4 w-4" />
                      Move to Cart
                    </Button>
                    
                    <Button variant="outline" asChild>
                      <Link href={`/products/${product.slug}`}>
                        View Details
                      </Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}