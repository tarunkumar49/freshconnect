import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Sprout, ShoppingCart, Building2, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const UserTypeSelection = () => {
  const navigate = useNavigate();

  const handleUserTypeSelection = (userType: string, title: string) => {
    navigate(`/dashboard?type=${userType}`);
  };
  const userTypes = [
    {
      id: "farmer",
      title: "I'm a Farmer",
      description: "Sell your produce directly to consumers and businesses. No middleman, better prices.",
      icon: Sprout,
      features: [
        "List your crops and produce",
        "Set your own prices",
        "Direct communication with buyers",
        "Track your sales and earnings",
        "AI crop recommendations"
      ],
      buttonText: "Join as Farmer",
      gradient: "from-primary to-primary/80"
    },
    {
      id: "consumer",
      title: "I'm a Consumer",
      description: "Buy fresh produce directly from local farmers. Know exactly where your food comes from.",
      icon: ShoppingCart,
      features: [
        "Browse fresh produce by harvest date",
        "Compare prices with local markets",
        "Order small quantities (kg level)",
        "Multiple payment options",
        "Track your deliveries"
      ],
      buttonText: "Start Shopping",
      gradient: "from-accent to-accent/80"
    },
    {
      id: "wholesale",
      title: "I'm a Business",
      description: "Source bulk produce for your restaurant, cafe, or event. Connect directly with farmers.",
      icon: Building2,
      features: [
        "Post your bulk requirements",
        "Connect with multiple farmers",
        "Negotiate directly with suppliers",
        "Consistent supply partnerships",
        "Wholesale pricing"
      ],
      buttonText: "Get Wholesale Access",
      gradient: "from-secondary-foreground to-muted-foreground"
    }
  ];

  return (
    <section className="py-20 px-6 bg-gradient-fresh">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Choose Your Journey</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Whether you're growing, buying, or running a business, we've got you covered
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {userTypes.map((type) => {
            const IconComponent = type.icon;
            return (
              <Card key={type.id} className="relative overflow-hidden group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                <div className={`absolute inset-0 bg-gradient-to-br ${type.gradient} opacity-5 group-hover:opacity-10 transition-opacity`} />
                
                <CardHeader className="relative">
                  <div className={`w-16 h-16 bg-gradient-to-br ${type.gradient} rounded-2xl flex items-center justify-center mb-4`}>
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-2xl">{type.title}</CardTitle>
                  <CardDescription className="text-base">
                    {type.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="relative">
                  <ul className="space-y-3 mb-8">
                    {type.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button 
                    className={`w-full bg-gradient-to-r ${type.gradient} hover:opacity-90 text-white group`}
                    size="lg"
                    onClick={() => handleUserTypeSelection(type.id, type.title)}
                  >
                    {type.buttonText}
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="text-center mt-16">
          <Card className="inline-block p-6 bg-primary/5 border-primary/20">
            <p className="text-muted-foreground mb-4">
              Not sure which option is right for you?
            </p>
            <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground" onClick={() => navigate('/dashboard')}>
              Learn More About Our Platform
            </Button>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default UserTypeSelection;