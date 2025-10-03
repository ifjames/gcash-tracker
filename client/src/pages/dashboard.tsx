import { useState, useEffect } from "react";
import { Wallet, TrendingUp, TrendingDown, Receipt } from "lucide-react";
import { StatCard } from "@/components/stat-card";
import { TransactionTable, Transaction } from "@/components/transaction-table";
import { AddTransactionDialog } from "@/components/add-transaction-dialog";
import { SearchFilter } from "@/components/search-filter";
import { useAuth } from "@/hooks/useAuth";
import { transactionService } from "@/services/transactionService";
import Swal from "sweetalert2";

export default function DashboardPage() {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [filteredTransactions, setFilteredTransactions] = useState<Transaction[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState<{ category?: string; type?: string }>({});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const unsubscribe = transactionService.subscribeToTransactions(
      user.uid,
      (newTransactions) => {
        setTransactions(newTransactions);
        applyFilters(newTransactions, searchQuery, filters);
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

  const applyFilters = (
    txns: Transaction[],
    query: string,
    activeFilters: { category?: string; type?: string }
  ) => {
    let filtered = txns;

    if (query) {
      filtered = filtered.filter(
        (t) =>
          t.description.toLowerCase().includes(query.toLowerCase()) ||
          t.category.toLowerCase().includes(query.toLowerCase())
      );
    }

    if (activeFilters.category) {
      filtered = filtered.filter((t) => t.category === activeFilters.category);
    }

    if (activeFilters.type && activeFilters.type !== "all") {
      filtered = filtered.filter((t) => t.type === activeFilters.type);
    }

    setFilteredTransactions(filtered);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    applyFilters(transactions, query, filters);
  };

  const handleFilterCategory = (category: string) => {
    const newFilters = { ...filters, category: category || undefined };
    setFilters(newFilters);
    applyFilters(transactions, searchQuery, newFilters);
  };

  const handleFilterType = (type: string) => {
    const newFilters = { ...filters, type: type === "all" ? undefined : type };
    setFilters(newFilters);
    applyFilters(transactions, searchQuery, newFilters);
  };

  const handleClearFilters = () => {
    setFilters({});
    setSearchQuery("");
    setFilteredTransactions(transactions);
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
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">
            Overview of your financial transactions
          </p>
        </div>
        <AddTransactionDialog onAdd={handleAddTransaction} />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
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

      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Recent Transactions</h2>
        <SearchFilter
          onSearch={handleSearch}
          onFilterCategory={handleFilterCategory}
          onFilterType={handleFilterType}
          onClearFilters={handleClearFilters}
          activeFilters={filters}
        />
        <TransactionTable
          transactions={filteredTransactions}
          onEdit={handleEditTransaction}
          onDelete={handleDeleteTransaction}
        />
      </div>
    </div>
  );
}
