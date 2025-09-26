import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';

import { useToast } from '@/hooks/use-toast';

interface ProductData {
  name: string;
  quantity: number;
  unit_type: string;
  price_per_unit: number;
  harvest_date: string;
  minimum_order: number;
  is_bulk: boolean;
  image: string;
}

interface AddProductDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onProductAdded: (productData: ProductData) => void;
}

const AddProductDialog = ({ open, onOpenChange, onProductAdded }: AddProductDialogProps) => {
  const [formData, setFormData] = useState({
    name: '',
    quantity: '',
    unit_type: '',
    price_per_unit: '',
    harvest_date: '',
    minimum_order: '',
    is_bulk: false,
    image: ''
  });
  const [loading, setLoading] = useState(false);

  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Simulate successful product addition
      const error = null;



      const productData = {
        name: formData.name,
        quantity: parseFloat(formData.quantity),
        unit_type: formData.unit_type,
        price_per_unit: parseFloat(formData.price_per_unit),
        harvest_date: formData.harvest_date,
        minimum_order: parseFloat(formData.minimum_order) || 1,
        is_bulk: formData.is_bulk,
        image: formData.image
      };

      onProductAdded(productData);

      toast({
        title: "Success",
        description: "Product added successfully!"
      });

      // Reset form
      setFormData({
        name: '',
        quantity: '',
        unit_type: '',
        price_per_unit: '',
        harvest_date: '',
        minimum_order: '',
        is_bulk: false,
        image: ''
      });

      onOpenChange(false);
    } catch (error) {
      toast({
        title: "Error",
        description: "An unexpected error occurred",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Add New Product</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Product Name</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="quantity">Quantity</Label>
              <Input
                id="quantity"
                type="number"
                step="0.01"
                value={formData.quantity}
                onChange={(e) => setFormData({...formData, quantity: e.target.value})}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="unit_type">Unit Type</Label>
              <Select value={formData.unit_type} onValueChange={(value) => setFormData({...formData, unit_type: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="Select unit" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="kg">Kg</SelectItem>
                  <SelectItem value="sack">Sack</SelectItem>
                  <SelectItem value="crate">Crate</SelectItem>
                  <SelectItem value="quintal">Quintal</SelectItem>
                  <SelectItem value="ton">Ton</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="price_per_unit">Price per Unit (₹)</Label>
            <Input
              id="price_per_unit"
              type="number"
              step="0.01"
              value={formData.price_per_unit}
              onChange={(e) => setFormData({...formData, price_per_unit: e.target.value})}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="harvest_date">Harvest Date</Label>
            <Input
              id="harvest_date"
              type="date"
              value={formData.harvest_date}
              onChange={(e) => setFormData({...formData, harvest_date: e.target.value})}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="minimum_order">Minimum Order</Label>
            <Input
              id="minimum_order"
              type="number"
              step="0.01"
              value={formData.minimum_order}
              onChange={(e) => setFormData({...formData, minimum_order: e.target.value})}
              placeholder="1"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="image">Product Image URL</Label>
            <Input
              id="image"
              type="url"
              value={formData.image}
              onChange={(e) => setFormData({...formData, image: e.target.value})}
              placeholder="https://example.com/image.jpg"
            />
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="is_bulk"
              checked={formData.is_bulk}
              onCheckedChange={(checked) => setFormData({...formData, is_bulk: checked as boolean})}
            />
            <Label htmlFor="is_bulk">This is a bulk/wholesale product</Label>
          </div>

          <div className="flex gap-2 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} className="flex-1">
              Cancel
            </Button>
            <Button type="submit" disabled={loading} className="flex-1">
              {loading ? 'Adding...' : 'Add Product'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddProductDialog;