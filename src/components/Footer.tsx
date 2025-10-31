import { Phone, ShoppingBag, UtensilsCrossed } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        {/* Service Icons */}
        <div className="grid md:grid-cols-3 gap-8 mb-12 max-w-3xl mx-auto">
          <div className="text-center">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 shadow-red">
              <UtensilsCrossed className="w-8 h-8" />
            </div>
            <div className="font-bold text-lg">Dine-In</div>
            <div className="text-gray-400 text-sm">Enjoy at our restaurant</div>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4 shadow-yellow">
              <ShoppingBag className="w-8 h-8 text-gray-900" />
            </div>
            <div className="font-bold text-lg">Takeaway</div>
            <div className="text-gray-400 text-sm">Quick pickup available</div>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 shadow-red">
              <Phone className="w-8 h-8" />
            </div>
            <div className="font-bold text-lg">Delivery</div>
            <div className="text-gray-400 text-sm">Fast home delivery</div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="text-center border-t border-gray-700 pt-8">
          <div className="text-2xl font-black mb-4 gradient-red bg-clip-text text-transparent">
            DPF - Decent Fast Food
          </div>
          <div className="space-y-2 mb-6">
            <div className="text-lg font-bold text-secondary">📞 Order Hotlines</div>
            <div className="flex flex-wrap justify-center gap-4 text-lg">
              <a href="tel:03332000085" className="hover:text-primary transition-smooth">0333-2000085</a>
              <span className="text-gray-600">|</span>
              <a href="tel:03210603333" className="hover:text-primary transition-smooth">0321-0603333</a>
            </div>
            <div className="text-sm text-gray-400 mt-4">
              For Complaints: <a href="tel:03233333745" className="text-primary hover:underline">0323-3333745</a>
            </div>
          </div>

          <div className="text-gray-400 text-sm">
            Opposite New Gala Mandi, Lahore Road, Khanqah Dogran
          </div>
          
          <div className="mt-8 pt-8 border-t border-gray-700 text-gray-500 text-sm">
            <div className="mb-2">Open Daily: 11:00 AM – 12:00 AM</div>
            <div className="font-bold text-yellow-400">Service Charges: +5%</div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
