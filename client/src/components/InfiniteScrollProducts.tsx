import { useState, useEffect, useRef, useCallback } from 'react';
import ProductCard from './ProductCard';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';

// Import all product images
import jacketImage from '@assets/generated_images/Denim_jacket_product_28d9af20.png';
import handbagImage from '@assets/generated_images/Brown_leather_handbag_17e683c3.png';
import headphonesImage from '@assets/generated_images/Black_wireless_headphones_44ab6ece.png';
import sneakersImage from '@assets/generated_images/Athletic_sneakers_product_3a4f495f.png';
import watchImage from '@assets/generated_images/Women\'s_luxury_watch_1808cbf3.png';
import coatImage from '@assets/generated_images/Women\'s_winter_coat_ba5aa252.png';
import sunglassesImage from '@assets/generated_images/Premium_sunglasses_820bd6d1.png';
import tshirtImage from '@assets/generated_images/Casual_t-shirt_collection_432d9e87.png';
import backpackImage from '@assets/generated_images/Designer_backpack_718e7723.png';

interface Product {
  id: string;
  title: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  reviewCount: number;
  isNew?: boolean;
  category: string;
}

interface InfiniteScrollProductsProps {
  onAddToCart?: (id: string) => void;
  onToggleWishlist?: (id: string) => void;
  category?: string;
  searchQuery?: string;
}

const allProducts: Product[] = [
  {
    id: '1',
    title: 'Stylish Denim Jacket',
    price: 59.99,
    originalPrice: 89.99,
    image: jacketImage,
    rating: 4.5,
    reviewCount: 124,
    isNew: true,
    category: 'clothing'
  },
  {
    id: '2',
    title: 'Premium Leather Handbag',
    price: 149.99,
    image: handbagImage,
    rating: 4.8,
    reviewCount: 89,
    isNew: true,
    category: 'accessories'
  },
  {
    id: '3',
    title: 'Wireless Headphones Pro',
    price: 199.99,
    originalPrice: 249.99,
    image: headphonesImage,
    rating: 4.7,
    reviewCount: 256,
    isNew: false,
    category: 'electronics'
  },
  {
    id: '4',
    title: 'Athletic Running Sneakers',
    price: 89.99,
    image: sneakersImage,
    rating: 4.6,
    reviewCount: 198,
    isNew: true,
    category: 'shoes'
  },
  {
    id: '5',
    title: 'Luxury Women\'s Watch',
    price: 299.99,
    originalPrice: 399.99,
    image: watchImage,
    rating: 4.9,
    reviewCount: 67,
    isNew: false,
    category: 'accessories'
  },
  {
    id: '6',
    title: 'Winter Wool Coat',
    price: 179.99,
    image: coatImage,
    rating: 4.4,
    reviewCount: 143,
    isNew: true,
    category: 'clothing'
  },
  {
    id: '7',
    title: 'Designer Sunglasses',
    price: 129.99,
    originalPrice: 159.99,
    image: sunglassesImage,
    rating: 4.3,
    reviewCount: 87,
    isNew: false,
    category: 'accessories'
  },
  {
    id: '8',
    title: 'Cotton T-Shirt Collection',
    price: 24.99,
    image: tshirtImage,
    rating: 4.2,
    reviewCount: 234,
    isNew: true,
    category: 'clothing'
  },
  {
    id: '9',
    title: 'Designer Travel Backpack',
    price: 119.99,
    image: backpackImage,
    rating: 4.7,
    reviewCount: 156,
    isNew: false,
    category: 'accessories'
  },
  {
    id: '10',
    title: 'Classic Blue Jeans',
    price: 69.99,
    originalPrice: 89.99,
    image: jacketImage,
    rating: 4.5,
    reviewCount: 189,
    isNew: false,
    category: 'clothing'
  },
  {
    id: '11',
    title: 'Wireless Earbuds',
    price: 79.99,
    image: headphonesImage,
    rating: 4.4,
    reviewCount: 298,
    isNew: true,
    category: 'electronics'
  },
  {
    id: '12',
    title: 'Leather Boots',
    price: 159.99,
    image: sneakersImage,
    rating: 4.6,
    reviewCount: 134,
    isNew: false,
    category: 'shoes'
  }
];

