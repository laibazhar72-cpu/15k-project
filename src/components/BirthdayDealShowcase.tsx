import birthdayImage from "@/assets/birthday-deal.jpg";

const BirthdayDealShowcase = () => {
  return (
    <section className="container mx-auto px-4 py-12">
      <h2 className="text-4xl md:text-5xl font-black text-center mb-12 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
        🎂 BIRTHDAY DEAL
      </h2>
      <div className="max-w-2xl mx-auto">
        <div className="group bg-white rounded-xl shadow-card overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
          <div className="relative aspect-video overflow-hidden bg-muted">
            <img
              src={birthdayImage}
              alt="Birthday Deal"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
            <div className="absolute top-4 right-4 bg-primary text-white px-4 py-2 rounded-full text-lg font-bold shadow-lg">
              Rs. 1000
            </div>
          </div>
          <div className="p-6">
            <h3 className="font-bold text-2xl text-foreground text-center mb-4">
              Ultimate Birthday Package
            </h3>
            <p className="text-center text-muted-foreground">
              3 XL Pizza + 2 Large Crunchy Pasta + 12 Wings + 1 Family Fries + 1.5L Drink
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BirthdayDealShowcase;
