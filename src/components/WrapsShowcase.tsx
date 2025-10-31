import crunchyWrap from "@/assets/wraps/crunchy-wrap.jpg";
import arabicWrap from "@/assets/wraps/arabic-wrap.jpg";
import shawarmaWrap from "@/assets/wraps/shawarma-wrap.jpg";
import decentSpecialWrap from "@/assets/wraps/decent-special-wrap.jpg";
import mexicanWrap from "@/assets/wraps/mexican-wrap.jpg";

const WrapsShowcase = () => {
  const wraps = [
    { name: "Crunchy Wrap", price: "Rs. 500", image: crunchyWrap },
    { name: "Arabic Wrap", price: "Rs. 550", image: arabicWrap },
    { name: "Shawarma Wrap", price: "Rs. 550", image: shawarmaWrap },
    { name: "Decent Special Wrap", price: "Rs. 550", image: decentSpecialWrap },
    { name: "Mexican Wrap", price: "Rs. 550", image: mexicanWrap },
  ];

  return (
    <section className="container mx-auto px-4 py-12">
      <h2 className="text-4xl md:text-5xl font-black text-center mb-12 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
        🌯 WRAPS
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {wraps.map((wrap, index) => (
          <div
            key={index}
            className="group bg-white rounded-xl shadow-card overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
          >
            <div className="relative aspect-square overflow-hidden bg-muted">
              <img
                src={wrap.image}
                alt={wrap.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute top-2 right-2 bg-primary text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                {wrap.price}
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-bold text-lg text-foreground text-center">
                {wrap.name}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WrapsShowcase;
