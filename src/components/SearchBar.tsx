import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

const SearchBar = () => {
  return (
    <div className="bg-white py-4 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto relative">
          <Input
            type="text"
            placeholder="Search for food..."
            className="w-full pl-4 pr-12 py-6 text-lg border-2 border-gray-200 rounded-full focus:border-primary transition-smooth"
          />
          <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-primary hover:bg-primary/90 text-white p-3 rounded-full transition-smooth">
            <Search className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default SearchBar;
