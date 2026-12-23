export function BuntingBanner() {
  const colors = ["#B22222", "#E6A817", "#1F6E78", "#FFF8E7", "#B22222", "#E6A817", "#1F6E78", "#FFF8E7"];
  return (
    <div className="w-full overflow-hidden py-3 select-none" aria-hidden="true">
      <svg
        viewBox="0 0 800 44"
        className="w-full h-9 sm:h-11 max-w-6xl mx-auto"
        preserveAspectRatio="none"
      >
        <path
          d="M0,4 Q200,18 400,6 Q600,18 800,4"
          fill="none"
          stroke="#231815"
          strokeWidth="3"
        />
        {Array.from({ length: 16 }).map((_, i) => {
          const x = i * 50 + 6;
          const color = colors[i % colors.length];
          return (
            <polygon
              key={i}
              points={`${x},8 ${x + 38},8 ${x + 19},38`}
              fill={color}
              stroke="#231815"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
          );
        })}
      </svg>
    </div>
  );
}
