
import React, { forwardRef } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

interface AnimatedCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number; // in milliseconds
  [key: string]: any; // Allow other props like data-tour-id
}

const AnimatedCard: React.FC<AnimatedCardProps> = ({ children, className, delay = 0, ...props }) => {
  const [ref, isVisible] = useIntersectionObserver({
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px' // Trigger a bit before it's fully in view
  });

  const style = {
    transitionDelay: `${delay}ms`,
  };

  return (
    <div
      ref={ref}
      className={`card-fade-in ${isVisible ? 'is-visible' : ''} ${className || ''}`}
      style={style}
      {...props} // Pass down other props
    >
      {children}
    </div>
  );
};

export default AnimatedCard;
