import { AddTransactionDialog } from "../add-transaction-dialog";

export default function AddTransactionDialogExample() {
  return (
    <div className="p-4">
      <AddTransactionDialog
        onAdd={(transaction) => console.log("New transaction:", transaction)}
      />
    </div>
  );
}
