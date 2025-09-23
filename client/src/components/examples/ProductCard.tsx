import ProductCard from '../ProductCard';
import jacketImage from '@assets/generated_images/Denim_jacket_product_28d9af20.png';

export default function ProductCardExample() {
  return (
    <div className="p-8 max-w-sm">
      <ProductCard
        id="1"
        title="Stylish Denim Jacket"
        price={59.99}
        originalPrice={89.99}
        image={jacketImage}
        rating={4.5}
        reviewCount={124}
        isNew={true}
        onAddToCart={(id) => console.log('Added to cart:', id)}
        onToggleWishlist={(id) => console.log('Wishlist toggled:', id)}
        isInWishlist={false}
      />
    </div>
  );
}