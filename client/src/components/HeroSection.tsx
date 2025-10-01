import { useEffect, useRef } from 'react';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { GSAPAnimations } from '@/utils/animations';
import heroImage from '@assets/generated_images/Fashion_model_hero_image_55b70ccf.png';

interface HeroSectionProps {
  onShopNow?: () => void;
}

export default function HeroSection({ onShopNow }: HeroSectionProps) {
  const [, setLocation] = useLocation();
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const backgroundRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!GSAPAnimations.isGSAPReady()) return;

    const tl = GSAPAnimations.createTimeline();
    
    if (tl && titleRef.current && subtitleRef.current && buttonRef.current && imageRef.current) {
      // Text reveal animation for title with improved timing
      GSAPAnimations.textReveal(titleRef.current, { 
        delay: 0.3,
        duration: 0.06,
        stagger: 0.025
      });
      
      // Slide in subtitle from left with smoother transition
      GSAPAnimations.slideInFromLeft(subtitleRef.current, { 
        duration: 1.0, 
        delay: 1.5,
        distance: 80,
        ease: "power3.out"
      });
      
      // Bounce in button with better timing
      GSAPAnimations.bounceIn(buttonRef.current, { 
        delay: 2.2,
        duration: 0.9
      });
      
      // Slide in image from right with smoother motion
      GSAPAnimations.slideInFromRight(imageRef.current, {
        duration: 1.4,
        delay: 0.1,
        distance: 120,
        ease: "power3.out"
      });
      
      // Add magnetic effect to button with refined settings
      if (buttonRef.current) {
        GSAPAnimations.magneticEffect(buttonRef.current, { 
          strength: 0.15,
          duration: 0.4,
          resetDuration: 0.6
        });
      }
      
      // Parallax effect for background elements
      if (backgroundRef.current) {
        GSAPAnimations.parallaxScroll(backgroundRef.current, 0.2);
      }
    }
  }, []);

  const handleShopNow = () => {
    if (onShopNow) {
      onShopNow();
    } else {
      setLocation('/shop');
    }
    console.log('Shop Now clicked');
  };

  return (
    <section id="home" className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-background to-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <div className="flex flex-col justify-center space-y-10 lg:pr-8">
            <div className="space-y-6">
              <h1 
                ref={titleRef}
                className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight tracking-tight"
                data-testid="text-hero-title"
              >
                Discover <span className="text-primary">the Latest</span> Trends
              </h1>
              
              <p 
                ref={subtitleRef}
                className="text-xl md:text-2xl lg:text-3xl text-muted-foreground max-w-2xl leading-relaxed font-light"
                data-testid="text-hero-subtitle"
              >
                Shop the latest styles and trends for women and men with our curated collection.
              </p>
            </div>
            
            <div ref={buttonRef} className="flex items-center gap-6">
              <Button 
                size="lg"
                className="text-lg px-10 py-7 rounded-full font-semibold btn-enhanced magnetic-button focus-enhanced shadow-lg hover:shadow-xl bg-primary text-primary-foreground"
                onClick={handleShopNow}
                data-testid="button-shop-now"
              >
                Shop Now
              </Button>
              <div className="hidden sm:flex items-center gap-3 text-muted-foreground">
                <div className="w-16 h-px bg-gradient-to-r from-transparent via-muted-foreground/40 to-transparent"></div>
                <span className="text-sm font-medium tracking-wide">Explore Collection</span>
              </div>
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