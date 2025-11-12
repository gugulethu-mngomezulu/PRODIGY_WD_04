import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
export function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };
  return <>
      {isVisible && <button onClick={scrollToTop} className="fixed bottom-8 right-8 z-50 p-3 bg-amber-400 text-slate-900 rounded-full shadow-lg hover:bg-amber-500 transition-all duration-200 hover:scale-110" aria-label="Back to top">
          <ArrowUp size={24} />
        </button>}
    </>;
}