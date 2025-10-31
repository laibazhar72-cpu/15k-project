import Header from "@/components/Header";
import Hero from "@/components/Hero";
import NavigationMenu from "@/components/NavigationMenu";
import SearchBar from "@/components/SearchBar";
import InfoBanner from "@/components/InfoBanner";
import DealCard from "@/components/DealCard";
import Footer from "@/components/Footer";
import FoodShowcase from "@/components/FoodShowcase";
import CategoryShowcase from "@/components/CategoryShowcase";
import RollsShowcase from "@/components/RollsShowcase";
import PastaShowcase from "@/components/PastaShowcase";
import ShawarmaShowcase from "@/components/ShawarmaShowcase";
import WrapsShowcase from "@/components/WrapsShowcase";
import SandwichShowcase from "@/components/SandwichShowcase";
import SnacksShowcase from "@/components/SnacksShowcase";
import SpecialBurgersShowcase from "@/components/SpecialBurgersShowcase";
import BurgersShowcase from "@/components/BurgersShowcase";
import ChickenPiecesShowcase from "@/components/ChickenPiecesShowcase";
import BirthdayDealShowcase from "@/components/BirthdayDealShowcase";
import KidsMealShowcase from "@/components/KidsMealShowcase";
import deal1 from "@/assets/deals/deal-1.jpg";
import deal2 from "@/assets/deals/deal-2.jpg";
import deal3 from "@/assets/deals/deal-3.jpg";
import deal4 from "@/assets/deals/deal-4.jpg";
import deal5 from "@/assets/deals/deal-5.jpg";
import deal6 from "@/assets/deals/deal-6.jpg";
import deal7 from "@/assets/deals/deal-7.jpg";
import deal8 from "@/assets/deals/deal-8.jpg";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <NavigationMenu />
      <SearchBar />
      <InfoBanner />

      <FoodShowcase />

      <CategoryShowcase />

      <RollsShowcase />

      <PastaShowcase />

      <ShawarmaShowcase />

      <WrapsShowcase />

      <SandwichShowcase />

      <SnacksShowcase />

      <SpecialBurgersShowcase />

      <BurgersShowcase />

      <ChickenPiecesShowcase />

      <BirthdayDealShowcase />

      <KidsMealShowcase />

      <main className="container mx-auto px-4 py-12">

        {/* Pizza Section - Full Width */}
        <div className="mb-12">
          <div className="bg-gradient-to-r from-primary via-orange-500 to-secondary text-white py-6 px-8 rounded-t-2xl">
            <h2 className="text-4xl font-black flex items-center gap-4">
              <span className="text-5xl">🍕</span>
              PIZZA
            </h2>
          </div>
          <div className="bg-white rounded-b-2xl shadow-card p-8">
            <div className="grid md:grid-cols-3 gap-8">
              {/* New Arrivals */}
              <div>
                <h3 className="text-2xl font-bold text-primary mb-4">🆕 Decent New Pizza Arrival</h3>
                <div className="space-y-3">
                  {[
                    { name: "Malai Boti", prices: "M 1420 / L 1730 / XL 2600" },
                    { name: "Behari Kabab", prices: "M 1420 / L 1730 / XL 2600" },
                    { name: "Decent Zinger", prices: "M 1420 / L 1730 / XL 2600" },
                    { name: "Square Pizza", prices: "XL 2300 / XXL 3700" },
                  ].map((item, i) => (
                    <div key={i} className="flex justify-between py-2 border-b">
                      <span className="font-medium">{item.name}</span>
                      <span className="font-bold text-primary">{item.prices}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Special Pizza */}
              <div>
                <h3 className="text-2xl font-bold text-secondary mb-4">⭐ Special Pizza</h3>
                <div className="space-y-3">
                  {[
                    { name: "Click On Pizza", prices: "M 1260 / L 1580 / XL 2600" },
                    { name: "Hot & Spicy Pizza", prices: "S 610 / M 1260 / L 1580 / XL 2600" },
                    { name: "Bone Fire", prices: "M 1260 / L 1580 / XL 2600" },
                    { name: "Decent Special", prices: "M 1260 / L 1580 / XL 2600" },
                  ].map((item, i) => (
                    <div key={i} className="flex justify-between py-2 border-b">
                      <span className="font-medium">{item.name}</span>
                      <span className="font-bold text-primary text-sm">{item.prices}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Regular Pizza */}
              <div>
                <h3 className="text-2xl font-bold text-gray-700 mb-4">🍕 Regular Pizza</h3>
                <div className="space-y-3">
                  {[
                    { name: "Chicken Tikka", prices: "S 580 / M 1260 / L 1580 / XL 2600" },
                    { name: "Chicken Fajita", prices: "S 580 / M 1260 / L 1580 / XL 2600" },
                    { name: "Chicken Supreme", prices: "S 580 / M 1260 / L 1580 / XL 2600" },
                    { name: "Vegetable Lover", prices: "S 580 / M 1260 / L 1580 / XL 2600" },
                  ].map((item, i) => (
                    <div key={i} className="flex justify-between py-2 border-b">
                      <span className="font-medium">{item.name}</span>
                      <span className="font-bold text-primary text-sm">{item.prices}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Stuffer Pizza */}
            <div className="mt-8 pt-8 border-t-2">
              <h3 className="text-2xl font-bold text-primary mb-6">🧀 Stuffer Pizza</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  { name: "Chicken Stuffer", prices: "M 1530 / L 1830 / XL 3600" },
                  { name: "Cheese Stuffer", prices: "M 1530 / L 1940 / XL 3600" },
                  { name: "Chicken Cheese Stuffer", prices: "M 1530 / L 1940 / XL 3600" },
                  { name: "Kabab Stuffer", prices: "M 1630 / L 2000 / XL 3600" },
                  { name: "Malai Boti Kabab Stuffer", prices: "M 1630 / L 2000 / XL 3600" },
                ].map((item, i) => (
                  <div key={i} className="flex justify-between py-3 px-4 bg-muted/50 rounded-lg">
                    <span className="font-medium">{item.name}</span>
                    <span className="font-bold text-primary">{item.prices}</span>
                  </div>
                ))}
              </div>

              {/* Decent Special Sticks */}
              <div className="mt-6">
                <h4 className="text-xl font-bold text-secondary mb-4">Decent Special Sticks</h4>
                <div className="flex justify-between py-3 px-4 bg-secondary/10 rounded-lg">
                  <span className="font-medium">Chicken Cheese Sticks (4 Pcs)</span>
                  <span className="font-bold text-primary">Rs. 740</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Deals Section */}
        <div className="mb-12">
          <h2 className="text-4xl font-black text-center mb-8 gradient-red bg-clip-text text-transparent">
            💥 COMBO DEALS
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <DealCard
              number={1}
              price="2500"
              image={deal1}
              items={[
                "1 DF Large Pizza",
                "1 DF Special Pasta",
                "1.5L Drink"
              ]}
            />
            <DealCard
              number={2}
              price="580"
              image={deal2}
              items={[
                "1 Crisper Burger",
                "Regular Fries",
                "330ml Drink"
              ]}
            />
            <DealCard
              number={3}
              price="950"
              image={deal3}
              items={[
                "2 Crisper Burgers",
                "1 Family Fries",
                "1.5L Drink"
              ]}
            />
            <DealCard
              number={4}
              price="2050"
              image={deal4}
              items={[
                "2 Zinger Burgers",
                "1 Family Fries",
                "1.5L Drink"
              ]}
            />
            <DealCard
              number={5}
              price="1300"
              image={deal5}
              items={[
                "1 Spin Roll (4pc)",
                "6 Wings",
                "6 Nuggets",
                "1.5L Drink"
              ]}
            />
            <DealCard
              number={6}
              price="3400"
              image={deal6}
              items={[
                "2 DF Large Pizzas",
                "6pc Little Cut",
                "1.5L Drink"
              ]}
            />
            <DealCard
              number={7}
              price="4460"
              image={deal7}
              items={[
                "3 Crisper Burgers",
                "1 Large Pizza",
                "12pc Little Cut",
                "6pc Crispy Wings",
                "1.5L Drink"
              ]}
            />
            <DealCard
              number={8}
              price="4520"
              image={deal8}
              items={[
                "1 Large Pizza",
                "1 DF Large Pizza",
                "6pc Little Cut",
                "1 Decent Special Pasta",
                "1.5L Drink"
              ]}
            />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
