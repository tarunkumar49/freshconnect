import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Users, Truck, Sprout, ShoppingCart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const PlatformInfo = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="flex items-center px-6 py-4">
          <Button variant="ghost" onClick={() => navigate('/')}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8 space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">How FreshConnect Works</h1>
          <p className="text-xl text-muted-foreground">Connecting farmers directly with consumers and businesses</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <Sprout className="h-12 w-12 text-primary mb-4" />
              <CardTitle>For Farmers</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                <li>• Create your farmer profile</li>
                <li>• List your fresh produce with photos</li>
                <li>• Set your own prices</li>
                <li>• Get direct orders from consumers</li>
                <li>• No middleman - keep all profits</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <ShoppingCart className="h-12 w-12 text-primary mb-4" />
              <CardTitle>For Consumers</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                <li>• Browse fresh produce by location</li>
                <li>• See harvest dates and farmer info</li>
                <li>• Order directly from farmers</li>
                <li>• Get better prices than markets</li>
                <li>• Support local agriculture</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Truck className="h-12 w-12 text-primary mb-4" />
              <CardTitle>For Businesses</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                <li>• Access bulk quantities</li>
                <li>• Direct supplier relationships</li>
                <li>• Wholesale pricing</li>
                <li>• Consistent supply chains</li>
                <li>• Perfect for restaurants & cafes</li>
              </ul>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-center">Platform Benefits</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold mb-2">Transparency</h3>
                <p className="text-sm text-muted-foreground">Know exactly where your food comes from with harvest dates and farmer profiles</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Fair Pricing</h3>
                <p className="text-sm text-muted-foreground">Farmers get better prices, consumers pay less by cutting out middlemen</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Fresh Quality</h3>
                <p className="text-sm text-muted-foreground">Direct from farm delivery ensures maximum freshness and quality</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Local Support</h3>
                <p className="text-sm text-muted-foreground">Support local farmers and strengthen community food systems</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="text-center">
          <Button size="lg" onClick={() => navigate('/')}>
            Get Started Today
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PlatformInfo;