"use client";
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FaUserCheck } from "react-icons/fa";
import { IoEyeOutline } from "react-icons/io5";
import { useLoginMutation } from '@/features/ApiConnect';
import { useRouter, useSearchParams } from 'next/navigation';

import Container from '@/components/layer/Container';
import Flex from '@/components/layer/Flex';

const UserLogin = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [login, { data, isLoading, isSuccess }] = useLoginMutation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login({ username, password });
      setUsername('');
      setPassword('');
    } catch (error) {
      console.log('Login failed:', error);
    }
  };

  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get('redirect_to') || '/';

  useEffect(() => {
    if (isSuccess && data) {
      router.push(redirectTo);
    }
  }, [data, isSuccess, router, redirectTo]);

  return (
      <div className="max-w-120 w-full">
            <div className="p-6 sm:p-8 rounded-2xl bg-white border border-gray-200 shadow-sm">
              <Link href="/">
                <Image 
                  src="/logo.svg"
                  alt="logo"
                  width={40}
                  height={40}
                  className="w-auto h-auto mb-4 mx-auto block"/>
              </Link>
              <h1 className="font-semibold text-center text-2xl text-slate-900">Sign in</h1>
              
              {redirectTo !== '/' && (
                <p className="text-sm text-center text-blue-600 mt-2">
                  Please login to continue to {redirectTo}
                </p>
              )}
              
              <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                <div>
                  <label className="mb-2 font-medium text-sm text-slate-900 block">Username</label>
                  <Flex className="items-center relative">
                    <input 
                      name="username"
                      type="text"
                      required
                      onChange={(e) => setUsername(e.target.value)}
                      value={username}
                      className="w-full text-slate-900 text-sm border border-slate-300 px-4 py-3 pr-8 rounded-md outline-blue-600" 
                    />
                    <FaUserCheck className='w-5 h-5 absolute right-3 text-gray-300' />
                  </Flex>
                </div>
                <div>
                  <label className="text-slate-900 text-sm font-medium mb-2 block">Password</label>
                  <Flex className="items-center relative">
                    <input 
                      name="password"
                      type="password"
                      required
                      onChange={(e) => setPassword(e.target.value)}
                      value={password}
                      className="w-full text-slate-900 text-sm border border-slate-300 px-4 py-3 pr-8 rounded-md outline-blue-600"
                    />
                    <IoEyeOutline className='w-5 h-5 absolute right-3.5 text-gray-300' />
                  </Flex>
                </div>
                <Flex className="flex-wrap items-center justify-between gap-4">
                  <Flex className="items-center">
                    <input id="remember-me" name="remember-me" type="checkbox" className="h-4 w-4 shrink-0 text-blue-600 focus:ring-blue-500 border-slate-300 rounded" />
                    <label htmlFor="remember-me" className="ml-3 block text-sm text-slate-900">
                      Remember me
                    </label>
                  </Flex>
                  <div className="text-sm">
                    <Link href="javascript:void(0);"
                      className="text-blue-600 hover:underline font-semibold"
                    >
                      Forgot your password?
                    </Link>
                  </div>
                </Flex>
                <div className="!mt-12">
                  <button 
                    type="submit"
                    className="w-full py-2 px-4 text-[15px] font-medium tracking-wide rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none cursor-pointer"
                  >
                    {isLoading ? 'Signing in...' : 'Sign in'}
                  </button>
                </div>
                <p className="text-slate-900 text-sm !mt-6 text-center">Don't have an account? 
                  <Link 
                    href="/account/register"
                    className="text-blue-600 hover:underline ml-1 whitespace-nowrap font-semibold"
                  >
                    Register
                  </Link>
                </p>
              </form>
            </div>
      </div>
  )
}

export default UserLogin;