export default function Spinner({ size = 16, className = "" }) {
  const sizeClass = `w-${size} h-${size}`;

  return (
    <div className={`h-full flex justify-center items-center ${className}`}>
      <div className="relative">
        <div
          className={`${sizeClass} border-4 border-[#E5E7EB] border-t-[#3283EC] rounded-full animate-spin`}
          style={{ width: `${size * 4}px`, height: `${size * 4}px` }}
        />
        <div
          className={`${sizeClass} border-4 border-transparent border-t-[#3283EC] rounded-full animate-spin absolute top-0 left-0`}
          style={{
            width: `${size * 4}px`,
            height: `${size * 4}px`,
            animationDuration: "1.5s",
            animationDirection: "reverse",
          }}
        />
      </div>
    </div>
  );
}
