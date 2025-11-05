import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface KeyMetricsCardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon: LucideIcon;
  color?: "primary" | "success" | "warning" | "danger";
}

export default function KeyMetricsCard({
  title,
  value,
  subtitle,
  icon: Icon,
  color = "primary"
}: KeyMetricsCardProps) {
  const colorClasses = {
    primary: "border-l-primary bg-primary/5",
    success: "border-l-success bg-success/5",
    warning: "border-l-warning bg-warning/5",
    danger: "border-l-danger bg-danger/5"
  };

  const iconColorClasses = {
    primary: "text-primary",
    success: "text-success",
    warning: "text-warning",
    danger: "text-danger"
  };

  return (
    <Card className={`p-6 border-l-4 ${colorClasses[color]} shadow-md hover-elevate`} data-testid={`card-metric-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="flex items-start gap-4">
        <div className={`p-3 rounded-lg bg-card ${iconColorClasses[color]}`}>
          <Icon className="w-6 h-6" />
        </div>
        <div className="flex-1">
          <p className="text-sm text-muted-foreground mb-1">{title}</p>
          <p className="text-3xl md:text-4xl font-bold mb-1" data-testid={`text-value-${title.toLowerCase().replace(/\s+/g, '-')}`}>{value}</p>
          {subtitle && (
            <p className="text-sm text-muted-foreground">{subtitle}</p>
          )}
        </div>
      </div>
    </Card>
  );
}
