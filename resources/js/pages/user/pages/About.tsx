import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Users, Award, Heart, ChefHat, Leaf } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: <Heart className="h-6 w-6" />,
      title: "Made with Love",
      description: "Every dish is prepared with passion and care by our experienced chefs"
    },
    {
      icon: <Leaf className="h-6 w-6" />,
      title: "Fresh Ingredients",
      description: "We source the finest local ingredients for authentic Indonesian flavors"
    },
    {
      icon: <ChefHat className="h-6 w-6" />,
      title: "Traditional Recipes",
      description: "Authentic family recipes passed down through generations"
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: "Fast Delivery",
      description: "Hot, fresh meals delivered to your door within 30 minutes"
    }
  ];

  const stats = [
    { number: "10,000+", label: "Happy Customers" },
    { number: "50+", label: "Menu Items" },
    { number: "5", label: "Years Experience" },
    { number: "4.8", label: "Average Rating" }
  ];

  const team = [
    {
      name: "Chef Ahmad",
      role: "Head Chef",
      description: "Master of traditional Indonesian cuisine with 15+ years experience",
      image: "/placeholder.svg"
    },
    {
      name: "Sarah Lim", 
      role: "Operations Manager",
      description: "Ensures every order meets our high quality standards",
      image: "/placeholder.svg"
    },
    {
      name: "Budi Santoso",
      role: "Delivery Manager", 
      description: "Coordinates our fast and reliable delivery network",
      image: "/placeholder.svg"
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-warm py-16">
        <div className="container mx-auto px-4 text-center">
          <Badge variant="secondary" className="mb-4">
            🏠 Our Story
          </Badge>
          <h1 className="text-4xl lg:text-5xl font-bold text-warm-text mb-6">
            About jajanYuk
          </h1>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            Founded in 2019, jajanYuk began as a small family kitchen with a big dream: 
            to share authentic Indonesian flavors with food lovers everywhere. Today, 
            we're proud to serve thousands of customers with traditional recipes 
            made from the freshest ingredients.
          </p>
        </div>
      </section>

      {/* Our Mission */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-warm-text">
                Our Mission
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                We believe that great food brings people together. Our mission is to 
                preserve and share the rich culinary heritage of Indonesia while 
                embracing modern convenience and technology.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Every dish we prepare tells a story of tradition, flavor, and love. 
                From our kitchen to your table, we're committed to delivering not 
                just meals, but memorable experiences that celebrate Indonesian culture.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <Card key={index} className="text-center shadow-card">
                  <CardContent className="p-6">
                    <div className="text-3xl font-bold text-primary mb-2">
                      {stat.number}
                    </div>
                    <div className="text-muted-foreground text-sm">
                      {stat.label}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 bg-warm-bg">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-warm-text mb-4">
              Our Values
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              These core principles guide everything we do, from sourcing ingredients 
              to delivering your order.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="shadow-card hover:shadow-warm transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                    <div className="text-primary">
                      {value.icon}
                    </div>
                  </div>
                  <h3 className="font-semibold text-warm-text mb-2">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-4">
              👥 Meet the Team
            </Badge>
            <h2 className="text-3xl font-bold text-warm-text mb-4">
              The People Behind jajanYuk
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our passionate team is dedicated to bringing you the best Indonesian 
              food experience possible.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {team.map((member, index) => (
              <Card key={index} className="shadow-card hover:shadow-warm transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <div className="w-20 h-20 bg-gradient-primary rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-white text-2xl font-bold">
                      {member.name.charAt(0)}
                    </span>
                  </div>
                  <h3 className="font-semibold text-warm-text text-lg mb-1">
                    {member.name}
                  </h3>
                  <Badge variant="outline" className="mb-3">
                    {member.role}
                  </Badge>
                  <p className="text-muted-foreground text-sm">
                    {member.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Experience Authentic Indonesian Flavors?
          </h2>
          <p className="text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust jajanYuk for their 
            Indonesian food cravings. Order now and taste the difference!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/menu"
              className="bg-white text-primary hover:bg-white/90 px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              Browse Menu
            </a>
            <a
              href="/contact"
              className="border border-white text-white hover:bg-white hover:text-primary px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;