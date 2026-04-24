import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import Flex from '@/components/layer/Flex';
import UserLogin from '@/components/UserLogin';

const CheckoutButton = () => {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const router = useRouter();

  const handleCheckoutClick = (e) => {
    e.preventDefault();
    setIsLoginModalOpen(true);
  };

  const handleCloseLoginModal = () => {
    setIsLoginModalOpen(false);
  };

  const handleLoginSuccess = () => {
    router.push('/checkout');
  };

  return (
    <>
      <Link 
          href="/account/login?redirect_to=/checkout"
          onClick={handleCheckoutClick}>
        <Flex className="items-center justify-center font-semibold text-sm text-white w-60 h-10 rounded-[48px] bg-secondary hover:bg-secondary/90 transition-colors cursor-pointer">
          Go to Checkout
        </Flex>
      </Link>

      <UserLogin 
        isOpen={isLoginModalOpen} 
        onClose={handleCloseLoginModal}
        onSuccess={handleLoginSuccess}
      />
    </>
  );
}

export default CheckoutButton;