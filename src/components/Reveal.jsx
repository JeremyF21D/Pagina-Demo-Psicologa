import { useReveal } from '../hooks/useReveal';

export default function Reveal({ children, className = '' }) {
  const { ref, isVisible } = useReveal();

  return (
    <div ref={ref} className={`reveal ${isVisible ? 'active' : ''} ${className}`}>
      {children}
    </div>
  );
}
