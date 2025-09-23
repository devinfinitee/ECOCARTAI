import CategoryCard from '../CategoryCard';
import clothingImage from '@assets/generated_images/Women\'s_clothing_category_f4f177be.png';

export default function CategoryCardExample() {
  return (
    <div className="p-8">
      <CategoryCard 
        title="Clothing"
        image={clothingImage}
        onClick={() => console.log('Clothing category clicked')}
      />
    </div>
  );
}