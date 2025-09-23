import { useState } from 'react';
import CartModal from '../CartModal';
import { Button } from '@/components/ui/button';
import jacketImage from '@assets/generated_images/Denim_jacket_product_28d9af20.png';
import handbagImage from '@assets/generated_images/Brown_leather_handbag_17e683c3.png';

export default function CartModalExample() {
  const [isOpen, setIsOpen] = useState(false);
  
  // todo: remove mock functionality
  const mockItems = [
    {
      id: '1',
      title: 'Stylish Denim Jacket',
      price: 59.99,
      image: jacketImage,
      quantity: 1,
      size: 'M',
      color: 'Blue',
    },
    {
      id: '2',
      title: 'Premium Leather Handbag',
      price: 149.99,
      image: handbagImage,
      quantity: 2,
      color: 'Brown',
    },
  ];

  return (
    <div className="p-8">
      <Button onClick={() => setIsOpen(true)}>
        Open Cart Modal
      </Button>
      
      <CartModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        items={mockItems}
        onUpdateQuantity={(id, quantity) => console.log('Update quantity:', id, quantity)}
        onRemoveItem={(id) => console.log('Remove item:', id)}
        onCheckout={() => console.log('Checkout clicked')}
      />
    </div>
  );
}