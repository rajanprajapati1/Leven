import { MouseEvent } from "react";
import { Link } from "wouter";
import { Heart, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { useCart } from "@/hooks/use-cart";
import { useMutation } from "@tanstack/react-query";
import { Product } from "@/shared/schema";
import { getFirstImage } from "@/lib/utils";
import { useWishlist } from "@/hooks/use-wishlist";

interface ProductCardProps {
  product: Product | null | undefined;
}


export default function ProductCard({ product }: ProductCardProps) {
  if (!product) return null; // prevent rendering broken card

  const { toast } = useToast();
  const   { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const { addToCart ,isInCart } = useCart();

  

const handleToggleWishlist = () => {
  if (!product) return;

  if (isInWishlist(product.slug)) {
    removeFromWishlist(product.slug);
    toast({
      title: "Removed from wishlist",
      description: `${product.name} has been removed from your wishlist.`,
    });
  } else {
    addToWishlist(product.slug);  
    toast({
      title: "Added to wishlist",
      description: `${product.name} has been added to your wishlist.`,
    });
  }
};


  const addToCartMutation = useMutation({
    mutationFn: async () => {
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
    },
    onSuccess: () => {
      // incrementCount();
      toast({
        title: "Added to cart",
        description: `${product.name || "Product"} has been added to your cart.`,
      });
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
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to add item to cart. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleAddToCart = (e: MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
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
    addToCartMutation.mutate();
  };

  const discountPercentage =
    product.originalPrice && product.price
      ? Math.round(
          ((parseFloat(product.originalPrice) - parseFloat(product.price)) /
            parseFloat(product.originalPrice)) *
            100
        )
      : 0;

  return (
      <div
        className="bg-white rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300 group"
        data-testid={`product-card-${product?.slug}`}
      >
        {/* Image */}
        <div className="relative overflow-hidden rounded-t-lg">

          <img
            src={getFirstImage(product)}
            alt={product.slug || "product"}
            onError={(e) => {
              e.currentTarget.src =
                "https://static.vecteezy.com/system/resources/thumbnails/004/141/669/small_2x/no-photo-or-blank-image-icon-loading-images-or-missing-image-mark-image-not-available-or-image-coming-soon-sign-simple-nature-silhouette-in-frame-isolated-illustration-vector.jpg";
            }}
            className="w-full h-full object-cover min-h-[429px] group-hover:scale-105 transition-transform duration-500"
          />

          {/* Badges */}
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            {product?.isBestseller && (
              <Badge className="bg-terracotta text-white">Bestseller</Badge>
            )}
            {product?.isNew && (
              <Badge className="bg-blush-pink text-white">New</Badge>
            )}
            {discountPercentage > 0 && (
              <Badge className="bg-green-600 text-white">
                {discountPercentage}% OFF
              </Badge>
            )}
          </div>

          {/* Like */}
          <button
            onClick={handleToggleWishlist}
            className="absolute top-4 right-4 text-white hover:text-red-400 transition-colors"
            data-testid={`button-like-${product.slug}`}
          >
            <Heart
              className={`h-5 w-5 ${isInWishlist(product?.slug) ? "fill-current text-red-400" : ""}`}
            />
          </button>
        </div>

          <Link href={`/products/${product.slug}`}>
        {/* Content */}
        <div className="p-4">
          {/* Title (one line ellipsis) */}
          <h3
            className="font-medium text-charcoal mb-2 truncate"
            data-testid={`text-product-name-${product.slug}`}
          >
            {product.name?.trim() || "Untitled"}
          </h3>

          {/* Description (max 2 lines) */}
          <p className="text-sm text-warm-gray mb-2 line-clamp-2">
            {product.description?.trim() || "No description available."}
          </p>

          {/* Price & Rating */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2">
              <span
                className="text-lg font-semibold text-charcoal"
                data-testid={`text-price-${product.slug}`}
              >
                ₹
                {product.price
                  ? parseFloat(product.price).toLocaleString()
                  : "0"}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-warm-gray line-through">
                  ₹{parseFloat(product.originalPrice).toLocaleString()}
                </span>
              )}
            </div>
            <div className="flex items-center text-sm text-warm-gray">
              <Star className="h-4 w-4 text-yellow-400 mr-1 fill-current" />
              <span>{product?.rating ?? "0"}</span>
              <span className="ml-1">
                ({product?.reviewCount ?? Math.floor(Math.random() * 10)})
              </span>
            </div>
          </div>

          {/* Add to Cart */}
          <Button
            onClick={handleAddToCart}
            disabled={!product.inStock || addToCartMutation.isPending}
            className="w-full bg-warm-beige text-white hover:bg-warm-beige/90"
            data-testid={`button-add-to-cart-${product.slug}`}
          >
            {isInCart(product.slug , product?.sizes[0])
              ? "In Cart"
              : product.inStock
              ? "Add to Cart"
              : "Out of Stock"}
          </Button>
        </div>
    </Link>

      </div>
  );
}
