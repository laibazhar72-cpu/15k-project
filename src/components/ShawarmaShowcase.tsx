import chickenShawarma from "@/assets/shawarma/chicken-shawarma.jpg";
import zingerShawarma from "@/assets/shawarma/zinger-shawarma.jpg";
import malaiBotiShawarma from "@/assets/shawarma/malai-boti-shawarma.jpg";
import hotSpicyShawarma from "@/assets/shawarma/hot-spicy-shawarma.jpg";
import kababShawarma from "@/assets/shawarma/kabab-shawarma.jpg";

const ShawarmaShowcase = () => {
  const shawarmas = [
    { name: "Chicken Shawarma", price: "Rs. 320", image: chickenShawarma },
    { name: "Zinger Shawarma", price: "Rs. 350", image: zingerShawarma },
    { name: "Malai Boti Shawarma", price: "Rs. 380", image: malaiBotiShawarma },
    { name: "Hot & Spicy Shawarma", price: "Rs. 320", image: hotSpicyShawarma },
    { name: "Kabab Shawarma", price: "Rs. 280", image: kababShawarma },
  ];

  return (
    <section className="container mx-auto px-4 py-12">
      <h2 className="text-4xl md:text-5xl font-black text-center mb-12 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
        🌯 SHAWARMA
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {shawarmas.map((shawarma, index) => (
          <div
            key={index}
            className="group bg-white rounded-xl shadow-card overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
          >
            <div className="relative aspect-square overflow-hidden bg-muted">
              <img
                src={shawarma.image}
                alt={shawarma.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute top-2 right-2 bg-primary text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                {shawarma.price}
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-bold text-lg text-foreground text-center">
                {shawarma.name}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ShawarmaShowcase;
