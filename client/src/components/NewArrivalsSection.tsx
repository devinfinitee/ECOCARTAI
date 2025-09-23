import { useEffect, useRef } from 'react';
import { GSAPAnimations } from '@/utils/animations';
import ProductCard from './ProductCard';
import jacketImage from '@assets/generated_images/Denim_jacket_product_28d9af20.png';
import handbagImage from '@assets/generated_images/Brown_leather_handbag_17e683c3.png';
import headphonesImage from '@assets/generated_images/Black_wireless_headphones_44ab6ece.png';

interface NewArrivalsSectionProps {
  onAddToCart?: (id: string) => void;
  onToggleWishlist?: (id: string) => void;
}

export default function NewArrivalsSection({ onAddToCart, onToggleWishlist }: NewArrivalsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const productsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!GSAPAnimations.isGSAPReady()) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Animate title with slide from left
            if (titleRef.current) {
              GSAPAnimations.slideInFromLeft(titleRef.current, {
                duration: 0.8,
                distance: 80
              });
            }
            
            // Animate product cards with advanced stagger
            if (productsRef.current?.children) {
              GSAPAnimations.staggeredCards(productsRef.current.children, {
                duration: 0.7,
                staggerAmount: 0.4,
                staggerFrom: "random",
                initialRotate: 3
              });
            }
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // todo: remove mock functionality
  const products = [
    {
      id: '1',
      title: 'Stylish Denim Jacket',
      price: 59.99,
      originalPrice: 89.99,
      image: jacketImage,
      rating: 4.5,
      reviewCount: 124,
      isNew: true,
    },
    {
      id: '2',
      title: 'Premium Leather Handbag',
      price: 149.99,
      image: handbagImage,
      rating: 4.8,
      reviewCount: 89,
      isNew: true,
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
    },
    {
      id: '4',
      title: 'Classic Denim Jacket',
      price: 79.99,
      image: jacketImage,
      rating: 4.3,
      reviewCount: 67,
      isNew: true,
    },
  ];

  return (
    <section id="new-arrivals" ref={sectionRef} className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 
          ref={titleRef}
          className="text-4xl md:text-5xl font-bold text-center text-foreground mb-16"
          data-testid="text-new-arrivals-title"
        >
          New Arrivals
        </h2>
        
        <div 
          ref={productsRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {products.map((product) => (
            <ProductCard
              key={product.id}
              {...product}
              onAddToCart={onAddToCart}
              onToggleWishlist={onToggleWishlist}
            />
          ))}
        </div>
      </div>
    </section>
  );
}