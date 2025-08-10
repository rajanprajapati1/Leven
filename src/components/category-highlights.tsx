import { Button } from "@/components/ui/button";

export default function CategoryHighlights() {
  const categories = [
    {
      brand: "Zara",
      url: '/products/1',
      name: "BASIC PUFFER JACKET",
      description:
        "Puffer jacket made of tear-resistant ripstop fabric. High collar and adjustable long sleeves with adhesive straps. Welt pockets at hip. Adjustable hem with side elastics. Front zip closure.",
      price: "19.99",
      images:
        "['https://static.zara.net/photos///2023/I/0/2/p/6985/450/250/2/w/1920/6985450250_1_1_1.jpg?ts=1691143602663', 'https://static.zara.net/photos///2023/I/0/2/p/6985/450/250/2/w/1920/6985450250_2_1_1.jpg?ts=1691143602184']",
    },
    {
      brand: "Zara",
      url: '/products/2',
      name: "TUXEDO JACKET",
      description:
        "Straight fit blazer. Pointed lapel collar and long sleeves with buttoned cuffs. Welt pockets at hip and interior pocket. Central back vent at hem. Front button closure.",
      price: "169.00",
      images:
        "['https://static.zara.net/photos///2024/V/0/1/p/8896/675/800/2/w/1920/8896675800_1_1_1.jpg?ts=1707215340123']",
    },
       {
            brand: "Zara",
            url: '/products/3',
            name: "SLIM FIT SUIT JACKET",
            description: "Balaclava made of 23% alpaca and 13% wool. Snap button closure.",
            price: "35.9",
            images: "['https://static.zara.net/photos///2023/I/0/2/p/1564/700/800/2/w/1920/1564700800_1_1_1.jpg?ts=1689605442163', 'https://static.zara.net/photos///2023/I/0/2/p/1564/700/800/2/w/1920/1564700800_2_1_1.jpg?ts=1689605445145', 'https://static.zara.net/photos///2023/I/0/2/p/1564/700/800/2/w/1920/1564700800_2_2_1.jpg?ts=1689605443271', 'https://static.zara.net/photos///2023/I/0/2/p/1564/700/800/2/w/1920/1564700800_2_3_1.jpg?ts=1689605442393', 'https://static.zara.net/photos///2023/I/0/2/p/1564/700/800/2/w/1920/1564700800_2_4_1.jpg?ts=1689605446770', 'https://static.zara.net/photos///2023/I/0/2/p/1564/700/800/2/w/1920/1564700800_2_5_1.jpg?ts=1689605447624', 'https://static.zara.net/photos///2023/I/0/2/p/8288/510/800/2/w/1920/8288510800_6_1_1.jpg?ts=1689590970125', 'https://static.zara.net/photos///2023/I/0/2/p/8288/510/800/2/w/1920/8288510800_6_2_1.jpg?ts=1689590970452', 'https://static.zara.net/photos///2023/I/0/2/p/8288/510/800/2/w/1920/8288510800_6_3_1.jpg?ts=1689590971512']",
          },
        {
            brand: "Height x Length x Width: 5.9 x 10.2 x 2.8 inches (15 x 26 x 7 cm),29.99,USD,['https://static.zara.net/photos///2023/I/1/1/p/6042/210/709/32/w/1920/6042210709_1_1_1.jpg?ts=1696515463970'",
            url:'/products/4',
            "sku": " 'https://static.zara.net/photos///2023/I/1/1/p/6042/210/709/32/w/1920/6042210709_2_2_1.jpg?ts=1696515463852'",
            name: "STRETCH SUIT JACKET",
            description: " 'https://static.zara.net/photos///2023/I/1/1/p/6042/210/709/32/w/1920/6042210709_6_2_1.jpg?ts=1696515463423'",
            price: "45.9",
            images: "['https://static.zara.net/photos///2024/V/0/1/p/1564/300/420/2/w/1920/1564300420_1_1_1.jpg?ts=1707224041633', 'https://static.zara.net/photos///2024/V/0/1/p/1564/300/420/2/w/1920/1564300420_2_1_1.jpg?ts=1707224039853', 'https://static.zara.net/photos///2024/V/0/1/p/1564/300/420/2/w/1920/1564300420_2_2_1.jpg?ts=1707224039965', 'https://static.zara.net/photos///2024/V/0/1/p/1564/300/420/2/w/1920/1564300420_2_3_1.jpg?ts=1707224040332', 'https://static.zara.net/photos///2024/V/0/1/p/1564/300/420/2/w/1920/1564300420_2_4_1.jpg?ts=1707224040474', 'https://static.zara.net/photos///2024/V/0/1/p/1564/300/420/2/w/1920/1564300420_2_5_1.jpg?ts=1707224041901', 'https://static.zara.net/photos///2024/V/0/2/p/1564/300/420/2/w/1920/1564300420_6_1_1.jpg?ts=1706862062633', 'https://static.zara.net/photos///2024/V/0/2/p/1564/300/420/2/w/1920/1564300420_6_2_1.jpg?ts=1706862062606', 'https://static.zara.net/photos///2024/V/0/2/p/1564/300/420/2/w/1920/1564300420_6_3_1.jpg?ts=1706862063146']",
          } ,
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-charcoal mb-4">
            Featured Collections
          </h2>
          <p className="text-warm-gray text-lg max-w-2xl mx-auto">
            Discover our carefully curated selection of traditional and
            contemporary designs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {categories.map((category, index) => {
            // Extract first image from string list
            const firstImage = JSON.parse(category.images.replace(/'/g, '"'))[0];
            return (
              <a
                key={index}
                href={category.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group cursor-pointer block"
              >
                <div className="relative overflow-hidden rounded-lg h-full">
                  <img
                    src={firstImage}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute bottom-6 left-6 text-white">
                    <h3 className="text-xl  font-semibold mb-2">
                      {category.name}
                    </h3>
                    {/* <p className="text-sm opacity-90">{category.description}</p>   */}
                    <p className="text-sm font-medium mt-2">
                    ₹{category.price}
                    </p>
                  </div>
                </div>
              </a>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <Button
            size="lg"
            className="bg-charcoal text-white hover:bg-charcoal/90 px-8 py-3"
            onClick={() => (window.location.href = "/products")}
          >
            View All Collections
          </Button>
        </div>
      </div>
    </section>
  );
}
