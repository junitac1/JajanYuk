import { usePage } from "@inertiajs/react";
import { useEffect } from "react";

const NotFound = () => {
  const { url } = usePage(); // dapetin URL saat ini

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", url);
  }, [url]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-warm">
      <div className="text-center max-w-md mx-auto p-8">
        <div className="gradient-primary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
          <span className="text-white font-bold text-2xl">404</span>
        </div>
        <h1 className="text-4xl font-bold mb-4 text-warm-text">Page Not Found</h1>
        <p className="text-muted-foreground mb-6">
          Oops! The page you're looking for doesn't exist. 
          Let's get you back to some delicious food!
        </p>
        <a 
          href="/user" 
          className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
        >
          Return to Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
