import { useState, useEffect } from "react";
import { Plus, Download, Filter } from "lucide-react";
import { TransactionTable, Transaction } from "@/components/transaction-table";
import { AddTransactionDialog } from "@/components/add-transaction-dialog";
import { SearchFilter } from "@/components/search-filter";
import { useAuth } from "@/hooks/useAuth";
import { transactionService } from "@/services/transactionService";
import { PageLoader } from "@/components/page-loader";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import Swal from "sweetalert2";

export default function TransactionsPage() {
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

  const handleExportTransactions = () => {
    Swal.fire({
      title: "Export Transactions",
      text: "Export functionality coming soon!",
      icon: "info",
    });
  };

  if (isLoading) {
    return <PageLoader />;
  }

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Transactions</h1>
          <p className="text-muted-foreground">
            View and manage all your transactions
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleExportTransactions} className="gap-2">
            <Download className="h-4 w-4" />
            Export
          </Button>
          <AddTransactionDialog onAdd={handleAddTransaction} />
        </div>
      </div>

      <div className="grid gap-4 grid-cols-1 sm:grid-cols-3">
        <Card className="hover-elevate transition-all duration-200">
          <CardHeader>
            <CardTitle className="text-sm font-medium">Total Transactions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{transactions.length}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {filteredTransactions.length !== transactions.length && 
                `${filteredTransactions.length} filtered`}
            </p>
          </CardContent>
        </Card>

        <Card className="hover-elevate transition-all duration-200">
          <CardHeader>
            <CardTitle className="text-sm font-medium">Total Income</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-chart-1">
              ₱{totalIncome.toLocaleString("en-PH", { minimumFractionDigits: 2 })}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {transactions.filter((t) => t.type === "income").length} transactions
            </p>
          </CardContent>
        </Card>

        <Card className="hover-elevate transition-all duration-200">
          <CardHeader>
            <CardTitle className="text-sm font-medium">Total Expenses</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">
              ₱{totalExpenses.toLocaleString("en-PH", { minimumFractionDigits: 2 })}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {transactions.filter((t) => t.type === "expense").length} transactions
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="hover-elevate transition-all duration-200">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>All Transactions</CardTitle>
              <CardDescription>
                Complete list of your income and expenses
              </CardDescription>
            </div>
            <Filter className="h-5 w-5 text-muted-foreground" />
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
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
        </CardContent>
      </Card>
    </div>
  );
}
