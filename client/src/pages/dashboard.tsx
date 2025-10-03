import { useState } from "react";
import { Wallet, TrendingUp, TrendingDown, Receipt } from "lucide-react";
import { StatCard } from "@/components/stat-card";
import { TransactionTable, Transaction } from "@/components/transaction-table";
import { AddTransactionDialog } from "@/components/add-transaction-dialog";
import { SearchFilter } from "@/components/search-filter";

//todo: remove mock functionality
const mockTransactions: Transaction[] = [
  {
    id: "1",
    date: new Date(2025, 9, 1),
    description: "Monthly Salary",
    category: "Salary",
    amount: 45000,
    type: "income",
  },
  {
    id: "2",
    date: new Date(2025, 9, 3),
    description: "Grocery Shopping",
    category: "Food & Dining",
    amount: 2500,
    type: "expense",
  },
  {
    id: "3",
    date: new Date(2025, 9, 5),
    description: "Freelance Project",
    category: "Freelance",
    amount: 15000,
    type: "income",
  },
  {
    id: "4",
    date: new Date(2025, 9, 7),
    description: "Electric Bill",
    category: "Bills & Utilities",
    amount: 3200,
    type: "expense",
  },
  {
    id: "5",
    date: new Date(2025, 9, 10),
    description: "Transportation",
    category: "Transportation",
    amount: 800,
    type: "expense",
  },
];

export default function DashboardPage() {
  const [transactions, setTransactions] = useState<Transaction[]>(mockTransactions);
  const [filteredTransactions, setFilteredTransactions] = useState<Transaction[]>(mockTransactions);
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState<{ category?: string; type?: string }>({});

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpenses;

  const handleAddTransaction = (newTransaction: Omit<Transaction, "id">) => {
    const transaction: Transaction = {
      ...newTransaction,
      id: Date.now().toString(),
    };
    const updated = [transaction, ...transactions];
    setTransactions(updated);
    applyFilters(updated, searchQuery, filters);
    console.log("Transaction added:", transaction);
  };

  const handleEditTransaction = (transaction: Transaction) => {
    console.log("Edit transaction:", transaction);
  };

  const handleDeleteTransaction = (id: string) => {
    const updated = transactions.filter((t) => t.id !== id);
    setTransactions(updated);
    applyFilters(updated, searchQuery, filters);
    console.log("Transaction deleted:", id);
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
          change="+12.5%"
          changeType="positive"
          icon={TrendingUp}
          iconBg="bg-chart-1/10"
        />
        <StatCard
          title="Total Expenses"
          value={`₱${totalExpenses.toLocaleString("en-PH", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}`}
          change="-8.2%"
          changeType="negative"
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
