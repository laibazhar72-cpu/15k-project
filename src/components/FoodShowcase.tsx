import burgerImage from "@/assets/burger.webp";
import cheeseSticks from "@/assets/cheese-sticks.webp";
import crispyWings from "@/assets/crispy-wings.webp";
import fajitaPizza from "@/assets/fajita-pizza.webp";
import fryDayBox from "@/assets/fry-day-box.webp";
import spinRoll from "@/assets/spin-roll.jpg";
import creamyPasta from "@/assets/creamy-pasta.jpg";
import clubSandwich from "@/assets/club-sandwich.jpg";
import shawarma from "@/assets/shawarma.jpg";
import loadedFries from "@/assets/loaded-fries.jpg";
import mexicanWrap from "@/assets/mexican-wrap.jpg";
import zingerStacker from "@/assets/zinger-stacker.jpg";
import chickenPieces from "@/assets/chicken-pieces.jpg";
import spicyPizza from "@/assets/spicy-pizza.jpg";
import nuggets from "@/assets/nuggets.jpg";

const foodItems = [
  { image: spinRoll, name: "Spin Roll", price: "580" },
  { image: burgerImage, name: "Zinger Burger", price: "470" },
  { image: creamyPasta, name: "Creamy Pasta", price: "530+" },
  { image: clubSandwich, name: "Club Sandwich", price: "420" },
  { image: shawarma, name: "Chicken Shawarma", price: "320" },
  { image: loadedFries, name: "Loaded Fries", price: "680" },
  { image: mexicanWrap, name: "Mexican Wrap", price: "550" },
  { image: zingerStacker, name: "Zinger Stacker", price: "750" },
  { image: chickenPieces, name: "Chicken Pieces", price: "260+" },
  { image: spicyPizza, name: "Hot & Spicy Pizza", price: "610+" },
  { image: cheeseSticks, name: "Chicken Cheese Sticks", price: "740" },
  { image: crispyWings, name: "Crispy Wings", price: "470-850" },
  { image: nuggets, name: "Nuggets", price: "370+" },
  { image: fajitaPizza, name: "Chicken Fajita Pizza", price: "580+" },
  { image: fryDayBox, name: "Fry-Day Box Deal", price: "Special" },
];

const FoodShowcase = () => {
  return (
    <div className="py-16 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-black text-center mb-4 gradient-red bg-clip-text text-transparent">
          🔥 Fan Favorites
        </h2>
        <p className="text-center text-muted-foreground mb-12 text-lg">
          Our most loved items - taste the quality!
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
          {foodItems.map((item, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-xl transition-smooth cursor-pointer"
            >
              <div className="aspect-square overflow-hidden bg-gray-100">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-smooth"
                />
              </div>
              <div className="p-4 text-center">
                <h3 className="font-bold text-foreground mb-1">{item.name}</h3>
                <p className="text-primary font-bold">Rs. {item.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FoodShowcase;
