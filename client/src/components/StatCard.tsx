import { Badge } from "@/components/ui/badge";

interface StatCardProps {
  title: string;
  value: string | number;
  description?: string;
  badge?: {
    text: string;
    variant?: "default" | "secondary" | "destructive" | "outline";
  };
  trend?: {
    value: string;
    positive: boolean;
  };
}

export default function StatCard({ title, value, description, badge, trend }: StatCardProps) {
  return (
    <div className="p-5 bg-card border border-card-border rounded-lg hover-elevate" data-testid={`card-stat-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
        {badge && (
          <Badge variant={badge.variant || "default"} className="text-xs">
            {badge.text}
          </Badge>
        )}
      </div>
      <div className="mb-2">
        <p className="text-3xl font-bold text-foreground" data-testid="text-stat-value">{value}</p>
      </div>
      {description && (
        <p className="text-sm text-muted-foreground">{description}</p>
      )}
      {trend && (
        <div className={`text-sm font-medium mt-2 ${trend.positive ? 'text-success' : 'text-danger'}`}>
          {trend.positive ? '↑' : '↓'} {trend.value}
        </div>
      )}
    </div>
  );
}
