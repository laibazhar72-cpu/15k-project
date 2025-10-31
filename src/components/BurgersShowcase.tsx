import pattyBurger from "@/assets/burgers/patty-burger.jpg";
import tikkaBurger from "@/assets/burgers/tikka-burger.jpg";
import crisperBurger from "@/assets/burgers/crisper-burger.jpg";
import jalapenoBurger from "@/assets/burgers/jalapeno-burger.jpg";
import zingerBurger from "@/assets/burgers/zinger-burger.jpg";
import fishBurger from "@/assets/burgers/fish-burger.jpg";
import decentTower from "@/assets/burgers/decent-tower.jpg";

const BurgersShowcase = () => {
  const burgers = [
    { name: "Patty Burger", price: "Rs. 300", image: pattyBurger },
    { name: "Tikka Burger", price: "Rs. 350", image: tikkaBurger },
    { name: "Crisper Burger", price: "Rs. 370", image: crisperBurger },
    { name: "Jalapeno Burger", price: "Rs. 470", image: jalapenoBurger },
    { name: "Zinger Burger", price: "Rs. 470", image: zingerBurger },
    { name: "Fish Burger", price: "Rs. 550", image: fishBurger },
    { name: "Decent Tower", price: "Rs. 680", image: decentTower },
  ];

  return (
    <section className="container mx-auto px-4 py-12">
      <h2 className="text-4xl md:text-5xl font-black text-center mb-12 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
        🍔 BURGERS
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {burgers.map((burger, index) => (
          <div
            key={index}
            className="group bg-white rounded-xl shadow-card overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
          >
            <div className="relative aspect-square overflow-hidden bg-muted">
              <img
                src={burger.image}
                alt={burger.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute top-2 right-2 bg-primary text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                {burger.price}
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-bold text-lg text-foreground text-center">
                {burger.name}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BurgersShowcase;
