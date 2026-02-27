import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const MenuUser = () => {
  const [isVisible, setIsVisible] = useState(true);
  const userRef = useRef(null);
  const router = useRouter();

  useEffect(() => {
    const handleClose = (e) => {
      if (userRef.current && !userRef.current.contains(e.target)) {
        setIsVisible(false);
      }
    }

    document.addEventListener("click", handleClose);
    return () => {
      document.removeEventListener("click", handleClose);
    };
  }, []);

  const handleSignIn = (e) => {
    e.stopPropagation();
    setIsVisible(false);
    router.push("/account/login");
  }

  const handleRegister = (e) => {
    e.stopPropagation();
    setIsVisible(false);
    router.push("/account/register");
  }

  if (!isVisible) return null;

  return (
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
            <button onClick={handleSignIn}>Sign In</button>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default MenuUser;