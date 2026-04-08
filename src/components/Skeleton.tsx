interface SkeletonProps {
  className?: string;
  variant?: "text" | "circular" | "rectangular";
  width?: string | number;
  height?: string | number;
}

export function Skeleton({
  className = "",
  variant = "rectangular",
  width,
  height,
}: SkeletonProps) {
  const baseClasses = "animate-pulse bg-kali-surface-hover/50";

  const variantClasses = {
    text: "rounded",
    circular: "rounded-full",
    rectangular: "rounded-lg",
  };

  return (
    <div
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      style={{
        width: width,
        height: height,
      }}
    />
  );
}

export function SkeletonCard() {
  return (
    <div className="bg-kali-surface-hover border border-kali-border/50 rounded-xl p-5 space-y-3">
      <Skeleton variant="rectangular" height={28} className="w-1/3" />
      <Skeleton variant="text" height={16} className="w-1/2" />
      <Skeleton variant="text" height={16} className="w-3/4" />
      <Skeleton variant="rectangular" height={40} className="mt-4" />
    </div>
  );
}

export function SkeletonGrid({ count = 4 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}

export function SkeletonHero() {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-cyan-500/10 via-blue-600/10 to-purple-600/10 border border-cyan-500/20 p-6 sm:p-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-4">
        <Skeleton variant="circular" width={48} height={48} />
        <div className="space-y-2">
          <Skeleton variant="text" width={150} height={24} />
          <Skeleton variant="text" width={100} height={14} />
        </div>
      </div>
      <div className="space-y-2 mb-6">
        <Skeleton variant="text" height={16} className="w-full" />
        <Skeleton variant="text" height={16} className="w-3/4" />
      </div>
      <div className="flex gap-3">
        <Skeleton variant="rectangular" width={100} height={36} />
        <Skeleton variant="rectangular" width={100} height={36} />
      </div>
    </div>
  );
}

export function SkeletonStats() {
  const stats = [
    { width: "w-full", height: "h-24" },
    { width: "w-full", height: "h-24" },
    { width: "w-full", height: "h-24" },
    { width: "w-full", height: "h-24" },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, i) => (
        <Skeleton
          key={i}
          variant="rectangular"
          className={`${stat.width} ${stat.height} rounded-xl`}
        />
      ))}
    </div>
  );
}
