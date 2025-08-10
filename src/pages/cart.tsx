import { useState } from "react";
import { Link } from "wouter";
import { Minus, Plus, Trash2, ShoppingBag, Truck, Shield, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { useCart } from "@/hooks/use-cart";

export default function Cart() {
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const { toast } = useToast();
  const { getCartItems, updateQuantity, removeFromCart, clearCart, getTotalAmount } = useCart();
  
  const cartItems = getCartItems();
  const isLoading = false; // No loading for local storage

  const handleUpdateQuantity = (id: string, quantity: number) => {
    updateQuantity(id, quantity);
  };

  const handleRemoveItem = (id: string) => {
    removeFromCart(id);
    toast({
      title: "Item removed",
      description: "Item has been removed from your cart.",
    });
  };

  const handleClearCart = () => {
    clearCart();
    toast({
      title: "Cart cleared",
      description: "All items have been removed from your cart.",
    });
  };

  const handleCheckout = () => {
    setIsCheckingOut(true);
    // Simulate checkout process
    setTimeout(() => {
      clearCart();
      setIsCheckingOut(false);
      toast({
        title: "Order placed!",
        description: "Thank you for your order. You will receive a confirmation email shortly.",
      });
    }, 2000);
  };

  const subtotal = getTotalAmount();
  const shipping = subtotal > 2000 ? 0 : 200;
  const total = subtotal + shipping;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-8"></div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-4">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="bg-white p-6 rounded-lg">
                    <div className="flex space-x-4">
                      <div className="w-20 h-20 bg-gray-200 rounded"></div>
                      <div className="flex-1 space-y-3">
                        <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                        <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                        <div className="h-6 bg-gray-200 rounded w-1/3"></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="bg-white p-6 rounded-lg h-fit">
                <div className="space-y-4">
                  <div className="h-6 bg-gray-200 rounded"></div>
                  <div className="h-4 bg-gray-200 rounded"></div>
                  <div className="h-4 bg-gray-200 rounded"></div>
                  <div className="h-10 bg-gray-200 rounded"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingBag className="h-12 w-12 text-gray-400" />
            </div>
            <h1 className="text-3xl font-serif font-bold text-charcoal mb-4">Your cart is empty</h1>
            <p className="text-warm-gray text-lg mb-8">
              Looks like you haven't added any items to your cart yet.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/products">
                <Button 
                  size="lg" 
                  className="bg-warm-beige text-white hover:bg-warm-beige/90"
                  data-testid="button-start-shopping"
                >
                  Start Shopping
                </Button>
              </Link>
              <Link href="/">
                <Button 
                  size="lg" 
                  variant="outline"
                  data-testid="button-back-home"
                >
                  Back to Home
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-serif font-bold text-charcoal mb-2">Shopping Cart</h1>
            <p className="text-warm-gray">
              {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} in your cart
            </p>
          </div>
          <Link href="/products">
            <Button variant="outline" data-testid="button-continue-shopping">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Continue Shopping
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Cart Items</CardTitle>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleClearCart}
                  data-testid="button-clear-cart"
                >
                  Clear Cart
                </Button>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y">
                  {cartItems.map((item) => (
                    <div key={item.id} className="p-6" data-testid={`cart-item-${item.id}`}>
                      <div className="flex items-start space-x-4">
                        {/* Product Image */}
                        <img
                          src={item.productImage}
                          alt={item.productName}
                          className="w-32 h-32 object-contain rounded-lg"
                          data-testid={`img-item-${item.id}`}
                        />

                        {/* Product Details */}
                        <div className="flex-1 min-w-0">
                          <h3 className="font-medium text-charcoal" data-testid={`text-item-name-${item.id}`}>
                            {item.productName}
                          </h3>
                          {item.size && (
                            <p className="text-sm text-warm-gray mt-1">Size: {item.size}</p>
                          )}
                          
                          <div className="flex items-center justify-between mt-4">
                            {/* Quantity Controls */}
                            <div className="flex items-center space-x-2">
                              <Button
                                variant="outline"
                                size="icon"
                                className="h-8 w-8"
                                onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                                disabled={item.quantity <= 1}
                                data-testid={`button-decrease-${item.id}`}
                              >
                                <Minus className="h-4 w-4" />
                              </Button>
                              <span className="w-12 text-center font-medium" data-testid={`text-quantity-${item.id}`}>
                                {item.quantity}
                              </span>
                              <Button
                                variant="outline"
                                size="icon"
                                className="h-8 w-8"
                                onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                                data-testid={`button-increase-${item.id}`}
                              >
                                <Plus className="h-4 w-4" />
                              </Button>
                            </div>

                            {/* Price and Remove */}
                            <div className="flex items-center space-x-4">
                              <div className="text-right">
                                <p className="font-semibold text-charcoal" data-testid={`text-item-total-${item.id}`}>
                                  ₹{(parseFloat(item.price.replace(/[₹,]/g, '')) * item.quantity).toLocaleString()}
                                </p>
                                {item.originalPrice && (
                                  <p className="text-sm text-warm-gray line-through">
                                    ₹{(parseFloat(item.originalPrice.replace(/[₹,]/g, '')) * item.quantity).toLocaleString()}
                                  </p>
                                )}
                              </div>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 text-red-500 hover:text-red-700 hover:bg-red-50"
                                onClick={() => handleRemoveItem(item.id)}

                                data-testid={`button-remove-${item.id}`}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-8">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-warm-gray">Subtotal</span>
                  <span className="font-medium" data-testid="text-subtotal">₹{subtotal.toLocaleString()}</span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-warm-gray">Shipping</span>
                  <span className="font-medium" data-testid="text-shipping">
                    {shipping === 0 ? (
                      <Badge variant="secondary" className="text-green-600">Free</Badge>
                    ) : (
                      `₹${shipping}`
                    )}
                  </span>
                </div>

                {subtotal < 2000 && (
                  <div className="text-sm text-warm-gray bg-blue-50 p-3 rounded">
                    Add ₹{(2000 - subtotal).toLocaleString()} more for free shipping!
                  </div>
                )}

                <Separator />

                <div className="flex justify-between text-lg font-semibold">
                  <span>Total</span>
                  <span data-testid="text-total">₹{total.toLocaleString()}</span>
                </div>

                <Button
                  onClick={handleCheckout}
                  disabled={isCheckingOut}
                  className="w-full bg-warm-beige text-white hover:bg-warm-beige/90 h-12"
                  data-testid="button-checkout"
                >
                  {isCheckingOut ? "Processing..." : "Proceed to Checkout"}
                </Button>

                {/* Trust Badges */}
                <div className="pt-4 border-t space-y-3">
                  <div className="flex items-center text-sm text-warm-gray">
                    <Truck className="h-4 w-4 text-warm-beige mr-2" />
                    Free shipping on orders above ₹2000
                  </div>
                  <div className="flex items-center text-sm text-warm-gray">
                    <Shield className="h-4 w-4 text-warm-beige mr-2" />
                    Secure checkout with 128-bit SSL
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
