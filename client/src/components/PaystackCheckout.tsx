import { usePaystackPayment } from 'react-paystack';
import { Button } from '@/components/ui/button';
import { CreditCard } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { getPriceInKobo } from '@/utils/currency';
import { useToast } from '@/hooks/use-toast';

interface PaystackCheckoutProps {
  email: string;
  onSuccess?: () => void;
  onClose?: () => void;
}

export default function PaystackCheckout({ email, onSuccess, onClose }: PaystackCheckoutProps) {
  const { total, clearCart } = useCart();
  const { toast } = useToast();

  // Get public key from environment variable or use the test key directly
  const publicKey = import.meta.env.VITE_PAYSTACK_PUBLIC_KEY || 'pk_test_d68ff107cee4b368319266a5c89b4ab4ed77031e';
  
  const config = {
    reference: `ECO-${new Date().getTime()}`,
    email: email || 'customer@example.com',
    amount: getPriceInKobo(total), // Amount in kobo
    publicKey: publicKey,
    currency: 'NGN',
  };

  const initializePayment = usePaystackPayment(config);

  const handleSuccess = (reference: any) => {
    // Clear cart immediately on any successful payment response
    clearCart();
    
    toast({
      title: "Payment Successful! 🎉",
      description: `Your order has been confirmed. Reference: ${reference.reference}`,
      duration: 5000,
    });
    
    // Call success callback after a brief delay for better UX
    setTimeout(() => {
      onSuccess?.();
    }, 1000);
  };

  const handleClose = () => {
    toast({
      title: "Payment Cancelled",
      description: "You cancelled the payment process",
      variant: "destructive",
    });
    onClose?.();
  };

  const handlePayment = () => {
    if (!publicKey || publicKey === '') {
      toast({
        title: "Configuration Error",
        description: "Paystack public key is not configured. Please check your environment variables.",
        variant: "destructive",
      });
      console.error('Paystack public key missing. Check VITE_PAYSTACK_PUBLIC_KEY in .env file');
      return;
    }

    if (total <= 0) {
      toast({
        title: "Cart Empty",
        description: "Please add items to your cart before checkout",
        variant: "destructive",
      });
      return;
    }

    console.log('Initializing Paystack payment with config:', { ...config, publicKey: publicKey.substring(0, 10) + '...' });
    initializePayment(handleSuccess, handleClose);
  };

  return (
    <Button
      onClick={handlePayment}
      className="w-full"
      size="lg"
      disabled={total <= 0}
    >
      <CreditCard className="w-5 h-5 mr-2" />
      Pay with Paystack
    </Button>
  );
}
