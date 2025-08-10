import { Link } from "wouter";
import { MapPin, Phone, Mail, Instagram, Facebook, MessageCircle, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Info */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-serif font-bold mb-4">Léven</h3>
            <p className="text-gray-300 mb-6 max-w-md">
              Three generations of authentic textile craftsmanship, bringing you premium sarees and suits directly from our looms to your wardrobe.
            </p>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="text-gray-300 hover:text-warm-beige transition-colors"
                data-testid="link-instagram"
              >
                <Instagram className="h-6 w-6" />
              </a>
              <a 
                href="#" 
                className="text-gray-300 hover:text-warm-beige transition-colors"
                data-testid="link-facebook"
              >
                <Facebook className="h-6 w-6" />
              </a>
              <a 
                href="#" 
                className="text-gray-300 hover:text-warm-beige transition-colors"
                data-testid="link-whatsapp"
              >
                <MessageCircle className="h-6 w-6" />
              </a>
              <a 
                href="#" 
                className="text-gray-300 hover:text-warm-beige transition-colors"
                data-testid="link-youtube"
              >
                <Youtube className="h-6 w-6" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/products?category=Suits">
                  <span className="text-gray-300 hover:text-warm-beige transition-colors">Suits</span>
                </Link>
              </li>
              <li>
                <Link href="/products?category=Shirts">
                  <span className="text-gray-300 hover:text-warm-beige transition-colors">Shirts</span>
                </Link>
              </li>
              <li>
                <Link href="/products">
                  <span className="text-gray-300 hover:text-warm-beige transition-colors">Jackets</span>
                </Link>
              </li>
              <li>
                <Link href="/products">
                  <span className="text-gray-300 hover:text-warm-beige transition-colors">Trousers</span>
                </Link>
              </li>
              <li>
                <Link href="/contact">
                  <span className="text-gray-300 hover:text-warm-beige transition-colors">Custom Orders</span>
                </Link>
              </li>
            </ul>
          </div>
          {/* Customer Care */}
          <div>
            <h4 className="font-semibold mb-4">Customer Care</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-300 hover:text-warm-beige transition-colors">Size Guide</a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-warm-beige transition-colors">Return Policy</a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-warm-beige transition-colors">Shipping Info</a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-warm-beige transition-colors">Care Instructions</a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-warm-beige transition-colors">FAQ</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Contact Info */}
        <div className="border-t border-gray-700 mt-12 pt-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center">
              <MapPin className="h-5 w-5 text-warm-beige mr-3" />
              <div>
                <p className="font-medium">Our Workshop</p>
                <p className="text-gray-300 text-sm">Textile Hub, Surat, Gujarat</p>
              </div>
            </div>
            <div className="flex items-center">
              <Phone className="h-5 w-5 text-warm-beige mr-3" />
              <div>
                <p className="font-medium">Call Us</p>
                <p className="text-gray-300 text-sm">+91 0000 00000</p>
              </div>
            </div>
            <div className="flex items-center">
              <Mail className="h-5 w-5 text-warm-beige mr-3" />
              <div>
                <p className="font-medium">Email Us</p>
                <p className="text-gray-300 text-sm">hello@leven.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-300 text-sm">© 2024 Léven. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-300 text-sm hover:text-warm-beige transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-300 text-sm hover:text-warm-beige transition-colors">Terms of Service</a>
            <a href="#" className="text-gray-300 text-sm hover:text-warm-beige transition-colors">Refund Policy</a>
          </div>
        </div>
      </div>

      {/* WhatsApp Float Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <button 
          className="bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-colors"
          data-testid="button-whatsapp"
          onClick={() => {
            const message = "Hi, I need help with my order.";
            const whatsappNumber = "919876543210";
            const encodedMessage = encodeURIComponent(message);
            window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, '_blank');
          }}
        >
          <MessageCircle className="h-6 w-6" />
        </button>
      </div>
    </footer>
  );
}
