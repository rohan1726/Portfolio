const RadialGradientBackground = ({ variant = 'hero', gradients = [] }) => {
  const variants = {
    hero: [
      {
        position: 'top-0 left-0 -translate-x-1/3 -translate-y-1/3',
        size: 'w-[800px] md:w-[1200px] h-[800px] md:h-[1200px]',
        colors: [
          { color: 'rgba(128, 255, 105, 0.15)', stop: '0%' },
          { color: 'rgba(128, 255, 105, 0.05)', stop: '50%' },
          { color: 'rgba(0, 0, 0, 0)', stop: '100%' },
        ],
        blur: '140px',
        opacity: 0.8,
      },
      {
        position: 'bottom-0 right-0 translate-x-1/4 translate-y-1/4',
        size: 'w-[600px] md:w-[1000px] h-[600px] md:h-[1000px]',
        colors: [
          { color: 'rgba(128, 255, 105, 0.12)', stop: '0%' },
          { color: 'rgba(128, 255, 105, 0.03)', stop: '60%' },
          { color: 'rgba(0, 0, 0, 0)', stop: '100%' },
        ],
        blur: '140px',
        opacity: 0.7,
      },
    ],
    about: [
      {
        position: 'bottom-0 right-0 translate-x-1/3 translate-y-1/3',
        size: 'w-[800px] md:w-[1200px] h-[800px] md:h-[1200px]',
        colors: [
          { color: 'rgba(128, 255, 105, 0.15)', stop: '0%' },
          { color: 'rgba(0, 0, 0, 0)', stop: '100%' },
        ],
        blur: '150px',
        opacity: 0.8,
      },
    ],
  };

  const gradientsToRender = gradients.length > 0 ? gradients : (variants[variant] || []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {gradientsToRender.map((grad, index) => {
        const sizeClass = grad.size || grad.sixe || 'w-[800px] h-[800px]';
        
        // Build the CSS radial gradient background style
        const colorStops = grad.colors.map((c, i) => {
          const stop = c.stop || `${(i * (100 / (grad.colors.length - 1))).toFixed(0)}%`;
          return `${c.color} ${stop}`;
        }).join(', ');

        const gradientString = `radial-gradient(circle, ${colorStops})`;

        return (
          <div
            key={index}
            className={`absolute ${grad.position} ${sizeClass} rounded-full`}
            style={{
              background: gradientString,
              filter: `blur(${grad.blur || '120px'})`,
              opacity: grad.opacity ?? 0.6,
            }}
          />
        );
      })}
    </div>
  );
};

export default RadialGradientBackground;