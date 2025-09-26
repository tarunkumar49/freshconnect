import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

interface Product {
  id: string;
  name: string;
  price_per_unit: number;
  minimum_order: number;
  quantity: number;
  unit_type: string;
}

interface PurchaseDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  product: Product | null;
}

const PurchaseDialog = ({ open, onOpenChange, product }: PurchaseDialogProps) => {
  const [quantity, setQuantity] = useState(product?.minimum_order || 1);
  const [address, setAddress] = useState('');
  const { toast } = useToast();

  const totalCost = quantity * (product?.price_per_unit || 0);

  const handlePurchase = () => {
    if (!address.trim()) {
      toast({
        title: "Address Required",
        description: "Please enter your delivery address"
      });
      return;
    }

    // Store purchase request
    const requests = JSON.parse(localStorage.getItem('purchaseRequests') || '[]');
    const newRequest = {
      id: Date.now(),
      productId: product.id,
      productName: product.name,
      quantity,
      address,
      totalCost,
      buyerName: 'Consumer',
      timestamp: new Date().toISOString()
    };
    requests.push(newRequest);
    localStorage.setItem('purchaseRequests', JSON.stringify(requests));
    
    toast({
      title: "Order Placed!",
      description: `Order for ${quantity} ${product.unit_type} of ${product.name} placed. Total: ₹${totalCost}. Farmer contact: +91-9876543210`
    });
    
    onOpenChange(false);
    setQuantity(product?.minimum_order || 1);
    setAddress('');
  };

  if (!product) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Purchase {product.name}</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <div>
            <Label>Quantity ({product.unit_type})</Label>
            <Input
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              min={product.minimum_order}
              max={product.quantity}
            />
            <p className="text-xs text-muted-foreground mt-1">
              Min: {product.minimum_order}, Available: {product.quantity}
            </p>
          </div>

          <div>
            <Label>Delivery Address</Label>
            <Textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Enter your complete delivery address"
              rows={3}
            />
          </div>

          <div className="bg-gray-50 p-3 rounded-lg">
            <div className="flex justify-between text-sm">
              <span>Price per {product.unit_type}:</span>
              <span>₹{product.price_per_unit}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Quantity:</span>
              <span>{quantity} {product.unit_type}</span>
            </div>
            <div className="flex justify-between font-bold text-lg border-t pt-2 mt-2">
              <span>Total Cost:</span>
              <span>₹{totalCost}</span>
            </div>
          </div>

          <Button onClick={handlePurchase} className="w-full">
            Place Order
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PurchaseDialog;