'use client';
import { ReactNode } from 'react';
import { scollNav } from '../hooks/scrollNav';

interface Props {
  children: ReactNode;
}

export function Nav({ children }: Props) {
  return (
    <nav
      className='nav'
      onClick={() => {
        scollNav('home-button');
      }}
    >
      {children}
    </nav>
  );
}
