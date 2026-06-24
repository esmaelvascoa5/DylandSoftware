import React from "react";

interface ComponentCardProps {
  title: string;
  children: React.ReactNode;
  className?: string; // Additional custom classes for styling
  desc?: string; // Description text
}

const ComponentCard: React.FC<ComponentCardProps> = ({
  title,
  children,
  className = "",
  desc = "",
}) => {
  return (
    <div
      className={`overflow-hidden border border-[#8eb8e0] bg-gradient-to-b from-[#d4e9f8] to-[#c5dff3] shadow-sm ${className}`}
    >
      {/* Card Header */}
      <div className="bg-gradient-to-r from-[#1a508f] via-[#225f9e] to-[#2d72b0] px-5 py-2.5 text-white">
        <h3 className="text-[13px] font-bold uppercase tracking-wide">
          {title}
        </h3>
        {desc && (
          <p className="mt-1 text-[11px] text-white/80">
            {desc}
          </p>
        )}
      </div>

      {/* Card Body */}
      <div className="p-4 sm:p-6">
        <div className="space-y-6">{children}</div>
      </div>
    </div>
  );
};

export default ComponentCard;
