import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Sprout, Users, Truck, TrendingUp } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import heroImage from "@/assets/hero-farm.jpg";
import produceImage from "@/assets/fresh-produce.jpg";

const Hero = () => {
  const navigate = useNavigate();
  const { user, signOut } = useAuth();





  const handleStartShopping = () => {
    navigate('/dashboard?type=consumer');
  };

  const handleJoinFarmer = () => {
    navigate('/dashboard?type=farmer');
  };



  return (
    <div className="relative min-h-screen">
      {/* Hero Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/70 to-background/30" />
      </div>

      {/* Navigation */}
      <nav className="relative z-10 flex items-center justify-between p-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <Sprout className="h-8 w-8 text-primary" />
          <span className="text-2xl font-bold text-foreground">FreshConnect</span>
        </div>
        <div className="flex items-center gap-4">
          {user ? (
            <>
              <Button variant="ghost" onClick={() => navigate('/dashboard')}>Dashboard</Button>
              <Button variant="outline" onClick={signOut}>Logout</Button>
            </>
          ) : (
            <>
              <Button variant="ghost" onClick={() => navigate('/auth')}>Login</Button>
              <Button onClick={() => navigate('/auth?mode=signup')}>Sign Up</Button>
            </>
          )}
        </div>
      </nav>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Connect Farmers
              <span className="block text-primary">Direct to You</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Skip the middleman. Get fresh, quality produce directly from local farmers. 
              Fair prices for farmers, fresh food for you.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Button size="lg" className="bg-gradient-to-r from-primary to-accent hover:opacity-90" onClick={handleStartShopping}>
                Start Shopping
              </Button>
              <Button size="lg" variant="outline" onClick={handleJoinFarmer}>
                Join as Farmer
              </Button>
              <Button size="lg" variant="secondary" onClick={() => navigate('/dashboard?type=wholesale')}>
                Business Orders
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">500+</div>
                <div className="text-sm text-muted-foreground">Active Farmers</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">2K+</div>
                <div className="text-sm text-muted-foreground">Happy Customers</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">50+</div>
                <div className="text-sm text-muted-foreground">Crop Varieties</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <Card className="p-8 bg-card/95 backdrop-blur-sm shadow-2xl">
              <img 
                src={produceImage} 
                alt="Fresh organic produce" 
                className="w-full h-64 object-cover rounded-lg mb-6"
              />
              <h3 className="text-2xl font-semibold mb-4">Fresh from Farm to Table</h3>
              <p className="text-muted-foreground mb-6">
                Every product comes with harvest date transparency and direct farmer contact.
              </p>
              <div className="flex items-center justify-between text-sm">
                <span className="text-primary font-medium">Harvested: Today</span>
                <span className="text-accent font-medium">30% Below Market</span>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <Card className="p-6 text-center bg-card/95 backdrop-blur-sm hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Sprout className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold mb-2">For Farmers</h3>
            <p className="text-sm text-muted-foreground">Sell directly, get fair prices, no middleman cuts</p>
          </Card>

          <Card className="p-6 text-center bg-card/95 backdrop-blur-sm hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Users className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold mb-2">For Consumers</h3>
            <p className="text-sm text-muted-foreground">Fresh produce at fair prices with harvest transparency</p>
          </Card>

          <Card className="p-6 text-center bg-card/95 backdrop-blur-sm hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Truck className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold mb-2">Bulk Orders</h3>
            <p className="text-sm text-muted-foreground">Perfect for restaurants, cafes, and event organizers</p>
          </Card>

          <Card className="p-6 text-center bg-card/95 backdrop-blur-sm hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold mb-2">AI Insights</h3>
            <p className="text-sm text-muted-foreground">Smart recommendations and market price comparisons</p>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Hero;