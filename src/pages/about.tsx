import { CheckCircle, Users, Award, Leaf, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";

export default function About() {
  const milestones = [
    {
      year: "1965",
      title: "Our Humble Start",
      description: "Opened our first tailoring unit in Gujarat, crafting bespoke suits for local gentlemen."
    },
    {
      year: "1985",
      title: "Modern Tailoring",
      description: "Introduced contemporary cuts and premium imported fabrics, blending tradition with modern style."
    },
    {
      year: "2005",
      title: "Brand Recognition",
      description: "Became a trusted name for premium men’s suits, shirts, jackets, and trousers."
    },
    {
      year: "2024",
      title: "Léven Online",
      description: "Launched our online store to bring timeless menswear directly to customers worldwide."
    }
  ];

  const values = [
    {
      icon: <Heart className="h-8 w-8 text-terracotta" />,
      title: "Passion for Style",
      description: "Every piece is designed with an eye for detail, perfect fit, and enduring elegance."
    },
    {
      icon: <Users className="h-8 w-8 text-terracotta" />,
      title: "Customer First",
      description: "Dedicated to creating garments that make our customers feel confident and distinguished."
    },
    {
      icon: <Award className="h-8 w-8 text-terracotta" />,
      title: "Unmatched Quality",
      description: "Premium fabrics and expert tailoring ensure our pieces stand the test of time."
    },
    {
      icon: <Leaf className="h-8 w-8 text-terracotta" />,
      title: "Sustainable Fashion",
      description: "Committed to ethical sourcing and eco-conscious manufacturing processes."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-charcoal mb-6">
                Three Generations of 
                <span className="text-warm-beige block">Menswear Excellence</span>
              </h1>
              <p className="text-lg text-warm-gray leading-relaxed mb-8">
                From a single tailoring shop to a renowned menswear brand, our journey has been defined by 
                craftsmanship, style, and an unwavering commitment to quality.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/products">
                  <Button 
                    size="lg" 
                    className="bg-warm-beige text-white hover:bg-warm-beige/90"
                    data-testid="button-shop-collection"
                  >
                    Shop Our Collection
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="border-charcoal text-charcoal hover:bg-charcoal hover:text-white"
                    data-testid="button-contact-us"
                  >
                    Contact Us
                  </Button>
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://hips.hearstapps.com/hmg-prod/images/global-kv-r035-ked-240321-shot37-091-ext-66c4a312b48ec.jpg?crop=0.668xw:1.00xh;0.167xw,0&resize=1120:*"
                alt="Tailor at work"
                className="rounded-lg shadow-lg mb-8"
              />
              <img
                src="https://www.europeanceo.com/wp-content/uploads/2015/04/menswear.jpg"
                alt="Sewing details"
                className="rounded-lg shadow-lg mt-8"
              />
              <img
                src="https://res.cloudinary.com/danqs6geb/image/upload/c_fill,w_768,h_704,g_center/c_limit,w_768/f_auto/q_auto/v1727439340/20240705_FARAH_Q3_BINGO_AW24_SHOT_09_083_copy_f7fbqy?_a=BBGJ1tZE0"
                alt="Fabric inspection"
                className="rounded-lg shadow-lg -mt-8"
              />
              <img
                src="https://audaces.com/wp-content/uploads/2023/05/menswear-scaled.jpg"
                alt="Finished menswear"
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-charcoal mb-4">Our Story</h2>
            <p className="text-warm-gray text-lg">A heritage of tailoring and style</p>
          </div>
          
          <div className="prose prose-lg max-w-none text-warm-gray">
            <p className="text-center mb-8 text-xl leading-relaxed">
              Since 1965, Léven has been redefining men’s fashion in India. What began as a family-run tailoring shop has grown into a brand synonymous with refined style, precision fit, and timeless appeal.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 my-12">
              <div className="text-center">
                <div className="text-3xl font-bold text-warm-beige mb-2">60+</div>
                <div className="text-sm text-warm-gray">Years of Expertise</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-warm-beige mb-2">25,000+</div>
                <div className="text-sm text-warm-gray">Satisfied Clients</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-warm-beige mb-2">500+</div>
                <div className="text-sm text-warm-gray">Signature Designs</div>
              </div>
            </div>
            
            <p className="mb-6">
              Our founders believed every man deserves clothing that feels as good as it looks. Today, we blend traditional tailoring expertise with modern fashion trends to offer collections that work from boardroom to evening wear.
            </p>
            
            <p>
              Each garment is crafted with premium materials, tailored for the perfect fit, and designed to stand the test of time — because true style never fades.
            </p>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 bg-cream">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-charcoal mb-4">Our Journey</h2>
            <p className="text-warm-gray text-lg">Milestones in our menswear legacy</p>
          </div>
          
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-warm-beige"></div>
            
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div 
                  key={milestone.year} 
                  className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                  data-testid={`milestone-${milestone.year}`}
                >
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <Card className="shadow-lg">
                      <CardContent className="p-6">
                        <div className="text-2xl font-bold text-warm-beige mb-2">{milestone.year}</div>
                        <h3 className="text-xl font-semibold text-charcoal mb-2">{milestone.title}</h3>
                        <p className="text-warm-gray">{milestone.description}</p>
                      </CardContent>
                    </Card>
                  </div>
                  
                  <div className="w-6 h-6 bg-warm-beige rounded-full border-4 border-white shadow-lg z-10"></div>
                  
                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-charcoal mb-4">Our Values</h2>
            <p className="text-warm-gray text-lg">Guiding principles of Léven</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow" data-testid={`value-${index}`}>
                <CardContent className="p-6">
                  <div className="flex justify-center mb-4">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-charcoal mb-3">{value.title}</h3>
                  <p className="text-warm-gray text-sm leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Commitment */}
      <section className="py-16 bg-warm-beige">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6">
            Our Commitment to You
          </h2>
          <p className="text-white text-lg mb-8 opacity-90 leading-relaxed">
            We promise to deliver impeccable fits, premium fabrics, and timeless designs that define the modern gentleman’s wardrobe.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="flex items-center justify-center text-white">
              <CheckCircle className="h-6 w-6 mr-2" />
              <span>Tailored for Perfection</span>
            </div>
            <div className="flex items-center justify-center text-white">
              <CheckCircle className="h-6 w-6 mr-2" />
              <span>Premium Quality Fabrics</span>
            </div>
            <div className="flex items-center justify-center text-white">
              <CheckCircle className="h-6 w-6 mr-2" />
              <span>Exceptional Customer Service</span>
            </div>
          </div>
          
          <Link href="/products">
            <Button 
              size="lg" 
              className="bg-white text-warm-beige hover:bg-gray-100"
              data-testid="button-explore-products"
            >
              Explore Our Collection
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
