import React, { useState, useEffect, useRef } from "react";

const FadeIn = ({
  children,
  delay = 0,
  duration = 800,
  threshold = 0.05,
  direction = "up", // "up" | "down" | "left" | "right" | "none"
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    const currentElement = elementRef.current;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Once visible, stop observing to keep it visible
          if (currentElement) observer.unobserve(currentElement);
        }
      },
      {
        threshold,
        rootMargin: "0px 0px -60px 0px",
      }
    );

    if (currentElement) {
      observer.observe(currentElement);
    }

    return () => {
      if (currentElement && !isVisible) {
        observer.unobserve(currentElement);
      }
    };
  }, [threshold, isVisible]);

  // Set translation style based on direction
  const getTransform = () => {
    if (isVisible) return "translate(0, 0) scale(1)";
    switch (direction) {
      case "up": return "translateY(35px) scale(0.97)";
      case "down": return "translateY(-35px) scale(0.97)";
      case "left": return "translateX(35px) scale(0.97)";
      case "right": return "translateX(-35px) scale(0.97)";
      default: return "none";
    }
  };

  return (
    <div
      ref={elementRef}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: getTransform(),
        transition: `opacity ${duration}ms cubic-bezier(0.16, 1, 0.3, 1), transform ${duration}ms cubic-bezier(0.16, 1, 0.3, 1)`,
        transitionDelay: `${delay}ms`,
        willChange: "transform, opacity",
      }}
    >
      {children}
    </div>
  );
};

export default FadeIn;