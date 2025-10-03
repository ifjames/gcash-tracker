import { TransactionTable, Transaction } from "../transaction-table";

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
];

export default function TransactionTableExample() {
  return (
    <div className="p-4">
      <TransactionTable
        transactions={mockTransactions}
        onEdit={(t) => console.log("Edit:", t)}
        onDelete={(id) => console.log("Delete:", id)}
      />
    </div>
  );
}
