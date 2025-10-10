import { useState, useEffect, useRef } from "react";
import { Plus, Download, Upload, Trash2, Filter } from "lucide-react";
import { TransactionTable, Transaction } from "@/components/transaction-table";
import { AddTransactionDialog } from "@/components/add-transaction-dialog";
import { SearchFilter } from "@/components/search-filter";
import { useAuth } from "@/hooks/useAuth";
import { transactionService } from "@/services/transactionService";
import { PageLoader } from "@/components/page-loader";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import Swal from "sweetalert2";
import * as XLSX from "xlsx";

export default function TransactionsPage() {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [filteredTransactions, setFilteredTransactions] = useState<Transaction[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState<{ category?: string; type?: string }>({});
  const [isLoading, setIsLoading] = useState(true);
  const fileInputRef = useRef<HTMLInputElement>(null);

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

  const handleExportToExcel = () => {
    if (transactions.length === 0) {
      Swal.fire({
        title: "No Data",
        text: "No transactions to export",
        icon: "info",
      });
      return;
    }

    const exportData = transactions.map((t) => ({
      Date: t.date.toLocaleDateString("en-PH"),
      Description: t.description,
      Category: t.category,
      Type: t.type,
      Amount: t.amount,
    }));

    const worksheet = XLSX.utils.json_to_sheet(exportData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Transactions");

    const fileName = `gcash-transactions-${new Date().toISOString().split("T")[0]}.xlsx`;
    XLSX.writeFile(workbook, fileName);

    Swal.fire({
      title: "Success!",
      text: "Transactions exported successfully",
      icon: "success",
      timer: 1500,
      showConfirmButton: false,
    });
  };

  const handleImportFromExcel = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || !user) return;

    try {
      const data = await file.arrayBuffer();
      const workbook = XLSX.read(data);
      const worksheet = workbook.Sheets[workbook.SheetNames[0]];
      const jsonData = XLSX.utils.sheet_to_json(worksheet) as any[];

      if (jsonData.length === 0) {
        Swal.fire({
          title: "No Data",
          text: "No transactions found in the file",
          icon: "warning",
        });
        return;
      }

      let imported = 0;
      for (const row of jsonData) {
        if (row.Description && row.Category && row.Type && row.Amount) {
          await transactionService.addTransaction(user.uid, {
            description: row.Description,
            category: row.Category,
            type: row.Type.toLowerCase(),
            amount: Number(row.Amount),
            date: row.Date ? new Date(row.Date) : new Date(),
          });
          imported++;
        }
      }

      Swal.fire({
        title: "Success!",
        text: `${imported} transaction(s) imported successfully`,
        icon: "success",
      });
    } catch (error: any) {
      Swal.fire({
        title: "Error",
        text: error.message || "Failed to import transactions",
        icon: "error",
      });
    }

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleClearAllData = async () => {
    if (!user) return;

    const result = await Swal.fire({
      title: "Clear All Data?",
      text: "This will permanently delete all your transactions. This action cannot be undone!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "hsl(0 84% 60%)",
      cancelButtonColor: "hsl(214 32% 91%)",
      confirmButtonText: "Yes, clear all data",
      cancelButtonText: "Cancel",
    });

    if (result.isConfirmed) {
      try {
        await transactionService.clearAllTransactions(user.uid);
        Swal.fire({
          title: "Cleared!",
          text: "All transactions have been deleted.",
          icon: "success",
          timer: 1500,
          showConfirmButton: false,
        });
      } catch (error: any) {
        Swal.fire({
          title: "Error",
          text: error.message || "Failed to clear transactions",
          icon: "error",
        });
      }
    }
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
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="gap-2" data-testid="button-data-menu">
                <Download className="h-4 w-4" />
                Data
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={handleExportToExcel} data-testid="button-export-excel">
                <Download className="h-4 w-4 mr-2" />
                Export to Excel
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => fileInputRef.current?.click()} data-testid="button-import-excel">
                <Upload className="h-4 w-4 mr-2" />
                Import from Excel
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleClearAllData} className="text-destructive" data-testid="button-clear-data">
                <Trash2 className="h-4 w-4 mr-2" />
                Clear All Data
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <AddTransactionDialog onAdd={handleAddTransaction} />
          <input
            ref={fileInputRef}
            type="file"
            accept=".xlsx,.xls"
            onChange={handleImportFromExcel}
            className="hidden"
            data-testid="input-file-import"
          />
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
