import NewArrivalsSection from '../NewArrivalsSection';

export default function NewArrivalsSectionExample() {
  return (
    <NewArrivalsSection 
      onAddToCart={(id) => console.log('Added to cart:', id)}
      onToggleWishlist={(id) => console.log('Wishlist toggled:', id)}
    />
  );
}