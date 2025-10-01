import { useState, useEffect, useRef } from 'react';
import { Search, Grid, List, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import Header from '@/components/Header';
import ProductCard from '@/components/ProductCard';
import Footer from '@/components/Footer';
import CartModal from '@/components/CartModal';
import { useProducts, useCategories, useProductsByCategory } from '@/hooks/useProducts';
import { Product } from '@/services/fakeStoreApi';
import { GSAPAnimations } from '@/utils/animations';

export default function Shop() {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [wishlist, setWishlist] = useState<Set<number>>(new Set());
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Animation refs
  const heroRef = useRef<HTMLDivElement>(null);
  const filtersRef = useRef<HTMLDivElement>(null);
  const productsGridRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);

  // Fetch data based on category selection
  const { data: allProducts, isLoading: loadingAll } = useProducts();
  const { data: categoryProducts, isLoading: loadingCategory } = useProductsByCategory(
    selectedCategory !== 'all' ? selectedCategory : ''
  );
  const { data: categories, isLoading: loadingCategories } = useCategories();

  const products = selectedCategory === 'all' ? allProducts : categoryProducts;
  const isLoading = selectedCategory === 'all' ? loadingAll : loadingCategory;

  const handleToggleWishlist = (productId: number) => {
    setWishlist(prev => {
      const newWishlist = new Set(prev);
      if (newWishlist.has(productId)) {
        newWishlist.delete(productId);
      } else {
        newWishlist.add(productId);
      }
      return newWishlist;
    });
  };

  const handleSearch = (query: string) => {
    setSearchTerm(query);
  };

  // Handle URL parameters for search and category
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const categoryParam = urlParams.get('category');
    const searchParam = urlParams.get('search');
    
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    }
    if (searchParam) {
      setSearchTerm(searchParam);
    }
  }, []);

  const filteredAndSortedProducts = products
    ?.filter((product: Product) =>
      product.title.toLowerCase().includes(searchTerm.toLowerCase())
    )
    ?.sort((a: Product, b: Product) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'rating':
          return b.rating.rate - a.rating.rate;
        case 'newest':
          return b.id - a.id;
        default:
          return 0;
      }
    }) || [];

  // Initial page animations
  useEffect(() => {
    // If GSAP is ready, animate elements
    if (GSAPAnimations.isGSAPReady()) {
      const tl = GSAPAnimations.createTimeline();
      
      // Animate hero section
      if (titleRef.current) {
        GSAPAnimations.fadeInUp(titleRef.current, { 
          delay: 0.2,
          duration: 1.0
        });
      }
      
      if (subtitleRef.current) {
        GSAPAnimations.fadeInUp(subtitleRef.current, { 
          delay: 0.4,
          duration: 1.0
        });
      }

      // Animate filters
      if (filtersRef.current) {
        GSAPAnimations.slideInFromLeft(filtersRef.current, {
          delay: 0.6,
          duration: 1.0
        });
      }
    }
    // If GSAP is not ready, elements will be visible by default (no opacity-0 class)
  }, []);

  // Animate products when they change
  useEffect(() => {
    if (!GSAPAnimations.isGSAPReady() || !productsGridRef.current || !filteredAndSortedProducts.length) return;

    const productCards = productsGridRef.current.children;
    if (productCards.length > 0) {
      // Reset and animate product cards
      GSAPAnimations.staggeredCards(Array.from(productCards), {
        duration: 0.6,
        staggerAmount: 0.4,
        delay: 0.1
      });
    }
  }, [filteredAndSortedProducts, viewMode]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header 
          onCartClick={() => setIsCartOpen(true)}
          onSearch={handleSearch}
        />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="flex flex-col items-center gap-4">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
            <span className="text-lg text-muted-foreground">Loading amazing products...</span>
            <div className="flex gap-2">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse delay-75"></div>
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse delay-150"></div>
            </div>
          </div>
        </div>
        <CartModal 
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header 
        onCartClick={() => setIsCartOpen(true)}
        onSearch={handleSearch}
      />
      
      {/* Hero Section */}
      <div ref={heroRef} className="bg-muted/30 py-8 md:py-12 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 ref={titleRef} className="text-3xl md:text-4xl font-bold text-center text-foreground">
            Shop
          </h1>
          <p ref={subtitleRef} className="text-base md:text-xl text-muted-foreground text-center mt-2 md:mt-4">
            Discover our latest collection from FakeStore API
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        {/* Filters and Search */}
        <div ref={filtersRef} className="flex flex-col gap-4 mb-6 md:mb-8">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            {/* Category Filter */}
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories?.map((category) => (
                  <SelectItem key={category} value={category} className="capitalize">
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="featured">Featured</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="rating">Highest Rated</SelectItem>
                <SelectItem value="newest">Newest</SelectItem>
              </SelectContent>
            </Select>

            <div className="flex border rounded-md self-start sm:self-auto">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('grid')}
                className="rounded-r-none"
              >
                <Grid className="w-4 h-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('list')}
                className="rounded-l-none"
              >
                <List className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div 
          ref={productsGridRef}
          className={`grid gap-6 transition-all duration-500 ${
            viewMode === 'grid' 
              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
              : 'grid-cols-1'
          }`}
        >
          {filteredAndSortedProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onToggleWishlist={handleToggleWishlist}
              isInWishlist={wishlist.has(product.id)}
            />
          ))}
        </div>

        {filteredAndSortedProducts.length === 0 && !isLoading && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">No products found matching your search.</p>
          </div>
        )}
      </div>
      
      <Footer />
      
      <CartModal 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
      />
    </div>
  );
}