import { useState } from 'react';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import CategoriesSection from '@/components/CategoriesSection';
import NewArrivalsSection from '@/components/NewArrivalsSection';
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
    // todo: navigate to shop page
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