export default function InfiniteScrollProducts({ 
  onAddToCart, 
  onToggleWishlist, 
  category, 
  searchQuery 
}: InfiniteScrollProductsProps) {
  const [displayedProducts, setDisplayedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);
  const observer = useRef<IntersectionObserver>();
  const productsRef = useRef<HTMLDivElement>(null);

  const PRODUCTS_PER_PAGE = 8;

  const filteredProducts = allProducts.filter(product => {
    const matchesCategory = !category || product.category === category.toLowerCase();
    const matchesSearch = !searchQuery || 
      product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const loadMore = useCallback(async () => {
    if (loading || !hasMore) return;
    
    setLoading(true);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const startIndex = (page - 1) * PRODUCTS_PER_PAGE;
    const endIndex = startIndex + PRODUCTS_PER_PAGE;
    const newProducts = filteredProducts.slice(startIndex, endIndex);
    
    if (newProducts.length === 0) {
      setHasMore(false);
    } else {
      setDisplayedProducts(prev => [...prev, ...newProducts]);
      setPage(prev => prev + 1);
      
      // Animate new products
      if (typeof window !== 'undefined' && window.gsap && productsRef.current) {
        const newProductElements = productsRef.current.children;
        const startAnimationIndex = Math.max(0, newProductElements.length - newProducts.length);
        
        window.gsap.fromTo(
          Array.from(newProductElements).slice(startAnimationIndex),
          { opacity: 0, y: 50, scale: 0.9 },
          { 
            opacity: 1, 
            y: 0, 
            scale: 1, 
            duration: 0.6,
            stagger: 0.1,
            ease: "power2.out"
          }
        );
      }
    }
    
    setLoading(false);
  }, [loading, hasMore, page, filteredProducts]);

  const lastProductElementRef = useCallback((node: HTMLDivElement) => {
    if (loading) return;
    if (observer.current) observer.current.disconnect();
    
    observer.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && hasMore) {
        loadMore();
      }
    }, {
      rootMargin: '100px'
    });
    
    if (node) observer.current.observe(node);
  }, [loading, hasMore, loadMore]);

  // Reset products when category or search changes
  useEffect(() => {
    setDisplayedProducts([]);
    setPage(1);
    setHasMore(true);
    setLoading(false);
    
    // Load initial products
    const initialProducts = filteredProducts.slice(0, PRODUCTS_PER_PAGE);
    setDisplayedProducts(initialProducts);
    setPage(2);
    
    if (initialProducts.length < PRODUCTS_PER_PAGE || filteredProducts.length === 0) {
      setHasMore(false);
    }
  }, [category, searchQuery, filteredProducts.length]);

  // Initial load animation
  useEffect(() => {
    if (typeof window !== 'undefined' && window.gsap && productsRef.current && displayedProducts.length > 0) {
      window.gsap.fromTo(
        productsRef.current.children,
        { opacity: 0, y: 30, scale: 0.95 },
        { 
          opacity: 1, 
          y: 0, 
          scale: 1, 
          duration: 0.5,
          stagger: 0.1,
          ease: "power2.out"
        }
      );
    }
  }, [displayedProducts.length === PRODUCTS_PER_PAGE]); // Only on initial load

  if (filteredProducts.length === 0) {
    return (
      <div className="text-center py-12" data-testid="text-no-products">
        <p className="text-muted-foreground text-lg mb-4">
          {searchQuery ? `No products found for "${searchQuery}"` : 'No products found'}
        </p>
        <Button variant="outline" onClick={() => window.location.reload()}>
          Clear Filters
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div 
        ref={productsRef}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {displayedProducts.map((product, index) => (
          <div
            key={product.id}
            ref={index === displayedProducts.length - 1 ? lastProductElementRef : null}
            data-testid={`product-container-${product.id}`}
          >
            <ProductCard
              {...product}
              onAddToCart={onAddToCart}
              onToggleWishlist={onToggleWishlist}
            />
          </div>
        ))}
      </div>

      {/* Loading indicator */}
      {loading && (
        <div className="flex justify-center py-8" data-testid="loading-indicator">
          <div className="flex items-center space-x-3">
            <Loader2 className="w-6 h-6 animate-spin text-primary" />
            <span className="text-muted-foreground">Loading more products...</span>
          </div>
        </div>
      )}

      {/* End of results message */}
      {!hasMore && displayedProducts.length > 0 && (
        <div className="text-center py-8" data-testid="end-of-results">
          <p className="text-muted-foreground">You've seen all products!</p>
          <Button 
            variant="outline" 
            className="mt-4"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            data-testid="button-back-to-top"
          >
            Back to Top
          </Button>
        </div>
      )}
    </div>
  );
}