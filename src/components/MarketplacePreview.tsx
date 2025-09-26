import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Calendar, TrendingDown, Star, ShoppingCart, Phone } from "lucide-react";
import { useNavigate } from "react-router-dom";

const MarketplacePreview = () => {
  const navigate = useNavigate();

  const handleAddToCart = (productName: string) => {
    navigate('/dashboard');
  };

  const handleContactFarmer = (farmerName: string) => {
    navigate('/dashboard');
  };
  const sampleProducts = [
    {
      id: 1,
      name: "Organic Tomatoes",
      farmer: "Ravi Kumar",
      location: "Pune, Maharashtra",
      price: 45,
      marketPrice: 60,
      unit: "kg",
      harvestDate: "2024-01-15",
      quantity: "500 kg available",
      rating: 4.8,
      image: "🍅",
      tags: ["Organic", "Fresh"]
    },
    {
      id: 2,
      name: "Fresh Spinach",
      farmer: "Meera Patel",
      location: "Ahmedabad, Gujarat",
      price: 25,
      marketPrice: 35,
      unit: "kg",
      harvestDate: "2024-01-14",
      quantity: "200 kg available",
      rating: 4.9,
      image: "🥬",
      tags: ["Leafy", "Vitamin Rich"]
    },
    {
      id: 3,
      name: "Basmati Rice",
      farmer: "Suresh Singh",
      location: "Karnal, Haryana",
      price: 120,
      marketPrice: 150,
      unit: "kg",
      harvestDate: "2024-01-10",
      quantity: "2000 kg available",
      rating: 4.7,
      image: "🌾",
      tags: ["Premium", "Bulk Available"]
    }
  ];

  const calculateSavings = (price: number, marketPrice: number) => {
    return Math.round(((marketPrice - price) / marketPrice) * 100);
  };

  return (
    <section className="py-20 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Fresh from Our Farmers</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Browse real listings from verified farmers. Every product shows harvest date and fair pricing.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {sampleProducts.map((product) => (
            <Card key={product.id} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden">
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div className="text-4xl mb-2">{product.image}</div>
                  <div className="flex gap-1">
                    {product.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
                
                <CardTitle className="text-xl">{product.name}</CardTitle>
                
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span>{product.farmer}</span>
                  <span>•</span>
                  <span>{product.location}</span>
                </div>
                
                <div className="flex items-center gap-2 text-sm">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium">{product.rating}</span>
                  <span className="text-muted-foreground">• {product.quantity}</span>
                </div>
              </CardHeader>

              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="h-4 w-4 text-primary" />
                    <span className="text-primary font-medium">
                      Harvested: {new Date(product.harvestDate).toLocaleDateString()}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-bold text-primary">
                          ₹{product.price}
                        </span>
                        <span className="text-sm text-muted-foreground">/{product.unit}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <span className="line-through text-muted-foreground">
                          ₹{product.marketPrice}
                        </span>
                        <div className="flex items-center gap-1 text-green-600">
                          <TrendingDown className="h-3 w-3" />
                          <span className="font-medium">
                            {calculateSavings(product.price, product.marketPrice)}% off
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <Button className="flex-1" size="sm" onClick={() => handleAddToCart(product.name)}>
                      <ShoppingCart className="h-4 w-4 mr-2" />
                      Add to Cart
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => handleContactFarmer(product.farmer)}>
                      <Phone className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button size="lg" className="bg-gradient-to-r from-primary to-accent hover:opacity-90" onClick={() => navigate('/dashboard')}>
            View Full Marketplace
          </Button>
        </div>
      </div>
    </section>
  );
};

export default MarketplacePreview;