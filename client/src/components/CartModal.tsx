import { useState, useEffect } from 'react';
import { X, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useCart } from '@/contexts/CartContext';
import { convertAndFormatNaira } from '@/utils/currency';
import PaystackCheckout from './PaystackCheckout';

interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartModal({ 
  isOpen, 
  onClose
}: CartModalProps) {
  const [isAnimating, setIsAnimating] = useState(false);
  const [customerEmail, setCustomerEmail] = useState('customer@example.com');
  const { items, total, itemCount, updateQuantity, removeItem } = useCart();

  useEffect(() => {
    if (isOpen) {
      setIsAnimating(true);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const subtotal = total;
  const tax = 0; // No tax for Nigerian market
  const finalTotal = subtotal + tax;

  const handleUpdateQuantity = (id: number, newQuantity: number) => {
    updateQuantity(id, newQuantity);
  };

  const handleRemoveItem = (id: number) => {
    removeItem(id);
  };

  const handlePaymentSuccess = () => {
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-end"
      onClick={onClose}
    >
      <div 
        className={`bg-background w-full max-w-md h-full overflow-y-auto transform transition-transform duration-300 flex flex-col ${
          isAnimating ? 'translate-x-0' : 'translate-x-full'
        }`}
        onClick={(e) => e.stopPropagation()}
        data-testid="modal-cart"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 md:p-6 border-b">
          <h2 className="text-lg md:text-xl font-semibold flex items-center gap-2" data-testid="text-cart-title">
            <ShoppingBag className="w-5 h-5" />
            <span className="hidden sm:inline">Shopping Cart</span>
            <span className="sm:hidden">Cart</span> ({itemCount})
          </h2>
          <Button variant="ghost" size="icon" onClick={onClose} data-testid="button-close-cart">
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 p-4 md:p-6 overflow-y-auto">
          {items.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingBag className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground mb-4" data-testid="text-empty-cart">
                Your cart is empty
              </p>
              <Button onClick={onClose} data-testid="button-continue-shopping">
                Continue Shopping
              </Button>
            </div>
          ) : (
            <div className="space-y-3 md:space-y-4">
              {items.map((item) => (
                <div key={item.id} className="flex space-x-3 md:space-x-4 p-3 md:p-4 bg-card rounded-lg slide-up">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-16 h-16 object-cover rounded"
                    data-testid={`img-cart-item-${item.id}`}
                  />
                  
                  <div className="flex-1">
                    <h3 className="font-medium text-sm line-clamp-2" data-testid={`text-cart-item-title-${item.id}`}>
                      {item.title}
                    </h3>
                    
                    <div className="flex items-center space-x-2 mt-1">
                      <Badge variant="outline" className="text-xs capitalize">
                        {item.category}
                      </Badge>
                    </div>
                    
                    <p className="font-semibold mt-2" data-testid={`text-cart-item-price-${item.id}`}>
                      {convertAndFormatNaira(item.price)}
                    </p>
                    
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center space-x-2">
                        <Button
                          variant="outline"
                          size="icon"
                          className="w-8 h-8"
                          onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                          data-testid={`button-decrease-quantity-${item.id}`}
                        >
                          <Minus className="w-3 h-3" />
                        </Button>
                        
                        <span className="w-8 text-center" data-testid={`text-quantity-${item.id}`}>
                          {item.quantity}
                        </span>
                        
                        <Button
                          variant="outline"
                          size="icon"
                          className="w-8 h-8"
                          onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                          data-testid={`button-increase-quantity-${item.id}`}
                        >
                          <Plus className="w-3 h-3" />
                        </Button>
                      </div>
                      
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-destructive w-8 h-8"
                        onClick={() => handleRemoveItem(item.id)}
                        data-testid={`button-remove-item-${item.id}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t p-4 md:p-6 space-y-3 md:space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Subtotal</span>
                <span data-testid="text-subtotal">{convertAndFormatNaira(subtotal)}</span>
              </div>
              {tax > 0 && (
                <div className="flex justify-between text-sm">
                  <span>Tax</span>
                  <span data-testid="text-tax">{convertAndFormatNaira(tax)}</span>
                </div>
              )}
              <div className="flex justify-between text-lg font-semibold border-t pt-2">
                <span>Total</span>
                <span data-testid="text-total">{convertAndFormatNaira(finalTotal)}</span>
              </div>
            </div>
            
            <div className="space-y-3">
              <input
                type="email"
                placeholder="Enter your email"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <PaystackCheckout 
                email={customerEmail}
                onSuccess={handlePaymentSuccess}
                onClose={onClose}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}