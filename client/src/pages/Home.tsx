import { useState } from 'react';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import CategoriesSection from '@/components/CategoriesSection';
import NewArrivalsSection from '@/components/NewArrivalsSection';
import InfiniteScrollProducts from '../components/InfiniteScrollProducts';
import Footer from '@/components/Footer';
import CartModal from '@/components/CartModal';

// todo: remove mock functionality
interface CartItem {
  id: string;
  title: string;
  price: number;
  image: string;
  quantity: number;
  size?: string;
  color?: string;
}

export default function Home() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [wishlistItems, setWishlistItems] = useState<Set<string>>(new Set());

  const handleAddToCart = (productId: string) => {
    // todo: replace with actual product data
    const mockProduct = {
      id: productId,
      title: 'Sample Product',
      price: 59.99,
      image: '/api/placeholder/100/100',
      quantity: 1,
      size: 'M',
    };

    setCartItems(prev => {
      const existingItem = prev.find(item => item.id === productId);
      if (existingItem) {
        return prev.map(item =>
          item.id === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, mockProduct];
    });

    console.log('Added to cart:', productId);
  };

  const handleUpdateQuantity = (id: string, quantity: number) => {
    if (quantity === 0) {
      setCartItems(prev => prev.filter(item => item.id !== id));
    } else {
      setCartItems(prev => prev.map(item =>
        item.id === id ? { ...item, quantity } : item
      ));
    }
  };

  const handleRemoveItem = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlistItems(prev => {
      const newSet = new Set(prev);
      if (newSet.has(productId)) {
        newSet.delete(productId);
      } else {
        newSet.add(productId);
      }
      return newSet;
    });
    console.log('Wishlist toggled:', productId);
  };

  const handleSearch = (query: string) => {
    console.log('Search query:', query);
    // todo: implement search functionality
  };

  const handleShopNow = () => {
    console.log('Shop Now clicked');
    const shopSection = document.querySelector('#shop');
    if (shopSection) {
      shopSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCategoryClick = (category: string) => {
    console.log('Category clicked:', category);
    // todo: navigate to category page
  };

  const handleCheckout = () => {
    console.log('Checkout clicked');
    setIsCartOpen(false);
    // todo: navigate to checkout page
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        cartItemCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        onCartClick={() => setIsCartOpen(true)}
        onSearch={handleSearch}
      />
      
      <main className="flex-1">
        <HeroSection onShopNow={handleShopNow} />
        <CategoriesSection onCategoryClick={handleCategoryClick} />
        <NewArrivalsSection 
          onAddToCart={handleAddToCart}
          onToggleWishlist={handleToggleWishlist}
        />
        
        {/* Shop Section with Infinite Scroll */}
        <section id="shop" className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4" data-testid="text-shop-section-title">
                Shop All Products
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Discover our complete collection with infinite scrolling
              </p>
            </div>
            
            <InfiniteScrollProducts
              onAddToCart={handleAddToCart}
              onToggleWishlist={handleToggleWishlist}
            />
          </div>
        </section>
      </main>

      <Footer />

      <CartModal
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckout}
      />
    </div>
  );
}