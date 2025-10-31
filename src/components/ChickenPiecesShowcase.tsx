import onePiece from "@/assets/chicken-pieces/1-piece.jpg";
import threePieces from "@/assets/chicken-pieces/3-pieces.jpg";
import ninePieces from "@/assets/chicken-pieces/9-pieces.jpg";

const ChickenPiecesShowcase = () => {
  const pieces = [
    { name: "1 Piece", price: "Rs. 260", image: onePiece },
    { name: "3 Pieces", price: "Rs. 650", image: threePieces },
    { name: "9 Pieces", price: "Rs. 1900", image: ninePieces },
  ];

  return (
    <section className="container mx-auto px-4 py-12">
      <h2 className="text-4xl md:text-5xl font-black text-center mb-12 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
        🍗 CHICKEN PIECES
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {pieces.map((piece, index) => (
          <div
            key={index}
            className="group bg-white rounded-xl shadow-card overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
          >
            <div className="relative aspect-square overflow-hidden bg-muted">
              <img
                src={piece.image}
                alt={piece.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute top-2 right-2 bg-primary text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                {piece.price}
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-bold text-lg text-foreground text-center">
                {piece.name}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ChickenPiecesShowcase;
