import friedFish from "@/assets/snacks/fried-fish.jpg";
import loadedFries from "@/assets/snacks/loaded-fries.jpg";
import fries from "@/assets/snacks/fries.jpg";
import nuggets from "@/assets/snacks/nuggets.jpg";
import crispyWings from "@/assets/snacks/crispy-wings.jpg";
import grilledWings from "@/assets/snacks/grilled-wings.jpg";

const SnacksShowcase = () => {
  const snacks = [
    { name: "Fried Fish", price: "250g: Rs. 500 / 500g: Rs. 900", image: friedFish },
    { name: "Loaded Fries", price: "Rs. 680", image: loadedFries },
    { name: "Fries", price: "Regular: Rs. 260 / Family: Rs. 470", image: fries },
    { name: "Nuggets", price: "6pc: Rs. 370 / 12pc: Rs. 650", image: nuggets },
    { name: "Crispy Wings", price: "6pc: Rs. 470 / 12pc: Rs. 850", image: crispyWings },
    { name: "Grilled Wings", price: "6pc: Rs. 470 / 12pc: Rs. 850", image: grilledWings },
    { name: "Little Cut", price: "6pc: Rs. 320 / 12pc: Rs. 600", image: nuggets },
    { name: "Ice Cream", price: "2 Scoop: Rs. 150 / 3 Scoop: Rs. 200", image: loadedFries },
  ];

  return (
    <section className="container mx-auto px-4 py-12">
      <h2 className="text-4xl md:text-5xl font-black text-center mb-12 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
        🍟 SNACKS
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {snacks.map((snack, index) => (
          <div
            key={index}
            className="group bg-white rounded-xl shadow-card overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
          >
            <div className="relative aspect-square overflow-hidden bg-muted">
              <img
                src={snack.image}
                alt={snack.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute top-2 right-2 bg-primary text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                {snack.price}
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-bold text-lg text-foreground text-center">
                {snack.name}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SnacksShowcase;
