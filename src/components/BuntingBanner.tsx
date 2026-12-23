export function BuntingBanner() {
  const colors = ["#C82333", "#E8A838", "#2A7B76", "#FDF6E7", "#C82333", "#E8A838", "#2A7B76", "#FDF6E7"];
  return (
    <div className="w-full overflow-hidden py-2 select-none bunting-sway" aria-hidden="true">
      <svg
        viewBox="0 0 800 48"
        className="w-full h-10 sm:h-12 max-w-6xl mx-auto"
        preserveAspectRatio="none"
      >
        <path
          d="M0,4 Q200,20 400,6 Q600,20 800,4"
          fill="none"
          stroke="#1A2238"
          strokeWidth="3.5"
        />
        {Array.from({ length: 16 }).map((_, i) => {
          const x = i * 50 + 6;
          const color = colors[i % colors.length];
          return (
            <polygon
              key={i}
              points={`${x},8 ${x + 38},8 ${x + 19},40`}
              fill={color}
              stroke="#1A2238"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
          );
        })}
      </svg>
    </div>
  );
}
