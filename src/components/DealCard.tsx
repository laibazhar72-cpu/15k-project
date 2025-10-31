import { Card, CardContent } from "@/components/ui/card";

interface DealCardProps {
  number: number;
  items: string[];
  price: string;
  image: string;
}

const DealCard = ({ number, items, price, image }: DealCardProps) => {
  return (
    <Card className="shadow-card hover:shadow-xl transition-smooth border-2 border-primary/20 hover:border-primary/50 overflow-hidden group">
      <div className="relative aspect-video overflow-hidden bg-muted">
        <img
          src={image}
          alt={`Deal #${number}`}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute top-2 right-2 bg-primary text-white px-3 py-1 rounded-full text-lg font-bold shadow-lg">
          Rs. {price}
        </div>
      </div>
      <div className="bg-gradient-to-br from-primary to-orange-500 text-white p-4">
        <div className="text-3xl font-black">Deal #{number}</div>
      </div>
      <CardContent className="p-6">
        <ul className="space-y-2">
          {items.map((item, index) => (
            <li key={index} className="flex items-start gap-2">
              <span className="text-primary font-bold mt-1">✓</span>
              <span className="text-foreground">{item}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
};

export default DealCard;
