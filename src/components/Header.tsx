import { MapPin, Phone, ShoppingCart, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";

const Header = () => {
  const [cartCount] = useState(0);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      {/* Top Bar */}
      <div className="bg-gradient-to-r from-cyan-500 to-cyan-600 text-white">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            {/* Branch Selector */}
            <Button 
              variant="destructive" 
              size="sm"
              className="bg-primary hover:bg-primary/90 flex items-center gap-2 font-bold"
            >
              <MapPin className="w-4 h-4" />
              <div className="text-left">
                <div className="text-xs font-normal">Change Branch</div>
                <div className="text-sm">Sangla Hill - Branch 3</div>
              </div>
            </Button>

            {/* Logo Center */}
            <div className="absolute left-1/2 transform -translate-x-1/2">
              <div className="bg-white rounded-full p-2 shadow-lg w-20 h-20 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-2xl font-black text-primary">DPF</div>
                  <div className="text-[8px] text-gray-600 leading-tight">Decent<br/>Fast Food</div>
                </div>
              </div>
            </div>

            {/* Phone & Cart */}
            <div className="flex items-center gap-4">
              <Button 
                variant="destructive"
                size="sm"
                className="bg-primary hover:bg-primary/90 flex items-center gap-2 font-bold"
              >
                <Phone className="w-4 h-4" />
                <span>0333-2000085</span>
              </Button>
              
              <button className="relative">
                <ShoppingCart className="w-6 h-6" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-primary text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
