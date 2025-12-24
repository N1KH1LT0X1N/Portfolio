interface FloatingNodeProps {
  label: string;
  value?: string;
  icon?: React.ReactNode;
  position: {
    top?: string;
    bottom?: string;
    left?: string;
    right?: string;
  };
  delay?: number;
}

export const FloatingNode = ({ label, value, icon, position, delay = 0 }: FloatingNodeProps) => {
  return (
    <div
      className="absolute hidden lg:flex items-center gap-2 animate-float"
      style={{
        ...position,
        animationDelay: `${delay}s`,
        animationDuration: '6s',
      }}
    >
      {/* Node dot */}
      <div className="relative">
        <div className="w-2 h-2 rounded-full bg-foreground/60" />
        <div className="absolute inset-0 w-2 h-2 rounded-full bg-foreground/30 animate-ping" />
      </div>
      
      {/* Label */}
      <div className="flex flex-col">
        <span className="text-xs font-medium text-foreground/80">{label}</span>
        {value && (
          <span className="text-[10px] text-muted-foreground font-mono">{value}</span>
        )}
      </div>

      {/* Optional icon */}
      {icon && (
        <div className="ml-1 text-muted-foreground">
          {icon}
        </div>
      )}
    </div>
  );
};
