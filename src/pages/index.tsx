import { useEffect, useState } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import LoginForm from '../components/auth/LoginForm';
import { styled } from 'baseui';

const ResponsiveWrapper = styled('div', {
  width: '100%',
  maxWidth: '100vw',
  margin: '0 auto',
  padding: '16px',
  boxSizing: 'border-box',
  '@media screen and (min-width: 768px)': {
    maxWidth: '768px',
    padding: '24px',
  },
  '@media screen and (min-width: 1024px)': {
    maxWidth: '1024px',
    padding: '32px',
  },
});

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Check if user is already logged in
    const checkAuth = async () => {
      try {
        // In a real app, you would verify the session here
        // For demo, we'll just check localStorage
        const user = localStorage.getItem('user');
        if (user) {
          const userData = JSON.parse(user);
          if (userData.role === 'admin') {
            router.push('/admin');
          } else {
            router.push('/dashboard');
          }
        }
      } catch (error) {
        console.error('Auth check failed:', error);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, [router]);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <>
      <Head>
        <title>IT Knowledge Dashboard - Login</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
        <meta name="description" content="Login to access the IT Knowledge Dashboard" />
      </Head>
      <ResponsiveWrapper>
        <LoginForm />
      </ResponsiveWrapper>
    </>
  );
}