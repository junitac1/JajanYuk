import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import Hero from "../components/sections/Hero";
// import FeaturedDeals from "../components/sections/FeaturedDeals";
import PopularDishes from "../components/sections/PopularDishes";
import BuildYourMeal from "../components/sections/BuildYourMeal";

const Home = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        {/* <FeaturedDeals /> */}
        <PopularDishes />
        <BuildYourMeal />
      </main>
      <Footer />
    </div>
  );
};

export default Home;