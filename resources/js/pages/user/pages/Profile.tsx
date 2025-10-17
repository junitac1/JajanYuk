import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./../components/ui/tabs";
import { BrowserRouter } from 'react-router-dom';
import { 
  User, 
  MapPin, 
  Phone, 
  Mail, 
  Calendar,
  Star,
  Heart,
  ShoppingBag,
  Settings,
  Award,
  Utensils,
  Leaf
} from "lucide-react";
import foodieHero from "../assets/popular-dishes.jpg";

const UserProfile = () => {
  const [isEditing, setIsEditing] = useState(false);

  const recentOrders = [
    { id: "1", date: "2024-09-20", items: ["Truffle Oil", "Organic Pasta"], total: "$45.99", status: "Delivered" },
    { id: "2", date: "2024-09-18", items: ["Artisan Cheese", "Sourdough Bread"], total: "$32.50", status: "Delivered" },
    { id: "3", date: "2024-09-15", items: ["Premium Olive Oil", "Sea Salt"], total: "$28.75", status: "Processing" },
  ];

  const favorites = [
    { name: "Truffle Infused Honey", price: "$24.99", image: "🍯" },
    { name: "Aged Balsamic Vinegar", price: "$18.50", image: "🫙" },
    { name: "Organic Quinoa", price: "$12.99", image: "🌾" },
    { name: "Himalayan Pink Salt", price: "$8.75", image: "🧂" },
  ];

  const preferences = [
    { type: "Dietary", tags: ["Organic", "Gluten-Free", "Vegan-Friendly"] },
    { type: "Cuisine", tags: ["Mediterranean", "Asian Fusion", "Farm-to-Table"] },
    { type: "Allergies", tags: ["Nut-Free", "Dairy-Free"] },
  ];

  return (
    <BrowserRouter>
    <div className="min-h-screen bg-background">
        <Header />
      {/* Hero Section */}
      <div className="relative h-64 bg-gradient-to-r from-primary/10 to-primary/5 overflow-hidden">
        <img 
          src={foodieHero} 
          alt="Gourmet ingredients and artisanal foods" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent" />
        <div className="absolute bottom-6 left-6 flex items-end gap-4">
          <Avatar className="h-24 w-24 border-4 border-background shadow-lg">
            <AvatarImage src="/placeholder-avatar.jpg" />
            <AvatarFallback className="bg-primary text-primary-foreground text-2xl font-bold">
              JS
            </AvatarFallback>
          </Avatar>
          <div className="text-foreground mb-2">
            <h1 className="text-3xl font-bold">Jamie Smith</h1>
            <p className="text-muted-foreground flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              Member since March 2023
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        <Tabs defaultValue="profile" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="profile" className="flex items-center gap-2">
              <User className="h-4 w-4" />
              Profile
            </TabsTrigger>
            <TabsTrigger value="orders" className="flex items-center gap-2">
              <ShoppingBag className="h-4 w-4" />
              Orders
            </TabsTrigger>
            <TabsTrigger value="favorites" className="flex items-center gap-2">
              <Heart className="h-4 w-4" />
              Favorites
            </TabsTrigger>
            <TabsTrigger value="preferences" className="flex items-center gap-2">
              <Utensils className="h-4 w-4" />
              Preferences
            </TabsTrigger>
            <TabsTrigger value="rewards" className="flex items-center gap-2">
              <Award className="h-4 w-4" />
              Rewards
            </TabsTrigger>
          </TabsList>

          {/* Profile Tab */}
          <TabsContent value="profile">
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <User className="h-5 w-5" />
                    Personal Information
                  </CardTitle>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setIsEditing(!isEditing)}
                  >
                    {isEditing ? "Save" : "Edit"}
                  </Button>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input 
                      id="name" 
                      defaultValue="Jamie Smith" 
                      disabled={!isEditing}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="email">Email</Label>
                    <Input 
                      id="email" 
                      type="email" 
                      defaultValue="jamie.smith@email.com" 
                      disabled={!isEditing}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input 
                      id="phone" 
                      defaultValue="+1 (555) 123-4567" 
                      disabled={!isEditing}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="address">Address</Label>
                    <Input 
                      id="address" 
                      defaultValue="123 Culinary Lane, Foodie City, FC 12345" 
                      disabled={!isEditing}
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Settings className="h-5 w-5" />
                    Account Settings
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <h4 className="font-medium">Email Notifications</h4>
                      <p className="text-sm text-muted-foreground">Receive updates about orders and promotions</p>
                    </div>
                    <Button variant="outline" size="sm">Manage</Button>
                  </div>
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <h4 className="font-medium">Privacy Settings</h4>
                      <p className="text-sm text-muted-foreground">Control your data and profile visibility</p>
                    </div>
                    <Button variant="outline" size="sm">Configure</Button>
                  </div>
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <h4 className="font-medium">Two-Factor Authentication</h4>
                      <p className="text-sm text-muted-foreground">Add extra security to your account</p>
                    </div>
                    <Button variant="outline" size="sm">Enable</Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Orders Tab */}
          <TabsContent value="orders">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ShoppingBag className="h-5 w-5" />
                  Recent Orders
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentOrders.map((order) => (
                    <div key={order.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-medium">Order #{order.id}</span>
                          <Badge variant={order.status === "Delivered" ? "default" : "secondary"}>
                            {order.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{order.items.join(", ")}</p>
                        <p className="text-sm text-muted-foreground">{order.date}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-primary">{order.total}</p>
                        <Button variant="outline" size="sm" className="mt-2">
                          View Details
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Favorites Tab */}
          <TabsContent value="favorites">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="h-5 w-5" />
                  Favorite Products
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                  {favorites.map((item, index) => (
                    <div key={index} className="border rounded-lg p-4 text-center space-y-2">
                      <div className="text-4xl">{item.image}</div>
                      <h4 className="font-medium">{item.name}</h4>
                      <p className="text-primary font-semibold">{item.price}</p>
                      <Button variant="outline" size="sm" className="w-full">
                        Add to Cart
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Preferences Tab */}
          <TabsContent value="preferences">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Utensils className="h-5 w-5" />
                  Food Preferences
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {preferences.map((pref, index) => (
                  <div key={index} className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Leaf className="h-4 w-4 text-primary" />
                      <h4 className="font-medium">{pref.type}</h4>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {pref.tags.map((tag, tagIndex) => (
                        <Badge key={tagIndex} variant="secondary" className="bg-primary/10 text-primary">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
                <Button className="mt-4">Update Preferences</Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Rewards Tab */}
          <TabsContent value="rewards">
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Award className="h-5 w-5" />
                    Rewards Points
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-center space-y-4">
                  <div className="space-y-2">
                    <div className="text-4xl font-bold text-primary">2,480</div>
                    <p className="text-muted-foreground">Available Points</p>
                  </div>
                  <div className="bg-primary/5 rounded-lg p-4">
                    <div className="flex items-center justify-between text-sm">
                      <span>Progress to next reward</span>
                      <span className="font-medium">520 points to go</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2 mt-2">
                      <div className="bg-primary h-2 rounded-full" style={{ width: '75%' }}></div>
                    </div>
                  </div>
                  <Button className="w-full">Redeem Points</Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Star className="h-5 w-5" />
                    Member Status
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center">
                    <Badge className="bg-primary text-primary-foreground text-lg px-4 py-2">
                      Gold Member
                    </Badge>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Free shipping on orders $50+</span>
                      <span className="text-primary">✓</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Early access to sales</span>
                      <span className="text-primary">✓</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">2x points on specialty items</span>
                      <span className="text-primary">✓</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Personal food concierge</span>
                      <span className="text-muted-foreground">Platinum</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
        <Footer />
    </div>
    </BrowserRouter>
  );
};

export default UserProfile;