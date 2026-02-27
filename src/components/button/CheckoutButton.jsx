import React from 'react';
import Link from 'next/link';

import Flex from '../layer/Flex';
import ModalPortal from '@/modal/ModalPortal';
import UserLogin from '@/components/UserLogin';

const CheckoutButton = () => {
  return (
    <>
      <Link href="/account/login?redirect_to=/checkout">
        <Flex className="items-center justify-center font-semibold text-sm text-white w-60 h-10 rounded-[48px] bg-secondary hover:bg-secondary/90 transition-colors cursor-pointer">
          Go to Checkout
        </Flex>
      </Link>
      <ModalPortal>
        <div className="overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-1rem)] max-h-full">
          <Flex className='items-center justify-center min-h-dvh bg-darkCuz/50'>
            <UserLogin />
          </Flex>
        </div>
      </ModalPortal>
    </>
  )
}

export default CheckoutButton;