import { useState } from "react";
import { MapPin, Phone, Mail, Clock, MessageCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));

    toast({
      title: "Message sent!",
      description: "Thank you for contacting us. We'll get back to you within 24 hours.",
    });

    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: ""
    });
    setIsSubmitting(false);
  };

  const handleWhatsAppClick = () => {
    const message = "Hi, I need help with my order.";
    const whatsappNumber = "919876543210";
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, '_blank');
  };

  const contactInfo = [
    {
      icon: <MapPin className="h-6 w-6 text-warm-beige" />,
      title: "Our Workshop",
      details: ["Textile Hub", "Surat, Gujarat 395007", "India"],
      action: null
    },
    {
      icon: <Phone className="h-6 w-6 text-warm-beige" />,
      title: "Call Us",
      details: ["+91 98765 43210", "Mon-Sat: 9:00 AM - 7:00 PM"],
      action: () => window.open('tel:+919876543210')
    },
    {
      icon: <Mail className="h-6 w-6 text-warm-beige" />,
      title: "Email Us",
      details: ["hello@Léven.com", "orders@Léven.com"],
      action: () => window.open('mailto:hello@Léven.com')
    },
    {
      icon: <MessageCircle className="h-6 w-6 text-warm-beige" />,
      title: "WhatsApp Support",
      details: ["Quick responses", "Order tracking & support"],
      action: handleWhatsAppClick
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="py-16 bg-charcoal text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6">Get In Touch</h1>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <h2 className="text-2xl font-serif font-bold text-charcoal mb-6">Contact Information</h2>
              <p className="text-warm-gray mb-8">
                Have questions about our products, orders, or custom requirements? 
                We're here to help you find the perfect textile solutions.
              </p>

              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <Card 
                    key={index} 
                    className={`hover:shadow-lg transition-shadow ${info.action ? 'cursor-pointer' : ''}`}
                    onClick={info.action || undefined}
                    data-testid={`contact-info-${index}`}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0">
                          {info.icon}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-lg font-semibold text-charcoal mb-2">{info.title}</h3>
                          {info.details.map((detail, detailIndex) => (
                            <p key={detailIndex} className="text-warm-gray text-sm mb-1">
                              {detail}
                            </p>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Business Hours */}
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Clock className="h-5 w-5 text-warm-beige mr-2" />
                    Business Hours
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-warm-gray">Monday - Friday</span>
                      <span className="text-charcoal">9:00 AM - 7:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-warm-gray">Saturday</span>
                      <span className="text-charcoal">9:00 AM - 5:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-warm-gray">Sunday</span>
                      <span className="text-charcoal">Closed</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl font-serif text-charcoal">Send us a Message</CardTitle>
                <p className="text-warm-gray">
                  Fill out the form below and we'll get back to you within 24 hours.
                </p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-charcoal mb-2">
                        Full Name *
                      </label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Enter your full name"
                        data-testid="input-contact-name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-charcoal mb-2">
                        Email Address *
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="Enter your email"
                        data-testid="input-contact-email"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-charcoal mb-2">
                        Phone Number
                      </label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="Enter your phone number"
                        data-testid="input-contact-phone"
                      />
                    </div>
                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium text-charcoal mb-2">
                        Subject *
                      </label>
                      <Input
                        id="subject"
                        name="subject"
                        type="text"
                        required
                        value={formData.subject}
                        onChange={handleInputChange}
                        placeholder="What is this regarding?"
                        data-testid="input-contact-subject"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-charcoal mb-2">
                      Message *
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      rows={6}
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Please describe your inquiry in detail..."
                      data-testid="textarea-contact-message"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 bg-warm-beige text-white hover:bg-warm-beige/90"
                      data-testid="button-send-message"
                    >
                      <Send className="h-4 w-4 mr-2" />
                      {isSubmitting ? "Sending..." : "Send Message"}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleWhatsAppClick}
                      className="flex-1 border-green-500 text-green-600 hover:bg-green-50"
                      data-testid="button-whatsapp-contact"
                    >
                      <MessageCircle className="h-4 w-4 mr-2" />
                      Chat on WhatsApp
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>

            {/* FAQ Section */}
            <Card className="mt-8">
              <CardHeader>
                <CardTitle className="text-xl font-serif text-charcoal">Frequently Asked Questions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold text-charcoal mb-2">Do you offer custom sizing?</h3>
                    <p className="text-warm-gray text-sm">
                      Yes! We offer custom sizing for most of our products. Please contact us with your measurements and we'll create a perfect fit for you.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-charcoal mb-2">What is your return policy?</h3>
                    <p className="text-warm-gray text-sm">
                      We offer a 15-day return policy for unused items in original condition. Custom-made items may have different return conditions.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-charcoal mb-2">How long does shipping take?</h3>
                    <p className="text-warm-gray text-sm">
                      Standard shipping takes 5-7 business days within India. Express shipping (2-3 days) is available for most locations.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-charcoal mb-2">Do you ship internationally?</h3>
                    <p className="text-warm-gray text-sm">
                      Currently, we ship within India only. We're working on expanding to international markets soon.
                    </p>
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
