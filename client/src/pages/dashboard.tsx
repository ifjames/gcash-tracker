import { useState, useEffect } from "react";
import { Wallet, TrendingUp, TrendingDown, Receipt } from "lucide-react";
import { StatCard } from "@/components/stat-card";
import { TransactionTable, Transaction } from "@/components/transaction-table";
import { AddTransactionDialog } from "@/components/add-transaction-dialog";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { transactionService } from "@/services/transactionService";
import Swal from "sweetalert2";

export default function DashboardPage() {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const unsubscribe = transactionService.subscribeToTransactions(
      user.uid,
      (newTransactions) => {
        setTransactions(newTransactions);
        setIsLoading(false);
      }
    );

    return () => unsubscribe();
  }, [user]);

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpenses;

  const handleAddTransaction = async (newTransaction: Omit<Transaction, "id">) => {
    if (!user) return;

    try {
      await transactionService.addTransaction(user.uid, newTransaction);
      await Swal.fire({
        title: "Success!",
        text: "Transaction added successfully.",
        icon: "success",
        timer: 1500,
        showConfirmButton: false,
      });
    } catch (error: any) {
      Swal.fire({
        title: "Error",
        text: error.message || "Failed to add transaction",
        icon: "error",
      });
    }
  };

  const handleEditTransaction = (transaction: Transaction) => {
    console.log("Edit transaction:", transaction);
    Swal.fire({
      title: "Edit Transaction",
      text: "Edit functionality coming soon!",
      icon: "info",
    });
  };

  const handleDeleteTransaction = async (id: string) => {
    try {
      await transactionService.deleteTransaction(id);
    } catch (error: any) {
      Swal.fire({
        title: "Error",
        text: error.message || "Failed to delete transaction",
        icon: "error",
      });
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-current border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]" />
          <p className="mt-2 text-muted-foreground">Loading transactions...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">
            Overview of your financial transactions
          </p>
        </div>
        <AddTransactionDialog onAdd={handleAddTransaction} />
      </div>

      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Balance"
          value={`₱${balance.toLocaleString("en-PH", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}`}
          icon={Wallet}
          iconBg="bg-chart-1/10"
        />
        <StatCard
          title="Total Income"
          value={`₱${totalIncome.toLocaleString("en-PH", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}`}
          icon={TrendingUp}
          iconBg="bg-chart-1/10"
        />
        <StatCard
          title="Total Expenses"
          value={`₱${totalExpenses.toLocaleString("en-PH", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}`}
          icon={TrendingDown}
          iconBg="bg-destructive/10"
        />
        <StatCard
          title="Transactions"
          value={transactions.length.toString()}
          icon={Receipt}
          iconBg="bg-primary/10"
        />
      </div>

      <Card className="hover-elevate transition-all duration-200">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Recent Transactions</CardTitle>
              <CardDescription>Your last 10 transactions</CardDescription>
            </div>
            <Button variant="outline" onClick={() => window.location.href = "/transactions"}>
              View All
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <TransactionTable
            transactions={transactions.slice(0, 10)}
            onEdit={handleEditTransaction}
            onDelete={handleDeleteTransaction}
          />
        </CardContent>
      </Card>
    </div>
  );
}
