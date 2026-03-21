import React, { Suspense } from 'react';
import UserLogin from '@/components/UserLogin';
import Container from '@/components/layer/Container';

const login = () => {
  return (
    <Container>
      <div className="bg-fieldCuz min-h-dvh flex flex-col items-center justify-center py-6 px-4">
       <Suspense fallback={
        <div className="max-w-120 w-full">
          <div className="p-6 sm:p-8 rounded-2xl bg-white border border-gray-200 shadow-sm">
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
          </div>
        </div>
       }>
         <UserLogin />
       </Suspense>
      </div>
    </Container>
  )
}

export default login;