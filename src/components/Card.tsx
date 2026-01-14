import type { ReactNode } from 'react';

type CardProps = {
  children: ReactNode;
};

export default function Card({ children }: CardProps) {
  return (
    <div
      style={{
        background: '#ffffff',
        borderRadius: 16,
        padding: '20px 22px',
        marginBottom: 20,
        boxShadow: '0 8px 24px rgba(0,0,0,0.06)',
        border: '1px solid rgba(0,0,0,0.05)',
      }}
    >
      {children}
    </div>
  );
}
