import React from "react";
import { ArrowLeft, LucideIcon } from "lucide-react";

interface PageHeaderProps {
  title: React.ReactNode;
  description?: React.ReactNode;
  icon?: LucideIcon | React.ReactNode;
  iconClassName?: string;
  iconContainerClassName?: string;
  onBack?: () => void;
  backLabel?: string;
  actions?: React.ReactNode;
  className?: string;
}

export function PageHeader({
  title,
  description,
  icon: Icon,
  iconClassName = "text-kali-text-primary",
  iconContainerClassName = "bg-kali-surface-hover",
  onBack,
  backLabel = "Back",
  actions,
  className = "mb-6",
}: PageHeaderProps) {
  return (
    <div className={className}>
      {onBack && (
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-sm text-kali-text-secondary hover:text-cyan-400 mb-6 transition-colors"
        >
          <ArrowLeft size={16} /> {backLabel}
        </button>
      )}

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
          {Icon &&
            (React.isValidElement(Icon) ? (
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${iconContainerClassName}`}
              >
                {Icon}
              </div>
            ) : (
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${iconContainerClassName}`}
              >
                {/* @ts-expect-error - Assuming it's a LucideIcon component */}
                <Icon size={20} className={iconClassName} />
              </div>
            ))}
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-kali-text-primary flex items-center gap-3 flex-wrap">
              {title}
            </h1>
            {description && (
              <div className="text-xs sm:text-sm text-kali-text-secondary mt-1">
                {description}
              </div>
            )}
          </div>
        </div>

        {actions && (
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            {actions}
          </div>
        )}
      </div>
    </div>
  );
}
