import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ReactNode } from "react";

interface MenuSectionProps {
  icon: string;
  title: string;
  items: Array<{
    name: string;
    prices: string;
  }>;
  variant?: "red" | "yellow" | "default";
}

const MenuSection = ({ icon, title, items, variant = "default" }: MenuSectionProps) => {
  const headerClass = 
    variant === "red" 
      ? "bg-primary text-primary-foreground" 
      : variant === "yellow"
      ? "bg-secondary text-secondary-foreground"
      : "bg-gradient-to-r from-primary to-orange-500 text-white";

  return (
    <Card className="shadow-card hover:shadow-xl transition-smooth overflow-hidden">
      <CardHeader className={`${headerClass} py-4`}>
        <CardTitle className="flex items-center gap-3 text-2xl">
          <span className="text-3xl">{icon}</span>
          <span className="font-black">{title}</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <div className="space-y-3">
          {items.map((item, index) => (
            <div 
              key={index} 
              className="flex justify-between items-start py-3 border-b border-border last:border-0 hover:bg-muted/50 px-3 rounded transition-smooth"
            >
              <span className="font-medium text-foreground flex-1 pr-4">{item.name}</span>
              <span className="font-bold text-primary whitespace-nowrap">Rs. {item.prices}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default MenuSection;
