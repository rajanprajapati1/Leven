import { useState } from "react";
import { useRoute } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Star, Heart, Share2, ShoppingBag, Truck, RefreshCw, Shield, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useCart } from "@/hooks/use-cart";
import { useWishlist } from "@/hooks/use-wishlist";
import { Product } from "@/shared/schema";
import { ProductList } from "@/data/Productlist"; // your static array
import ProductCard from "@/components/product-card";
import { getFirstImage } from "@/lib/utils";

export default function ProductDetail() {
  const [, params] = useRoute("/products/:slug");
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [quantity, setQuantity] = useState(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const pd = ProductList?.find((p) => p?.slug === params?.slug);
  const RealtedProduct = ProductList?.slice(0, 8)
  const [brokenImages, setBrokenImages] = useState<number[]>([]);


  const { toast } = useToast();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const { addToCart } = useCart();
  
  const { data: product, isLoading } = useQuery<Product>({
    queryKey: [`/api/products/${params?.slug}`],
    enabled: !!params?.slug,
    initialData: pd
  });

  const isLiked = product ? isInWishlist(product.slug) : false;

  const handleAddToCart = () => {
    if (!product) return;

    if (product.sizes && product.sizes.length > 1 && !selectedSize) {
      toast({
        title: "Please select a size",
        description: "Size selection is required for this product.",
        variant: "destructive",
      });
      return;
    }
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
    toast({
      title: "Added to cart",
      description: `${product.name} has been added to your cart.`,
    });
  };

  const handleToggleWishlist = () => {
    if (!product) return;

    if (isLiked) {
      removeFromWishlist(product?.slug);
      toast({
        title: "Removed from wishlist",
        description: `${product.name} has been removed from your wishlist.`,
      });
    } else {
      addToWishlist(product?.slug);
      toast({
        title: "Added to wishlist",
        description: `${product.name} has been added to your wishlist.`,
      });
    }
  };


  const imagesArray =
    typeof product?.images === "string"
      ? JSON.parse(product?.images.replace(/'/g, '"'))
      : product?.images;


  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="w-full h-96 bg-gray-200 animate-pulse rounded-lg"></div>
              <div className="flex gap-2">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="w-20 h-20 bg-gray-200 animate-pulse rounded"></div>
                ))}
              </div>
            </div>
            <div className="space-y-6">
              <div className="h-8 bg-gray-200 animate-pulse rounded"></div>
              <div className="h-4 bg-gray-200 animate-pulse rounded w-3/4"></div>
              <div className="h-12 bg-gray-200 animate-pulse rounded w-1/2"></div>
              <div className="h-40 bg-gray-200 animate-pulse rounded"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-charcoal mb-2">Product not found</h1>
          <p className="text-warm-gray">The product you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  const discountPercentage = product.originalPrice
    ? Math.round(((parseFloat(product.originalPrice) - parseFloat(product.price)) / parseFloat(product.originalPrice)) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="relative overflow-hidden rounded-lg bg-white">
              <img
                src={imagesArray[selectedImageIndex]}
                alt={product.name}
                className="w-full h-full object-cover"
                data-testid="img-product-main"
              />

              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {product.isBestseller && (
                  <Badge className="bg-terracotta text-white">Bestseller</Badge>
                )}
                {product.isNew && (
                  <Badge className="bg-blush-pink text-white">New</Badge>
                )}
                {discountPercentage > 0 && (
                  <Badge className="bg-green-600 text-white">{discountPercentage}% OFF</Badge>
                )}
              </div>

              {/* Action Buttons */}
              <div className="absolute top-4 right-4 flex gap-2">
                <Button
                  variant="secondary"
                  size="icon"
                  onClick={handleToggleWishlist}
                  data-testid="button-like-product"
                >
                  <Heart className={`h-4 w-4 ${isLiked ? 'fill-current text-red-500' : ''}`} />
                </Button>
                <Button variant="secondary" size="icon" data-testid="button-share-product">
                  <Share2 className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Thumbnail Images */}
            {product.images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto">
                {imagesArray?.map((image: string, index: number) => {
                  if (brokenImages.includes(index)) return null; // skip broken ones

                  return (
                    <button
                      key={index}
                      onClick={() => setSelectedImageIndex(index)}
                      className={`flex-shrink-0 w-20 h-20 rounded overflow-hidden border-2 ${selectedImageIndex === index ? "border-warm-beige" : "border-gray-200"
                        }`}
                      data-testid={`button-thumbnail-${index}`}
                    >
                      <img
                        src={image}
                        alt={`${product.name} ${index + 1}`}
                        className="w-full h-full object-cover"
                        onError={() =>
                          setBrokenImages((prev) => [...prev, index]) // mark as broken
                        }
                      />
                    </button>
                  );
                })}
              </div>
            )}

          </div>

          {/* Product Details */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-serif font-bold text-charcoal mb-2" data-testid="text-product-title">
                {product.name}
              </h1>

              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center">
                  <div className="flex text-yellow-400 mr-2">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${i < Math.floor(parseFloat(product.rating || "0")) ? 'fill-current' : ''}`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-warm-gray">
                    {product.rating} ({product.reviewCount} reviews)
                  </span>
                </div>
                <span className="text-sm text-warm-gray">SKU: {product.sku}</span>
              </div>

              <div className="flex items-center gap-4 mb-6">
                <span className="text-3xl font-bold text-charcoal" data-testid="text-product-price">
                  ₹{parseFloat(product.price).toLocaleString()}
                </span>
                {product.originalPrice && (
                  <span className="text-xl text-warm-gray line-through">
                    ₹{parseFloat(product.originalPrice).toLocaleString()}
                  </span>
                )}
                {discountPercentage > 0 && (
                  <Badge className="bg-green-600 text-white">Save {discountPercentage}%</Badge>
                )}
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-4">
              <div className="flex gap-2 flex-wrap">
                {product.fabric && (
                  <Badge variant="outline">{product.fabric}</Badge>
                )}
                {product.occasion && (
                  <Badge variant="outline">{product.occasion}</Badge>
                )}
                {product.color && (
                  <Badge variant="outline">{product.color}</Badge>
                )}
              </div>

              <p className="text-warm-gray leading-relaxed" data-testid="text-product-description">
                {product.description}
              </p>
            </div>

            {/* Size Selection */}
            {product.sizes && product.sizes.length > 1 && (
              <div>
                <label className="block text-sm font-medium text-charcoal mb-2">
                  Size *
                </label>
                <Select value={selectedSize} onValueChange={setSelectedSize}>
                  <SelectTrigger className="w-full" data-testid="select-product-size">
                    <SelectValue placeholder="Select size" />
                  </SelectTrigger>
                  <SelectContent>
                    {product && product?.sizes?.map((size: any) => (
                      <SelectItem key={size} value={size}>
                        {size}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            {/* Quantity Selection */}
            <div>
              <label className="block text-sm font-medium text-charcoal mb-2">
                Quantity
              </label>
              <Select value={quantity.toString()} onValueChange={(value) => setQuantity(parseInt(value))}>
                <SelectTrigger className="w-32" data-testid="select-product-quantity">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Array.from({ length: 10 }, (_, i) => i + 1).map((num) => (
                    <SelectItem key={num} value={num.toString()}>
                      {num}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Add to Cart */}
            <div className="space-y-3">
              <Button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className="w-full bg-warm-beige text-white hover:bg-warm-beige/90 h-12 text-lg"
                data-testid="button-add-to-cart-detail"
              >
                <ShoppingBag className="h-5 w-5 mr-2" />
                {product.inStock ? "Add to Cart" : "Out of Stock"}
              </Button>

              {!product.inStock && (
                <p className="text-red-600 text-sm text-center">
                  This item is currently out of stock
                </p>
              )}
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t">
              <div className="flex items-center gap-2">
                <Truck className="h-5 w-5 text-warm-beige" />
                <div>
                  <p className="font-medium text-sm">Free Shipping</p>
                  <p className="text-xs text-warm-gray">On orders above ₹2000</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <RefreshCw className="h-5 w-5 text-warm-beige" />
                <div>
                  <p className="font-medium text-sm">Easy Returns</p>
                  <p className="text-xs text-warm-gray">15 days return policy</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-warm-beige" />
                <div>
                  <p className="font-medium text-sm">Secure Payment</p>
                  <p className="text-xs text-warm-gray">100% secure checkout</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className="mt-16">
          <Tabs defaultValue="details" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="details">Product Details</TabsTrigger>
              <TabsTrigger value="care">Care Instructions</TabsTrigger>
              <TabsTrigger value="manufacturing">From Manufacturer</TabsTrigger>
            </TabsList>

            <TabsContent value="details" className="mt-8">
              <Card>
                <CardContent className="pt-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="font-semibold text-charcoal mb-4">Specifications</h3>
                      <div className="space-y-2">
                        {product?.fabric && (
                          <div className="flex justify-between">
                            <span className="text-warm-gray">Fabric:</span>
                            <span className="text-charcoal">{product?.fabric}</span>
                          </div>
                        )}
                        {product?.color && (
                          <div className="flex justify-between">
                            <span className="text-warm-gray">Color:</span>
                            <span className="text-charcoal">{product?.color}</span>
                          </div>
                        )}
                        {product?.occasion && (
                          <div className="flex justify-between">
                            <span className="text-warm-gray">Occasion:</span>
                            <span className="text-charcoal">{product?.occasion}</span>
                          </div>
                        )}
                        {product?.fit && (
                          <div className="flex justify-between">
                            <span className="text-warm-gray">Fit:</span>
                            <span className="text-charcoal">{product?.fit}</span>
                          </div>
                        )}
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-charcoal mb-4">Size Guide</h3>
                      <p className="text-warm-gray text-sm">
                        Our products follow standard sizing. For custom measurements,
                        please contact our customer support team.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="care" className="mt-8">
              <Card>
                <CardContent className="pt-6">
                  <h3 className="font-semibold text-charcoal mb-4">Care Instructions</h3>
                  <div className="space-y-3">
                    {product.washCare ? (
                      <p className="text-warm-gray">{product.washCare}</p>
                    ) : (
                      <div className="space-y-2">
                        <div className="flex items-start gap-2">
                          <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                          <span className="text-sm">Dry clean recommended for best results</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                          <span className="text-sm">Store in a cool, dry place</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                          <span className="text-sm">Iron on medium heat if needed</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                          <span className="text-sm">Avoid direct sunlight for extended periods</span>
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="manufacturing" className="mt-8">
              <Card>
                <CardContent className="pt-6">
                  <h3 className="font-semibold text-charcoal mb-4">From the Manufacturer</h3>
                  <div className="space-y-4">
                    <p className="text-warm-gray leading-relaxed">
                      This piece is crafted in our family-owned textile unit in Gujarat, where three generations
                      of expertise come together to create authentic traditional wear. Each product undergoes
                      rigorous quality checks to ensure you receive only the finest textiles.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-warm-beige mt-0.5" />
                        <span className="text-sm">Handpicked premium materials</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-warm-beige mt-0.5" />
                        <span className="text-sm">Traditional craftsmanship techniques</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-warm-beige mt-0.5" />
                        <span className="text-sm">Quality assured at every step</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-warm-beige mt-0.5" />
                        <span className="text-sm">Direct from manufacturer pricing</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            <div className="text-left py-8">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-charcoal mb-0">Related Products</h2>
              <p className="text-warm-gray text-lg">Loved by customers nationwide</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {RealtedProduct?.map((product) => (
                <ProductCard key={product?.slug} product={product} />
              ))}
            </div>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
