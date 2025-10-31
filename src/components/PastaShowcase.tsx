import crunchyPasta from "@/assets/pasta/crunchy-pasta.jpg";
import hotSpicyPasta from "@/assets/pasta/hot-spicy-pasta.jpg";
import fullCreamyPasta from "@/assets/pasta/full-creamy-pasta.jpg";
import decentSpecialPasta from "@/assets/pasta/decent-special-pasta.jpg";

const PastaShowcase = () => {
  const pastas = [
    { name: "Crunchy Pasta", price: "M: Rs. 450 / L: Rs. 680", image: crunchyPasta },
    { name: "Hot & Spicy Pasta", price: "M: Rs. 530 / L: Rs. 700", image: hotSpicyPasta },
    { name: "Full Creamy Pasta", price: "M: Rs. 530 / L: Rs. 720", image: fullCreamyPasta },
    { name: "Decent Special Pasta", price: "Rs. 530", image: decentSpecialPasta },
  ];

  return (
    <section className="container mx-auto px-4 py-12">
      <h2 className="text-4xl md:text-5xl font-black text-center mb-12 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
        🍝 PASTA
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {pastas.map((pasta, index) => (
          <div
            key={index}
            className="group bg-white rounded-xl shadow-card overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
          >
            <div className="relative aspect-square overflow-hidden bg-muted">
              <img
                src={pasta.image}
                alt={pasta.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute top-2 right-2 bg-primary text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                {pasta.price}
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-bold text-lg text-foreground text-center">
                {pasta.name}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PastaShowcase;
