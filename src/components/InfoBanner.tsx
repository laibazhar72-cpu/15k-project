import { MapPin, Clock, Phone } from "lucide-react";

const InfoBanner = () => {
  return (
    <div className="bg-gradient-to-b from-orange-400 to-orange-500 py-12">
      <div className="container mx-auto px-4">
        <div className="text-center text-white mb-8">
          <h1 className="text-5xl md:text-7xl font-black mb-3 text-shadow">
            DPF
          </h1>
          <div className="text-2xl md:text-3xl font-bold mb-2 text-shadow">
            Decent Fast Food
          </div>
          <div className="text-xl md:text-2xl mb-6 text-yellow-200 font-semibold">
            Sangla Hill Branch 3
          </div>
          <div className="text-xl md:text-2xl font-bold text-shadow">
            🍔 Grab Your Meal – Eat Well Feel Well 🍕
          </div>
        </div>

        {/* Branch Info Cards */}
        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {/* Address */}
          <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6 shadow-card hover:bg-white/30 transition-smooth">
            <MapPin className="w-8 h-8 mx-auto mb-3 text-white" />
            <div className="font-bold mb-2 text-white text-lg">Location</div>
            <div className="text-sm leading-relaxed text-white">
              Opposite New Gala Mandi<br />
              Lahore Road, Khanqah Dogran
            </div>
          </div>

          {/* Timings */}
          <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6 shadow-card hover:bg-white/30 transition-smooth">
            <Clock className="w-8 h-8 mx-auto mb-3 text-white" />
            <div className="font-bold mb-2 text-white text-lg">Opening Hours</div>
            <div className="text-lg font-semibold text-white">
              11:00 AM – 12:00 AM
            </div>
          </div>

          {/* Contact */}
          <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6 shadow-card hover:bg-white/30 transition-smooth">
            <Phone className="w-8 h-8 mx-auto mb-3 text-white" />
            <div className="font-bold mb-2 text-white text-lg">Order Now</div>
            <div className="text-sm space-y-1 text-white">
              <div className="font-semibold">0333-2000085</div>
              <div className="font-semibold">0321-0603333</div>
              <div className="text-xs mt-2">Complaints: 03233333745</div>
            </div>
          </div>
        </div>

        {/* Service charge notice */}
        <div className="text-center mt-8">
          <div className="inline-block bg-yellow-400 text-gray-900 px-6 py-3 rounded-full font-bold text-lg shadow-yellow">
            Service Charges: +5%
          </div>
        </div>
      </div>
    </div>
  );
};

export default InfoBanner;
