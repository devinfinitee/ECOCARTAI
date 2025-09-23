import { useEffect, useRef } from 'react';
import CategoryCard from './CategoryCard';
import clothingImage from '@assets/generated_images/Women\'s_clothing_category_f4f177be.png';
import shoesImage from '@assets/generated_images/Shoes_category_image_b62de49d.png';
import accessoriesImage from '@assets/generated_images/Accessories_category_image_6af8548a.png';
import headphonesImage from '@assets/generated_images/Black_wireless_headphones_44ab6ece.png';

interface CategoriesSectionProps {
  onCategoryClick?: (category: string) => void;
}

export default function CategoriesSection({ onCategoryClick }: CategoriesSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.gsap) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const tl = window.gsap.timeline();
              
              // Animate title
              tl.fromTo(titleRef.current,
                { opacity: 0, y: 30 },
                { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
              );
              
              // Animate cards with stagger
              tl.fromTo(cardsRef.current?.children,
                { opacity: 0, y: 50, scale: 0.9 },
                { 
                  opacity: 1, 
                  y: 0, 
                  scale: 1,
                  duration: 0.5, 
                  stagger: 0.1,
                  ease: "power2.out"
                },
                "-=0.3"
              );
            }
          });
        },
        { threshold: 0.1 }
      );

      if (sectionRef.current) {
        observer.observe(sectionRef.current);
      }

      return () => observer.disconnect();
    }
  }, []);

  const categories = [
    { title: 'Clothing', image: clothingImage },
    { title: 'Shoes', image: shoesImage },
    { title: 'Accessories', image: accessoriesImage },
    { title: 'Electronics', image: headphonesImage },
  ];

  return (
    <section ref={sectionRef} className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 
          ref={titleRef}
          className="text-4xl md:text-5xl font-bold text-center text-foreground mb-16"
          data-testid="text-categories-title"
        >
          Categories
        </h2>
        
        <div 
          ref={cardsRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {categories.map((category) => (
            <CategoryCard
              key={category.title}
              title={category.title}
              image={category.image}
              onClick={() => onCategoryClick?.(category.title)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}