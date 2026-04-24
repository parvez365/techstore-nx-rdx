"use client";
import React, { useEffect, useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { FaUserCheck } from "react-icons/fa";
import { IoEyeOutline } from "react-icons/io5";
import { useLoginMutation } from "@/features/ApiConnect";
import { useRouter, useSearchParams } from "next/navigation";

import Flex from "@/components/layer/Flex";
import ModalPortal from "@/modal/ModalPortal";

const UserLogin = ({ isOpen, onClose, onSuccess }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [login, { data, isLoading, isSuccess, error }] = useLoginMutation();
  const modalRef = useRef(null);

  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("redirect_to") || "/";

  // In UserLogin, update the useEffect that handles click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      // Get the actual modal content (the white box)
      const modalContent = modalRef.current;

      // Check if click is outside the modal content
      if (modalContent && !modalContent.contains(event.target)) {
        onClose();
      }
    };

    if (isOpen) {
      // Use setTimeout to ensure DOM is ready
      setTimeout(() => {
        document.addEventListener("mousedown", handleClickOutside);
      }, 0);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  // Reset form when modal closes
  useEffect(() => {
    if (!isOpen) {
      setUsername("");
      setPassword("");
    }
  }, [isOpen]);

  useEffect(() => {
    if (isSuccess && data) {
      onClose();
      if (onSuccess) {
        onSuccess();
      } else {
        router.push(redirectTo);
      }
    }
  }, [data, isSuccess, router, redirectTo, onClose, onSuccess]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login({ username, password }).unwrap();
    } catch (error) {
      console.log("Login failed:", error);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  if (!isOpen) return null;

  return (
    <ModalPortal>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            onClose();
          }
        }}
      >
        <div
          ref={modalRef}
          className="max-w-120 w-full mx-4"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="p-6 sm:p-8 rounded-2xl bg-white border border-gray-200 shadow-sm relative">
            {/* Close button */}
            <button
              onClick={onClose}
              type="button"
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors z-10"
              aria-label="Close modal"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            <Link href="/" onClick={onClose}>
              <Image
                src="/logo.svg"
                alt="logo"
                width={40}
                height={40}
                className="w-auto h-auto mb-4 mx-auto block"
                priority
              />
            </Link>
            <h1 className="font-semibold text-center text-2xl text-slate-900">
              Sign in
            </h1>

            {redirectTo !== "/" && redirectTo !== "/checkout" && (
              <p className="text-sm text-center text-blue-600 mt-2">
                Please login to continue to {redirectTo}
              </p>
            )}

            {error && (
              <p className="text-sm text-center text-red-600 mt-2">
                Invalid username or password. Please try again.
              </p>
            )}

            <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
              <div>
                <label
                  htmlFor="username"
                  className="mb-2 font-medium text-sm text-slate-900 block"
                >
                  Username
                </label>
                <Flex className="items-center relative">
                  <input
                    id="username"
                    name="username"
                    type="text"
                    required
                    onChange={(e) => setUsername(e.target.value)}
                    value={username}
                    disabled={isLoading}
                    className="w-full text-slate-900 text-sm border border-slate-300 px-4 py-3 pr-8 rounded-md outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
                    autoComplete="username"
                  />
                  <FaUserCheck className="w-5 h-5 absolute right-3 text-gray-300 pointer-events-none" />
                </Flex>
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="text-slate-900 text-sm font-medium mb-2 block"
                >
                  Password
                </label>
                <Flex className="items-center relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    required
                    onChange={(e) => setPassword(e.target.value)}
                    value={password}
                    disabled={isLoading}
                    className="w-full text-slate-900 text-sm border border-slate-300 px-4 py-3 pr-8 rounded-md outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    onClick={togglePasswordVisibility}
                    className="absolute right-3 text-gray-300 hover:text-gray-500 focus:outline-none"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    <IoEyeOutline className="w-5 h-5" />
                  </button>
                </Flex>
              </div>

              <Flex className="flex-wrap items-center justify-between gap-4">
                <Flex className="items-center">
                  <input
                    id="remember-me"
                    name="remember-me"
                    type="checkbox"
                    className="h-4 w-4 shrink-0 text-blue-600 focus:ring-blue-500 border-slate-300 rounded"
                  />
                  <label
                    htmlFor="remember-me"
                    className="ml-3 block text-sm text-slate-900"
                  >
                    Remember me
                  </label>
                </Flex>
                <div className="text-sm">
                  <Link
                    href="/forgot-password"
                    className="text-blue-600 hover:underline font-semibold"
                    onClick={onClose}
                  >
                    Forgot your password?
                  </Link>
                </div>
              </Flex>

              <div className="!mt-12">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-2 px-4 text-[15px] font-medium tracking-wide rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 cursor-pointer disabled:bg-blue-400 disabled:cursor-not-allowed transition-colors"
                >
                  {isLoading ? "Signing in..." : "Sign in"}
                </button>
              </div>

              <p className="text-slate-900 text-sm !mt-6 text-center">
                Don't have an account?
                <Link
                  href="/account/register"
                  className="text-blue-600 hover:underline ml-1 whitespace-nowrap font-semibold"
                  onClick={onClose}
                >
                  Register
                </Link>
              </p>
            </form>
          </div>
        </div>
      </div>
    </ModalPortal>
  );
};

export default UserLogin;
