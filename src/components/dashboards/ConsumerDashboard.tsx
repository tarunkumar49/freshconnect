import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Package, Star, MapPin, Calendar, ShoppingCart } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import DashboardLayout from '@/components/layout/DashboardLayout';
import PurchaseDialog from '@/components/dialogs/PurchaseDialog';

const ConsumerDashboard = () => {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showPurchaseDialog, setShowPurchaseDialog] = useState(false);
  const { toast } = useToast();

  const handleBuy = (product) => {
    setSelectedProduct(product);
    setShowPurchaseDialog(true);
  };

  useEffect(() => {
    const allProducts = [];
    
    // Get products from all farmers
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith('farmerProducts_')) {
        const farmerProducts = localStorage.getItem(key);
        if (farmerProducts) {
          const parsedProducts = JSON.parse(farmerProducts)
            .filter(product => product.is_active && !product.is_bulk)
            .map(product => ({
              ...product,
              profiles: { full_name: 'Local Farmer', location: 'India' }
            }));
          allProducts.push(...parsedProducts);
        }
      }
    }
    
    setProducts(allProducts);
  }, []);



  const calculateDaysFromHarvest = (harvestDate: string) => {
    const harvest = new Date(harvestDate);
    const today = new Date();
    const diffTime = Math.abs(today.getTime() - harvest.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Marketplace</h1>
            <p className="text-muted-foreground">Fresh produce directly from farmers</p>
          </div>

        </div>

        {
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <Card key={product.id} className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div className="text-4xl mb-2">🌾</div>
                    <Badge variant="secondary" className="text-xs">
                      Fresh
                    </Badge>
                  </div>
                  
                  <CardTitle className="text-xl">{product.name}</CardTitle>
                  
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>{product.profiles?.full_name || 'Local Farmer'}</span>
                    <span>•</span>
                    <span>{product.profiles?.location || 'India'}</span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-sm">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">4.8</span>
                    <span className="text-muted-foreground">• {product.quantity} {product.unit_type} available</span>
                  </div>
                </CardHeader>

                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="h-4 w-4 text-primary" />
                      <span className="text-primary font-medium">
                        Harvested: {calculateDaysFromHarvest(product.harvest_date)} days ago
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <div className="flex items-baseline gap-2">
                          <span className="text-2xl font-bold text-primary">
                            ₹{product.price_per_unit}
                          </span>
                          <span className="text-sm text-muted-foreground">/{product.unit_type}</span>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Min order: {product.minimum_order} {product.unit_type}
                        </div>
                      </div>
                    </div>

                    <Button 
                      className="w-full" 
                      onClick={() => handleBuy(product)}
                    >
                      <ShoppingCart className="h-4 w-4 mr-2" />
                      Buy Now
                    </Button>


                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        }

        {products.length === 0 && (
          <div className="text-center py-12">
            <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">No products available at the moment</p>
          </div>
        )}
        
        <PurchaseDialog
          open={showPurchaseDialog}
          onOpenChange={setShowPurchaseDialog}
          product={selectedProduct}
        />
      </div>
    </DashboardLayout>
  );
};

export default ConsumerDashboard;