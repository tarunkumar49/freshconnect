import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Truck, Package, MapPin, Calendar, Phone } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import DashboardLayout from '@/components/layout/DashboardLayout';

const WholesaleDashboard = () => {
  const [bulkProducts, setBulkProducts] = useState([]);
  const { toast } = useToast();

  useEffect(() => {
    const allBulkProducts = [];
    
    // Get all localStorage keys that start with 'farmerProducts_'
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith('farmerProducts_')) {
        const products = localStorage.getItem(key);
        if (products) {
          const parsedProducts = JSON.parse(products)
            .filter(product => product.is_bulk)
            .map(product => ({
              ...product,
              profiles: { full_name: 'Local Farmer', location: 'India', phone_number: '+91-9876543210' }
            }));
          allBulkProducts.push(...parsedProducts);
        }
      }
    }
    
    setBulkProducts(allBulkProducts);
  }, []);

  const contactFarmer = (farmerName: string, phoneNumber: string) => {
    if (phoneNumber) {
      // In a real app, this could open a dialer or messaging app
      toast({
        title: "Contact Information",
        description: `Call ${farmerName} at ${phoneNumber}`
      });
    } else {
      toast({
        title: "Contact Farmer",
        description: `Contact feature with ${farmerName} will be available soon!`
      });
    }
  };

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
            <h1 className="text-3xl font-bold">Bulk Marketplace</h1>
            <p className="text-muted-foreground">Wholesale quantities directly from farmers</p>
          </div>

        </div>

        {
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bulkProducts.map((product) => (
              <Card key={product.id} className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div className="text-4xl mb-2">📦</div>
                    <div className="flex gap-1">
                      <Badge variant="secondary" className="text-xs">
                        Bulk
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        Wholesale
                      </Badge>
                    </div>
                  </div>
                  
                  <CardTitle className="text-xl">{product.name}</CardTitle>
                  
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>{product.profiles?.full_name}</span>
                    <span>•</span>
                    <span>{product.profiles?.location}</span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-sm">
                    <Truck className="h-4 w-4 text-primary" />
                    <span className="font-medium">{product.quantity} {product.unit_type} available</span>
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
                        <div className="text-sm font-medium text-green-600">
                          Total value: ₹{(product.price_per_unit * product.quantity).toLocaleString()}
                        </div>
                      </div>
                    </div>

                    <Button 
                      className="w-full" 
                      onClick={() => contactFarmer(product.profiles?.full_name, product.profiles?.phone_number)}
                    >
                      <Phone className="h-4 w-4 mr-2" />
                      Contact Farmer
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        }

        {bulkProducts.length === 0 && (
          <div className="text-center py-12">
            <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">No bulk products available at the moment</p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default WholesaleDashboard;