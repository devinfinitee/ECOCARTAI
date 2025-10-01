import { useRef, useEffect } from 'react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Loader2, ArrowRight } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import { useFeaturedProducts } from '@/hooks/useProducts';
import { GSAPAnimations } from '@/utils/animations';

export default function FeaturedProducts() {
  const { data: products, isLoading, error } = useFeaturedProducts(8);
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!GSAPAnimations.isGSAPReady() || !products) return;

    // Animate section entrance
    GSAPAnimations.fadeInUp([titleRef.current], {
      duration: 1.0,
      delay: 0.2
    });

    // Animate product cards with stagger
    const cards = gridRef.current?.children;
    if (cards) {
      GSAPAnimations.staggeredCards(Array.from(cards), {
        duration: 0.8,
        staggerAmount: 0.6,
        delay: 0.5
      });
    }
  }, [products]);

  if (isLoading) {
    return (
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center">
            <Loader2 className="w-8 h-8 animate-spin" />
            <span className="ml-2">Loading featured products...</span>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-muted-foreground">Failed to load featured products.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section ref={sectionRef} className="py-20 bg-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 
            ref={titleRef}
            className="text-4xl md:text-5xl font-bold text-foreground mb-4"
          >
            Featured Products
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover our handpicked selection of trending items from the FakeStore collection
          </p>
        </div>

        {/* Products Grid */}
        <div 
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-12"
        >
          {products?.slice(0, 8).map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isNew={product.id > 15} // Mark newer products as "new"
            />
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Link href="/shop">
            <Button 
              size="lg" 
              className="text-lg px-8 py-6 btn-enhanced magnetic-button focus-enhanced"
            >
              View All Products
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
