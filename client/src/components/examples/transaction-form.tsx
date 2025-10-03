import { TransactionForm } from "../transaction-form";

export default function TransactionFormExample() {
  return (
    <div className="p-4 max-w-md">
      <TransactionForm
        onSubmit={(data) => console.log("Form submitted:", data)}
      />
    </div>
  );
}
