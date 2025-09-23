import { useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import heroImage from '@assets/generated_images/Fashion_model_hero_image_55b70ccf.png';

interface HeroSectionProps {
  onShopNow?: () => void;
}

export default function HeroSection({ onShopNow }: HeroSectionProps) {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.gsap) {
      const tl = window.gsap.timeline();
      
      // Animate title
      tl.fromTo(titleRef.current, 
        { opacity: 0, y: 50 }, 
        { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }
      );
      
      // Animate subtitle
      tl.fromTo(subtitleRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
        "-=0.4"
      );
      
      // Animate button
      tl.fromTo(buttonRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
        "-=0.3"
      );
    }
  }, []);

  const handleShopNow = () => {
    onShopNow?.();
    console.log('Shop Now clicked');
  };

  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-background to-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-8">
            <h2 
              ref={titleRef}
              className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight"
              data-testid="text-hero-title"
            >
              Discover
              <br />
              the Latest Trends
            </h2>
            
            <p 
              ref={subtitleRef}
              className="text-xl md:text-2xl text-muted-foreground max-w-xl"
              data-testid="text-hero-subtitle"
            >
              Shop the latest styles and trends for women and men.
            </p>
            
            <div ref={buttonRef}>
              <Button 
                size="lg"
                className="text-lg px-8 py-6 hover-elevate active-elevate-2"
                onClick={handleShopNow}
                data-testid="button-shop-now"
              >
                Shop Now
              </Button>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <img
                src={heroImage}
                alt="Fashion model wearing trendy clothing"
                className="w-full h-auto object-cover"
                data-testid="img-hero"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-20 right-20 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-primary/3 rounded-full blur-3xl" />
    </section>
  );
}