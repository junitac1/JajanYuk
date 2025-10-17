import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, ChefHat } from "lucide-react";
import { Link } from "react-router-dom";
import ingredients from "../../assets/ingredients.png";

const BuildYourMeal = () => {
  const steps = [
    {
      step: 1,
      title: "Choose Your Base",
      description: "Rice, noodles, or healthy quinoa"
    },
    {
      step: 2,
      title: "Pick Your Protein",
      description: "Chicken, beef, tofu, or seafood"
    },
    {
      step: 3,
      title: "Add Vegetables",
      description: "Fresh, seasonal vegetables"
    },
    {
      step: 4,
      title: "Select Sauce",
      description: "Traditional Indonesian sauces"
    }
  ];

  return (
    <section className="py-16 bg-gradient-warm">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <Badge variant="secondary" className="mb-4">
                🍽️ Customize Your Way
              </Badge>
              <h2 className="text-3xl lg:text-4xl font-bold text-warm-text">
                Build Your Dream Meal
              </h2>
              <p className="text-muted-foreground text-lg">
                Choose your crust, toppings, and sauces to make it just the way you love.
                Fresh ingredients prepared with authentic Indonesian flavors.
              </p>
            </div>

            {/* Steps */}
            <div className="grid grid-cols-2 gap-4">
              {steps.map((step) => (
                <Card key={step.step} className="shadow-card">
                  <CardContent className="p-4">
                    <div className="flex items-start space-x-3">
                      <div className="bg-primary text-primary-foreground w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                        {step.step}
                      </div>
                      <div>
                        <h4 className="font-semibold text-warm-text text-sm mb-1">
                          {step.title}
                        </h4>
                        <p className="text-xs text-muted-foreground">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-4">
              {/* <Link to="/customize" className="flex-1">
                <Button variant="hero" size="lg" className="w-full">
                  <ChefHat className="h-5 w-5 mr-2" />
                  Start Customizing
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Button>
              </Link> */}
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative z-10">
              <img
                src={ingredients}
                alt="Fresh Indonesian ingredients arranged in a circle"
                className="w-150 h-auto rounded-3xl shadow-warm"
              />
              
              {/* Floating Elements */}
              <div className="absolute top-4 right-4 bg-white rounded-2xl p-3 shadow-card hidden lg:block">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">100+</div>
                  <div className="text-xs text-muted-foreground">Combinations</div>
                </div>
              </div>
              
              <div className="absolute bottom-4 left-4 bg-white rounded-2xl p-3 shadow-card hidden lg:block">
                <div className="flex items-center space-x-2">
                  <ChefHat className="h-4 w-4 text-food-orange" />
                  <span className="text-xs font-medium text-warm-text">Chef's Choice</span>
                </div>
              </div>
            </div>
            
            {/* Background decoration */}
            <div className="absolute inset-0 bg-food-orange rounded-3xl transform -rotate-3 scale-105 opacity-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BuildYourMeal;