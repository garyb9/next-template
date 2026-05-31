import React, { useEffect, useRef } from 'react';
import styled from 'styled-components';

const Wrapper = styled.div<{ $delay: number }>`
  transition-delay: ${(p) => p.$delay}ms;
`;

interface ScrollRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

const ScrollReveal: React.FC<ScrollRevealProps> = ({ children, delay = 0, className }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible');
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    el.classList.add('reveal');
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return (
    <Wrapper ref={ref} $delay={delay} className={className}>
      {children}
    </Wrapper>
  );
};

export default ScrollReveal;
