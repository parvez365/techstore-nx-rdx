import React from 'react';
import UserLogin from '@/components/UserLogin';
import Container from '@/components/layer/Container';

const login = () => {
  return (
    <Container>
      <div className="bg-fieldCuz min-h-dvh flex flex-col items-center justify-center py-6 px-4">
        <UserLogin />
      </div>
    </Container>
  )
}

export default login;