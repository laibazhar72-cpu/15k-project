import spinRoll from "@/assets/spin-roll-updated.png";
import creamyRoll from "@/assets/full-creamy-roll.png";
import decentSpecialRoll from "@/assets/decent-special-paratha-roll.jpg";
import chickenRoll from "@/assets/chicken-paratha-roll.jpg";
import zingerRoll from "@/assets/zinger-paratha-roll.jpg";
import malaiBotiRoll from "@/assets/malai-boti-paratha-roll.jpg";
import kebabRoll from "@/assets/kebab-paratha-roll.jpg";

const RollsShowcase = () => {
  const rolls = [
    {
      name: "Spin Roll (4 Pcs)",
      price: "Rs. 580",
      image: spinRoll,
    },
    {
      name: "Full Creamy Roll (4 Pcs)",
      price: "Rs. 580",
      image: creamyRoll,
    },
    {
      name: "Decent Special Roll (4 Pcs)",
      price: "Rs. 580",
      image: decentSpecialRoll,
    },
    {
      name: "Chicken Paratha Roll",
      price: "Rs. 270",
      image: chickenRoll,
    },
    {
      name: "Zinger Paratha Roll",
      price: "Rs. 320",
      image: zingerRoll,
    },
    {
      name: "Malai Boti Paratha Roll",
      price: "Rs. 320",
      image: malaiBotiRoll,
    },
    {
      name: "Kabab Paratha Roll",
      price: "Rs. 300",
      image: kebabRoll,
    },
  ];

  return (
    <section className="container mx-auto px-4 py-12">
      <h2 className="text-4xl md:text-5xl font-black text-center mb-12 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
        🌯 SIGNATURE ROLLS
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {rolls.map((roll, index) => (
          <div
            key={index}
            className="group bg-white rounded-xl shadow-card overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
          >
            <div className="relative aspect-square overflow-hidden bg-muted">
              <img
                src={roll.image}
                alt={roll.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute top-2 right-2 bg-primary text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                {roll.price}
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-bold text-lg text-foreground text-center">
                {roll.name}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default RollsShowcase;
