import { useState } from 'react';
import { useLocation } from 'wouter';
import { useCategories } from '@/hooks/useProducts';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import FeaturedProducts from '@/components/FeaturedProducts';
import Footer from '@/components/Footer';
import CartModal from '@/components/CartModal';

export default function Home() {
  const [, setLocation] = useLocation();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { data: categories } = useCategories();

  const handleCategoryClick = (category: string) => {
    setLocation(`/shop?category=${encodeURIComponent(category)}`);
  };

  const handleSearch = (query: string) => {
    setLocation(`/shop?search=${encodeURIComponent(query)}`);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header 
        onCartClick={() => setIsCartOpen(true)}
        onSearch={handleSearch}
      />
      
      <main className="flex-1">
        <HeroSection />
        
        {/* Categories Section */}
        <section className="py-12 md:py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 md:mb-16 fade-in">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-3 md:mb-4">
                Shop by Category
              </h2>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                Explore our diverse collection of products
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {categories?.map((category, index) => (
                <div
                  key={category}
                  onClick={() => handleCategoryClick(category)}
                  className="group cursor-pointer bg-card rounded-lg p-6 md:p-8 text-center hover-elevate transition-all duration-300 scale-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-12 h-12 md:w-16 md:h-16 mx-auto mb-3 md:mb-4 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <span className="text-xl md:text-2xl font-bold text-primary capitalize">
                      {category.charAt(0)}
                    </span>
                  </div>
                  <h3 className="text-base md:text-lg font-semibold text-foreground capitalize group-hover:text-primary transition-colors">
                    {category}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </section>
        
        <FeaturedProducts />
      </main>

      <Footer />
      
      <CartModal 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
      />
    </div>
  );
}