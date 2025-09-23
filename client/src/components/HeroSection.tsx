import { useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { GSAPAnimations } from '@/utils/animations';
import heroImage from '@assets/generated_images/Fashion_model_hero_image_55b70ccf.png';

interface HeroSectionProps {
  onShopNow?: () => void;
}

export default function HeroSection({ onShopNow }: HeroSectionProps) {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const backgroundRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!GSAPAnimations.isGSAPReady()) return;

    const tl = GSAPAnimations.createTimeline();
    
    if (tl && titleRef.current && subtitleRef.current && buttonRef.current && imageRef.current) {
      // Text reveal animation for title
      GSAPAnimations.textReveal(titleRef.current, { delay: 0.5 });
      
      // Slide in subtitle from left
      GSAPAnimations.slideInFromLeft(subtitleRef.current, { 
        duration: 0.8, 
        delay: 1.2,
        distance: 60
      });
      
      // Bounce in button
      GSAPAnimations.bounceIn(buttonRef.current, { 
        delay: 1.8,
        duration: 0.8
      });
      
      // Slide in image from right
      GSAPAnimations.slideInFromRight(imageRef.current, {
        duration: 1.2,
        delay: 0.3,
        distance: 100
      });
      
      // Add magnetic effect to button
      if (buttonRef.current) {
        GSAPAnimations.magneticEffect(buttonRef.current, { 
          strength: 0.2,
          duration: 0.3
        });
      }
      
      // Parallax effect for background elements
      if (backgroundRef.current) {
        GSAPAnimations.parallaxScroll(backgroundRef.current, 0.3);
      }
    }
  }, []);

  const handleShopNow = () => {
    onShopNow?.();
    console.log('Shop Now clicked');
  };

  return (
    <section id="home" className="relative min-h-[80vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-background to-muted/30">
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
          <div ref={imageRef} className="relative">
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

      {/* Background decoration with parallax */}
      <div 
        ref={backgroundRef}
        className="absolute inset-0 overflow-hidden pointer-events-none"
      >
        <div className="absolute top-20 right-20 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-primary/3 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-primary/2 rounded-full blur-2xl" />
      </div>
    </section>
  );
}