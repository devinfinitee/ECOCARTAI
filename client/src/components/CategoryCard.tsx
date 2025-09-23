import { useState } from 'react';

interface CategoryCardProps {
  title: string;
  image: string;
  onClick?: () => void;
}

export default function CategoryCard({ title, image, onClick }: CategoryCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const handleClick = () => {
    onClick?.();
    console.log(`Category clicked: ${title}`);
  };

  return (
    <div 
      className="group cursor-pointer hover-elevate active-elevate-2 rounded-lg overflow-hidden"
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      data-testid={`card-category-${title.toLowerCase()}`}
    >
      <div className="relative overflow-hidden bg-card rounded-lg">
        <div className="aspect-square overflow-hidden">
          <img
            src={image}
            alt={title}
            className={`w-full h-full object-cover transition-transform duration-500 ${
              isHovered ? 'scale-110' : 'scale-100'
            }`}
            data-testid={`img-category-${title.toLowerCase()}`}
          />
        </div>
        
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <h3 
            className={`text-white text-2xl font-bold transition-all duration-300 ${
              isHovered ? 'opacity-100 scale-110' : 'opacity-90 scale-100'
            }`}
            data-testid={`text-category-${title.toLowerCase()}`}
          >
            {title}
          </h3>
        </div>
        
        {/* Subtle overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      </div>
    </div>
  );
}