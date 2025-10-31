import chickenSandwich from "@/assets/sandwiches/chicken-sandwich.jpg";
import clubSandwich from "@/assets/sandwiches/club-sandwich.jpg";
import fullCreamySandwich from "@/assets/sandwiches/full-creamy-sandwich.jpg";
import decentSpecialSandwich from "@/assets/sandwiches/decent-special-sandwich.jpg";

const SandwichShowcase = () => {
  const sandwiches = [
    { name: "Chicken Sandwich", price: "Rs. 370", image: chickenSandwich },
    { name: "Club Sandwich", price: "Rs. 420", image: clubSandwich },
    { name: "Full Creamy Sandwich", price: "Rs. 420", image: fullCreamySandwich },
    { name: "Decent Special Sandwich", price: "Rs. 900", image: decentSpecialSandwich },
  ];

  return (
    <section className="container mx-auto px-4 py-12">
      <h2 className="text-4xl md:text-5xl font-black text-center mb-12 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
        🥪 SANDWICHES
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {sandwiches.map((sandwich, index) => (
          <div
            key={index}
            className="group bg-white rounded-xl shadow-card overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
          >
            <div className="relative aspect-square overflow-hidden bg-muted">
              <img
                src={sandwich.image}
                alt={sandwich.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute top-2 right-2 bg-primary text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                {sandwich.price}
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-bold text-lg text-foreground text-center">
                {sandwich.name}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SandwichShowcase;
