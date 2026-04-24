import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import UserLogin from "@/components/UserLogin";

const MenuUser = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const userRef = useRef(null);
  const router = useRouter();

  useEffect(() => {
  const handleClose = (e) => {
    if (userRef.current && !userRef.current.contains(e.target) && 
        !e.target.closest('[data-modal="true"]')) { 
      setIsVisible(false);
    }
  }

  document.addEventListener("click", handleClose);
  return () => {
    document.removeEventListener("click", handleClose);
  };
}, []);

  const handleRegister = (e) => {
    e.stopPropagation();
    setIsVisible(false);
    router.push("/account/register");
  }

  const handleSignInClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsLoginModalOpen(true);
  }

  const handleCloseLoginModal = () => {
    setIsLoginModalOpen(false);
  }

  if (!isVisible) return null;

  return (
    <>
      <div ref={userRef} className="w-52 py-4 border border-borderCuz bg-fieldCuz absolute top-17 right-0 -translate-y-4 z-50">
        <div className="shape w-3 h-3 rounded-sm border-t border-l border-borderCuz rotate-45 bg-fieldCuz absolute right-3 -top-1.5"></div>
        <div className="profile px-6">
          <ul className="flex flex-col gap-1.5">
            <li className="font-semibold text-sm leading-7 text-black">
              <Link href="/account/login?redirect_to=/account">My Account</Link>
            </li>
            <li className="font-semibold text-sm leading-7 text-black">
              <Link href="/">My Wish List (0)</Link>
            </li>
            <li className="font-semibold text-sm leading-7 text-black">
              <Link href="/">Compare (0)</Link>
            </li>
            <li className="font-semibold text-sm leading-7 text-black">
              <button onClick={handleRegister}>Create Account</button>
            </li>
            <li className="font-semibold text-sm leading-7 text-black">
              <Link 
                href="/account/login?redirect_to=/account"
                onClick={handleSignInClick}
                className="hover:text-blue-600 transition-colors"
              >
                Sign In
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Login Modal */}
      <UserLogin 
        isOpen={isLoginModalOpen} 
        onClose={handleCloseLoginModal} 
      />
    </>
  );
};

export default MenuUser;