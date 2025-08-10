import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface OrderItem {
  productId: string;
  productName: string;
  productImage: string;
  price: string;
  originalPrice?: string;
  quantity: number;
  size?: string;
  color?: string;
}

export interface Order {
  id: string;
  userId?: string;
  sessionId: string;
  items: OrderItem[];
  totalAmount: number;
  subtotal: number;
  shipping: number;
  tax: number;
  status: 'Processing' | 'Confirmed' | 'Shipped' | 'Delivered' | 'Cancelled';
  shippingAddress: {
    name: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
  };
  paymentMethod: 'COD' | 'Online';
  createdAt: string;
  updatedAt: string;
  estimatedDelivery: string;
}

interface OrdersState {
  orders: Order[];
  createOrder: (orderData: Omit<Order, 'id' | 'createdAt' | 'updatedAt' | 'estimatedDelivery'>) => string;
  getOrders: (userId?: string, sessionId?: string) => Order[];
  getOrderById: (orderId: string) => Order | undefined;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  getOrdersCount: (userId?: string, sessionId?: string) => number;
}

function generateOrderId(): string {
  const timestamp = Date.now().toString();
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `AKT${timestamp.slice(-6)}${random}`;
}

function calculateEstimatedDelivery(): string {
  const deliveryDate = new Date();
  deliveryDate.setDate(deliveryDate.getDate() + 7); // 7 days from now
  return deliveryDate.toISOString();
}

export const useOrders = create<OrdersState>()(
  persist(
    (set, get) => ({
      orders: [],

      createOrder: (orderData) => {
        const orderId = generateOrderId();
        const now = new Date().toISOString();
        const estimatedDelivery = calculateEstimatedDelivery();
        
        const newOrder: Order = {
          ...orderData,
          id: orderId,
          status: 'Processing',
          createdAt: now,
          updatedAt: now,
          estimatedDelivery,
        };
        
        set({ orders: [...get().orders, newOrder] });
        
        // Simulate status updates over time
        setTimeout(() => {
          get().updateOrderStatus(orderId, 'Confirmed');
        }, 30000); // 30 seconds
        
        setTimeout(() => {
          get().updateOrderStatus(orderId, 'Shipped');
        }, 120000); // 2 minutes
        
        return orderId;
      },

      getOrders: (userId, sessionId) => {
        const orders = get().orders;
        if (userId) {
          return orders.filter(order => order.userId === userId);
        }
        if (sessionId) {
          return orders.filter(order => order.sessionId === sessionId);
        }
        return orders;
      },

      getOrderById: (orderId) => {
        return get().orders.find(order => order.id === orderId);
      },

      updateOrderStatus: (orderId, status) => {
        const orders = get().orders;
        const orderIndex = orders.findIndex(order => order.id === orderId);
        
        if (orderIndex >= 0) {
          const updatedOrder = {
            ...orders[orderIndex],
            status,
            updatedAt: new Date().toISOString(),
          };
          
          const updatedOrders = [...orders];
          updatedOrders[orderIndex] = updatedOrder;
          
          set({ orders: updatedOrders });
        }
      },

      getOrdersCount: (userId, sessionId) => {
        return get().getOrders(userId, sessionId).length;
      },
    }),
    {
      name: 'akriti_orders',
    }
  )
);