import { StatCard } from "../stat-card";
import { Wallet, TrendingUp, TrendingDown, Receipt } from "lucide-react";

export default function StatCardExample() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 p-4">
      <StatCard
        title="Total Balance"
        value="₱52,300.00"
        icon={Wallet}
        iconBg="bg-chart-1/10"
      />
      <StatCard
        title="Total Income"
        value="₱60,000.00"
        change="+12.5%"
        changeType="positive"
        icon={TrendingUp}
        iconBg="bg-chart-1/10"
      />
      <StatCard
        title="Total Expenses"
        value="₱7,700.00"
        change="-8.2%"
        changeType="negative"
        icon={TrendingDown}
        iconBg="bg-destructive/10"
      />
      <StatCard
        title="Transactions"
        value="24"
        icon={Receipt}
        iconBg="bg-primary/10"
      />
    </div>
  );
}
