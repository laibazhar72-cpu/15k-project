import kidsMealImage from "@/assets/kids-meal.jpg";

const KidsMealShowcase = () => {
  return (
    <section className="container mx-auto px-4 py-12">
      <h2 className="text-4xl md:text-5xl font-black text-center mb-12 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
        👶 KIDS MEAL
      </h2>
      <div className="max-w-2xl mx-auto">
        <div className="group bg-white rounded-xl shadow-card overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
          <div className="relative aspect-video overflow-hidden bg-muted">
            <img
              src={kidsMealImage}
              alt="Kids Meal"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
            <div className="absolute top-4 right-4 bg-primary text-white px-4 py-2 rounded-full text-lg font-bold shadow-lg">
              Rs. 750
            </div>
          </div>
          <div className="p-6">
            <h3 className="font-bold text-2xl text-foreground text-center mb-4">
              Fun Kids Combo
            </h3>
            <p className="text-center text-muted-foreground">
              1 Patty Burger + 4 Nuggets + 1 Small Fries + 1 Juice
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default KidsMealShowcase;
