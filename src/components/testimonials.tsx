
export default function TestimonialSection() {
  const testimonials = [
    {
      name: "Aarav Mehta",
      role: "Fashion Blogger",
      text: "Absolutely love the quality and detailing. The craftsmanship is unmatched and the fit feels tailor-made.",
    },
    {
      name: "Priya Kapoor",
      role: "Stylist",
      text: "The fabrics are luxurious yet comfortable. Every piece feels like a timeless investment.",
    },
    {
      name: "Rohan Singh",
      role: "Entrepreneur",
      text: "Minimal yet statement-making. The designs truly stand out without trying too hard.",
    },
    {
      name: "Ishita Verma",
      role: "Model",
      text: "Perfect blend of comfort and elegance. I keep getting compliments whenever I wear these.",
    },
    {
      name: "Kabir Sharma",
      role: "Photographer",
      text: "The textures, colors, and cuts feel so fresh. Easily one of my go-to fashion brands now.",
    },
    {
      name: "Simran Kaur",
      role: "Influencer",
      text: "Wearing these pieces feels empowering. They make me feel confident yet comfortable.",
    },
    {
      name: "Ananya Nair",
      role: "Artist",
      text: "Every piece tells a story. The attention to detail is just perfection.",
    },
    {
      name: "Raj Malhotra",
      role: "Designer",
      text: "A brand that truly understands minimal luxury. Worth every penny.",
    },
    {
      name: "Meera Joshi",
      role: "Writer",
      text: "Feels like walking in a runway outfit that’s also perfect for everyday wear.",
    },
    {
      name: "Aditya Khanna",
      role: "Consultant",
      text: "Refined, elegant, and versatile — exactly what modern fashion should be.",
    },
  ];

  return (
    <section className="w-full bg-neutral-50 py-20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-charcoal mb-4 text-center py-4">
          What Our Customers Say
        </h2>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
        {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="break-inside-avoid p-6 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <p className="text-neutral-600 italic leading-relaxed mb-6">
                “{t.text}”
              </p>

              <div className="flex items-center gap-4">
                <img
                  src={`https://ui-avatars.com/api/?name=${encodeURIComponent(
                    t.name
                  )}&background=random&size=64&bold=true`}
                  alt={t.name}
                  className="w-12 h-12 rounded-full object-cover border border-neutral-200"
                />
                <div>
                  <h4 className="text-neutral-900 font-medium">{t.name}</h4>
                  <span className="text-neutral-500 text-sm">{t.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

