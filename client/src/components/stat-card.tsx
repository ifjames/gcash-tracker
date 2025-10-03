import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  change?: string;
  changeType?: "positive" | "negative";
  icon: LucideIcon;
  iconBg?: string;
}

export function StatCard({
  title,
  value,
  change,
  changeType,
  icon: Icon,
  iconBg = "bg-primary/10",
}: StatCardProps) {
  return (
    <Card className="hover-elevate transition-all duration-200">
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
        <p className="text-sm text-muted-foreground">{title}</p>
        <div className={`flex h-8 w-8 items-center justify-center rounded-md ${iconBg}`}>
          <Icon className="h-4 w-4" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-baseline justify-between gap-2">
          <p className="text-2xl font-bold font-mono" data-testid={`text-${title.toLowerCase().replace(/\s+/g, "-")}`}>
            {value}
          </p>
          {change && (
            <span
              className={`text-xs font-medium ${
                changeType === "positive"
                  ? "text-chart-1"
                  : "text-destructive"
              }`}
            >
              {change}
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
