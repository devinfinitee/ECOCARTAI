import { useState } from 'react';
import { Star, Heart, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface ProductCardProps {
  id: string;
  title: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  reviewCount: number;
  isNew?: boolean;
  onAddToCart?: (id: string) => void;
  onToggleWishlist?: (id: string) => void;
  isInWishlist?: boolean;
}

export default function ProductCard({ 
  id,
  title, 
  price, 
  originalPrice,
  image, 
  rating, 
  reviewCount, 
  isNew = false,
  onAddToCart,
  onToggleWishlist,
  isInWishlist = false
}: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const handleAddToCart = () => {
    onAddToCart?.(id);
    console.log(`Added to cart: ${title}`);
  };

  const handleToggleWishlist = () => {
    onToggleWishlist?.(id);
    console.log(`Wishlist toggled: ${title}`);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < Math.floor(rating) ? 'text-yellow-400 fill-yellow-400' : 'text-muted-foreground'
        }`}
      />
    ));
  };

  return (
    <div 
      className="group bg-card rounded-lg overflow-hidden hover-elevate transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      data-testid={`card-product-${id}`}
    >
      <div className="relative aspect-square overflow-hidden">
        <img
          src={image}
          alt={title}
          className={`w-full h-full object-cover transition-transform duration-500 ${
            isHovered ? 'scale-105' : 'scale-100'
          }`}
          data-testid={`img-product-${id}`}
        />
        
        {/* Badges */}
        {isNew && (
          <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground">
            New
          </Badge>
        )}
        
        {originalPrice && (
          <Badge variant="destructive" className="absolute top-3 right-3">
            Sale
          </Badge>
        )}

        {/* Wishlist button */}
        <Button
          variant="ghost"
          size="icon"
          className={`absolute top-3 right-3 bg-background/80 backdrop-blur-sm transition-opacity duration-300 ${
            isNew || originalPrice ? 'top-12' : ''
          } ${isHovered ? 'opacity-100' : 'opacity-0'}`}
          onClick={handleToggleWishlist}
          data-testid={`button-wishlist-${id}`}
        >
          <Heart className={`w-4 h-4 ${isInWishlist ? 'text-red-500 fill-red-500' : ''}`} />
        </Button>

        {/* Quick add to cart */}
        <div className={`absolute bottom-3 left-3 right-3 transition-opacity duration-300 ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`}>
          <Button 
            className="w-full bg-background/90 backdrop-blur-sm text-foreground hover:bg-primary hover:text-primary-foreground"
            onClick={handleAddToCart}
            data-testid={`button-quick-add-${id}`}
          >
            <ShoppingCart className="w-4 h-4 mr-2" />
            Quick Add
          </Button>
        </div>
      </div>

      <div className="p-4 space-y-3">
        <h3 
          className="font-semibold text-foreground line-clamp-2"
          data-testid={`text-product-title-${id}`}
        >
          {title}
        </h3>
        
        <div className="flex items-center space-x-1">
          {renderStars(rating)}
          <span className="text-sm text-muted-foreground ml-2" data-testid={`text-reviews-${id}`}>
            ({reviewCount})
          </span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-lg font-bold text-foreground" data-testid={`text-price-${id}`}>
              ${price.toFixed(2)}
            </span>
            {originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                ${originalPrice.toFixed(2)}
              </span>
            )}
          </div>
          
          <Button 
            variant="outline" 
            size="sm"
            onClick={handleAddToCart}
            data-testid={`button-add-cart-${id}`}
          >
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  );
}