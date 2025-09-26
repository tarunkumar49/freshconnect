import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Plus, Package, TrendingUp, Users, Eye } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import DashboardLayout from '@/components/layout/DashboardLayout';
import AddProductDialog from '@/components/dialogs/AddProductDialog';

interface Product {
  id: string;
  name: string;
  quantity: number;
  unit_type: string;
  price_per_unit: number;
  harvest_date: string;
  minimum_order: number;
  is_bulk: boolean;
  is_active: boolean;
  image?: string;
}

const FarmerDashboard = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [purchaseRequests, setPurchaseRequests] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      const savedProducts = localStorage.getItem(`farmerProducts_${user.id}`);
      if (savedProducts) {
        setProducts(JSON.parse(savedProducts));
      }
    }

    // Load purchase requests
    const requests = JSON.parse(localStorage.getItem('purchaseRequests') || '[]');
    setPurchaseRequests(requests);
  }, [user]);

  const handleProductAdded = (productData: any) => {
    if (!user) return;

    const newProduct: Product = {
      id: Date.now().toString(),
      ...productData,
      is_active: true,
    };

    const updatedProducts = [...products, newProduct];
    setProducts(updatedProducts);
    localStorage.setItem(`farmerProducts_${user.id}`, JSON.stringify(updatedProducts));
  };

  const toggleProductStatus = (productId: string) => {
    if (!user) return;

    const updatedProducts = products.map(product =>
      product.id === productId
        ? { ...product, is_active: !product.is_active }
        : product
    );
    setProducts(updatedProducts);
    localStorage.setItem(`farmerProducts_${user.id}`, JSON.stringify(updatedProducts));
  };

  const totalProducts = products.length;
  const activeProducts = products.filter(p => p.is_active).length;
  const totalRevenue = purchaseRequests.reduce((sum: number, req: any) => sum + (req.totalCost || 0), 0);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Farmer Dashboard</h1>
            <p className="text-muted-foreground">Manage your products and track sales</p>
          </div>
          <Button onClick={() => setShowAddDialog(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Add Product
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Products</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalProducts}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Products</CardTitle>
              <Eye className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{activeProducts}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Purchase Requests</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{purchaseRequests.length}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹{totalRevenue}</div>
            </CardContent>
          </Card>
        </div>

        {/* Products List */}
        <Card>
          <CardHeader>
            <CardTitle>Your Products</CardTitle>
          </CardHeader>
          <CardContent>
            {products.length === 0 ? (
              <div className="text-center py-8">
                <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No products added yet</p>
                <Button onClick={() => setShowAddDialog(true)} className="mt-4">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Your First Product
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {products.map((product) => (
                  <div key={product.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="text-2xl">🌾</div>
                      <div>
                        <h3 className="font-semibold">{product.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          {product.quantity} {product.unit_type} • ₹{product.price_per_unit}/{product.unit_type}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={product.is_active ? "default" : "secondary"}>
                        {product.is_active ? "Active" : "Inactive"}
                      </Badge>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => toggleProductStatus(product.id)}
                      >
                        {product.is_active ? "Deactivate" : "Activate"}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Purchase Requests */}
        {purchaseRequests.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Recent Purchase Requests</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {purchaseRequests.slice(0, 5).map((request: any) => (
                  <div key={request.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <h3 className="font-semibold">{request.productName}</h3>
                      <p className="text-sm text-muted-foreground">
                        {request.quantity} units • {request.buyerName}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">₹{request.totalCost}</p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(request.timestamp).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        <AddProductDialog
          open={showAddDialog}
          onOpenChange={setShowAddDialog}
          onProductAdded={handleProductAdded}
        />
      </div>
    </DashboardLayout>
  );
};

export default FarmerDashboard;