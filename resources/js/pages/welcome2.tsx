import { dashboard, login, register } from '@/routes';
import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import Header from "../pages/user/components/layout/Header"; 
import { BrowserRouter } from 'react-router-dom';
import Footer from "./user/components/layout/Footer";
import Hero from "./user/components/sections/Hero";
import PopularDishes from "./user/components/sections/PopularDishes";
import BuildYourMeal from "./user/components/sections/BuildYourMeal";


export default function Welcome() {
    const { auth } = usePage<SharedData>().props;

    return (
        <BrowserRouter>
            <div className="">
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
            </div>
        </BrowserRouter>
    );
}
