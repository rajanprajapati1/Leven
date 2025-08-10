import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Package, Truck, CheckCircle, Clock, ArrowLeft, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useOrders, Order } from "@/hooks/use-orders";
import { useAuth } from "@/hooks/use-auth";
import { useCart } from "@/hooks/use-cart";
import { format } from "date-fns";

const statusConfig = {
  Processing: { icon: Clock, color: "bg-yellow-500", text: "Processing" },
  Confirmed: { icon: CheckCircle, color: "bg-blue-500", text: "Confirmed" },
  Shipped: { icon: Truck, color: "bg-orange-500", text: "Shipped" },
  Delivered: { icon: Package, color: "bg-green-500", text: "Delivered" },
  Cancelled: { icon: CheckCircle, color: "bg-red-500", text: "Cancelled" },
};

export default function Orders() {
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const { getOrders } = useOrders();
  const { user } = useAuth();
  const { sessionId } = useCart();
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    const userOrders = getOrders(user?.id, sessionId);
    setOrders(userOrders.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
  }, [user, sessionId, getOrders]);

  const handleViewOrder = (order: Order) => {
    setSelectedOrder(order);
  };

  const OrderCard = ({ order }: { order: Order }) => {
    const StatusIcon = statusConfig[order.status].icon;
    
    return (
      <Card className="hover:shadow-lg transition-shadow">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-serif">Order #{order.id}</CardTitle>
            <Badge className={`${statusConfig[order.status].color} text-white`}>
              <StatusIcon className="h-3 w-3 mr-1" />
              {statusConfig[order.status].text}
            </Badge>
          </div>
          <p className="text-sm text-gray-600">
            Ordered on {format(new Date(order.createdAt), 'MMM dd, yyyy')}
          </p>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Total Amount</span>
              <span className="font-semibold">₹{order.totalAmount.toLocaleString()}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Items</span>
              <span className="text-sm">{order.items.length} item{order.items.length !== 1 ? 's' : ''}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Payment</span>
              <span className="text-sm">{order.paymentMethod}</span>
            </div>
            
            <Separator />
            
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => handleViewOrder(order)}
                className="flex items-center gap-1"
                data-testid={`button-view-order-${order.id}`}
              >
                <Eye className="h-3 w-3" />
                View Details
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  const OrderDetails = ({ order }: { order: Order }) => {
    const StatusIcon = statusConfig[order.status].icon;
    
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-2 mb-4">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => setSelectedOrder(null)}
            className="p-0 h-auto"
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h2 className="text-2xl font-serif font-bold">Order Details</h2>
        </div>
        
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-xl font-serif">Order #{order.id}</CardTitle>
                <p className="text-gray-600">
                  Placed on {format(new Date(order.createdAt), 'MMMM dd, yyyy')} at {format(new Date(order.createdAt), 'h:mm a')}
                </p>
              </div>
              <Badge className={`${statusConfig[order.status].color} text-white text-sm px-3 py-1`}>
                <StatusIcon className="h-4 w-4 mr-2" />
                {statusConfig[order.status].text}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Order Items */}
            <div>
              <h3 className="font-medium mb-3">Order Items</h3>
              <div className="space-y-3">
                {order.items.map((item, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <img
                      src={item.productImage}
                      alt={item.productName}
                      className="w-16 h-16 object-cover rounded"
                    />
                    <div className="flex-1">
                      <h4 className="font-medium">{item.productName}</h4>
                      <div className="text-sm text-gray-600 space-y-1">
                        {item.size && <p>Size: {item.size}</p>}
                        {item.color && <p>Color: {item.color}</p>}
                        <p>Quantity: {item.quantity}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">{item.price}</p>
                      {item.originalPrice && (
                        <p className="text-sm text-gray-500 line-through">{item.originalPrice}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Separator />

            {/* Shipping Address */}
            <div>
              <h3 className="font-medium mb-3">Shipping Address</h3>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="font-medium">{order.shippingAddress.name}</p>
                <p className="text-gray-600">{order.shippingAddress.phone}</p>
                <p className="text-gray-600 mt-2">
                  {order.shippingAddress.address}<br />
                  {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}
                </p>
              </div>
            </div>

            <Separator />

            {/* Order Summary */}
            <div>
              <h3 className="font-medium mb-3">Order Summary</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span>₹{order.subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span>{order.shipping > 0 ? `₹${order.shipping}` : 'Free'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tax</span>
                  <span>₹{order.tax.toLocaleString()}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-semibold text-lg">
                  <span>Total</span>
                  <span>₹{order.totalAmount.toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* Estimated Delivery */}
            {order.status !== 'Delivered' && order.status !== 'Cancelled' && (
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-medium text-blue-900 mb-1">Estimated Delivery</h3>
                <p className="text-blue-700">
                  {format(new Date(order.estimatedDelivery), 'MMMM dd, yyyy')}
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    );
  };

  if (selectedOrder) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <OrderDetails order={selectedOrder} />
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
          <h1 className="text-3xl font-serif font-bold text-charcoal mb-2">My Orders</h1>
          <p className="text-warm-gray">Track and manage your orders</p>
        </div>

        {orders.length === 0 ? (
          <div className="text-center py-16">
            <Package className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h2 className="text-2xl font-serif text-charcoal mb-2">No orders yet</h2>
            <p className="text-warm-gray mb-6">When you place orders, they will appear here</p>
            <Button asChild className="bg-terracotta hover:bg-terracotta/90">
              <Link href="/products">Start Shopping</Link>
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {orders.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}