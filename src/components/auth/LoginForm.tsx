import { useState } from 'react';
import { styled } from 'baseui';
import { Input } from 'baseui/input';
import { Button } from 'baseui/button';
import { FormControl } from 'baseui/form-control';
import { useRouter } from 'next/router';
import { Card } from 'baseui/card';

const Container = styled('div', {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  minHeight: '100vh',
  background: '#f6f8fa',
  padding: '16px',
  boxSizing: 'border-box'
});

const LoginCard = styled(Card, {
  width: '100%',
  maxWidth: '400px',
  padding: '1rem',
  '@media screen and (min-width: 480px)': {
    padding: '2rem'
  }
});

const Title = styled('h1', {
  textAlign: 'center',
  color: '#1a73e8',
  marginBottom: '1.5rem',
  fontSize: '1.5rem',
  '@media screen and (min-width: 480px)': {
    fontSize: '2rem',
    marginBottom: '2rem'
  }
});

export default function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (data.error) {
        setError(data.error);
        return;
      }

      // Store user data in localStorage
      localStorage.setItem('user', JSON.stringify(data.user));

      // Redirect based on role
      if (data.user.role === 'admin') {
        router.push('/admin');
      } else {
        router.push('/dashboard');
      }
    } catch (err) {
      setError('Login failed. Please try again.');
    }
  };

  return (
    <Container>
      <LoginCard overrides={{
        Root: {
          style: {
            backgroundColor: 'white'
          }
        }
      }}>
        <Title>IT Knowledge Dashboard</Title>
        <form onSubmit={handleSubmit}>
          <FormControl
            label="Email"
            error={error ? true : null}
          >
            <Input
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Enter your email"
              type="email"
              required
            />
          </FormControl>

          <FormControl
            label="Password"
            error={error}
          >
            <Input
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Enter your password"
              type="password"
              required
            />
          </FormControl>

          <Button
            type="submit"
            overrides={{
              BaseButton: {
                style: {
                  width: '100%',
                  marginTop: '1rem'
                }
              }
            }}
          >
            Login
          </Button>

          {error && (
            <div style={{ color: 'red', marginTop: '1rem', textAlign: 'center' }}>
              {error}
            </div>
          )}

          <div style={{ marginTop: '1rem', textAlign: 'center', fontSize: '0.9rem' }}>
            Demo accounts:
            <br />
            Admin: admin@demo.com / admin123
            <br />
            Team: team@demo.com / team123
          </div>
        </form>
      </LoginCard>
    </Container>
  );
}