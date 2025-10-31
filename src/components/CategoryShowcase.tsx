import spinRoll from "@/assets/spin-roll.jpg";
import creamyPasta from "@/assets/creamy-pasta.jpg";
import clubSandwich from "@/assets/club-sandwich.jpg";
import shawarma from "@/assets/shawarma.jpg";
import mexicanWrap from "@/assets/mexican-wrap.jpg";
import zingerStacker from "@/assets/zinger-stacker.jpg";
import spicyPizza from "@/assets/spicy-pizza.jpg";

const categories = [
  { 
    title: "Rolls & Wraps",
    emoji: "🌯",
    image: spinRoll,
    description: "Crispy chicken wrapped in soft tortillas"
  },
  { 
    title: "Pasta Perfection",
    emoji: "🍝",
    image: creamyPasta,
    description: "Creamy and spicy pasta varieties"
  },
  { 
    title: "Sandwiches",
    emoji: "🥪",
    image: clubSandwich,
    description: "Loaded with layers of deliciousness"
  },
  { 
    title: "Shawarma",
    emoji: "🌯",
    image: shawarma,
    description: "Authentic Middle Eastern flavors"
  },
  { 
    title: "Gourmet Wraps",
    emoji: "🌮",
    image: mexicanWrap,
    description: "Mexican, Arabic, and fusion flavors"
  },
  { 
    title: "Burgers",
    emoji: "🍔",
    image: zingerStacker,
    description: "Stacked high with crispy patties"
  },
  { 
    title: "Pizza Paradise",
    emoji: "🍕",
    image: spicyPizza,
    description: "Hot, loaded, and stuffed varieties"
  },
];

const CategoryShowcase = () => {
  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-black text-center mb-4">
          Explore Our Menu
        </h2>
        <p className="text-center text-muted-foreground mb-12 text-lg">
          From wraps to pizzas, we've got it all!
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl shadow-card hover:shadow-xl transition-smooth cursor-pointer h-64"
            >
              {/* Image Background */}
              <div className="absolute inset-0">
                <img
                  src={category.image}
                  alt={category.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-smooth"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              </div>

              {/* Content */}
              <div className="relative h-full flex flex-col justify-end p-6 text-white">
                <div className="text-4xl mb-2">{category.emoji}</div>
                <h3 className="text-2xl font-black mb-1">{category.title}</h3>
                <p className="text-white/90 text-sm">{category.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryShowcase;
