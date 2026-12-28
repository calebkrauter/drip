import { ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

export function Hero({ children }: Props) {
  return (
    <div className='hero'>
      <div className='hero-frame'>
        <div className='headline'>Caleb Krauter</div>
        <div className='hero-summary'>
          IT Professional and Software Developer.
        </div>
      </div>
      {children}
    </div>
  );
}
