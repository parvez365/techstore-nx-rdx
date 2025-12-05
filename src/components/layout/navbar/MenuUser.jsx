import React from "react";
import Link from "next/link";

const MenuUser = () => {
  return (
    <div className="w-52 py-3 border-1 border-borderCuz bg-fieldCuz absolute top-22 lg:top-21.25 right-0 -translate-y-4 z-50">
      <div className="shape w-3 h-3 rounded-sm border-t-1 border-l-1 border-borderCuz rotate-45 bg-fieldCuz absolute right-4.25 lg:right-5 -top-1.5"></div>
      <div className="profile mx-6 py-3">
        <div className="text-start">
          <Link href="/">
            <h3 className="my-1.5 font-semibold text-sm leading-7 text-black">
              My Account
            </h3>
          </Link>
          <Link href="/">
            <h3 className="my-1.5 font-semibold text-sm leading-7 text-black">
              My Wish List (0)
            </h3>
          </Link>
          <Link href="/">
            <h3 className="my-1.5 font-semibold text-sm leading-7 text-black">
              Compare (0)
            </h3>
          </Link>
          <Link href="/">
            <h3 className="my-1.5 font-semibold text-sm leading-7 text-black">
              Create an Account
            </h3>
          </Link>
          <Link href="/">
            <h3 className="my-1.5 font-semibold text-sm leading-7 text-black">
              Sign In
            </h3>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MenuUser;
