import { useState } from "react";
import { format } from "date-fns";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Edit, Trash2, Calendar, Tag } from "lucide-react";
import Swal from "sweetalert2";

export interface Transaction {
  id: string;
  date: Date;
  description: string;
  category: string;
  amount: number;
  type: "income" | "expense";
}

interface TransactionTableProps {
  transactions: Transaction[];
  onEdit: (transaction: Transaction) => void;
  onDelete: (id: string) => void;
}

export function TransactionTable({
  transactions,
  onEdit,
  onDelete,
}: TransactionTableProps) {
  const handleDelete = async (id: string) => {
    const result = await Swal.fire({
      title: "Delete Transaction?",
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "hsl(0 84% 60%)",
      cancelButtonColor: "hsl(214 32% 91%)",
      confirmButtonText: "Yes, delete it",
      cancelButtonText: "Cancel",
    });

    if (result.isConfirmed) {
      onDelete(id);
      Swal.fire({
        title: "Deleted!",
        text: "Transaction has been deleted.",
        icon: "success",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };

  if (transactions.length === 0) {
    return (
      <div className="border rounded-md p-12 text-center">
        <div className="flex flex-col items-center gap-2 text-muted-foreground">
          <p className="text-lg">No transactions yet</p>
          <p className="text-sm">Add your first transaction to get started</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Desktop Table View */}
      <div className="hidden md:block rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Category</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {transactions.map((transaction) => (
              <TableRow key={transaction.id} className="hover-elevate">
                <TableCell data-testid={`text-date-${transaction.id}`}>
                  {format(transaction.date, "MMM dd, yyyy")}
                </TableCell>
                <TableCell data-testid={`text-description-${transaction.id}`}>
                  {transaction.description}
                </TableCell>
                <TableCell>
                  <Badge variant="secondary" data-testid={`badge-category-${transaction.id}`}>
                    {transaction.category}
                  </Badge>
                </TableCell>
                <TableCell
                  className={`text-right font-mono font-semibold ${
                    transaction.type === "income"
                      ? "text-chart-1"
                      : "text-destructive"
                  }`}
                  data-testid={`text-amount-${transaction.id}`}
                >
                  {transaction.type === "income" ? "+" : "-"}₱
                  {Math.abs(transaction.amount).toLocaleString("en-PH", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onEdit(transaction)}
                      data-testid={`button-edit-${transaction.id}`}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDelete(transaction.id)}
                      data-testid={`button-delete-${transaction.id}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Mobile Card View */}
      <div className="md:hidden space-y-3">
        {transactions.map((transaction) => (
          <Card key={transaction.id} className="hover-elevate transition-all duration-200">
            <CardContent className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 space-y-2 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-medium truncate" data-testid={`text-description-${transaction.id}`}>
                      {transaction.description}
                    </h3>
                    <div
                      className={`font-mono font-bold text-lg whitespace-nowrap ${
                        transaction.type === "income"
                          ? "text-chart-1"
                          : "text-destructive"
                      }`}
                      data-testid={`text-amount-${transaction.id}`}
                    >
                      {transaction.type === "income" ? "+" : "-"}₱
                      {Math.abs(transaction.amount).toLocaleString("en-PH", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1" data-testid={`text-date-${transaction.id}`}>
                      <Calendar className="h-3.5 w-3.5" />
                      {format(transaction.date, "MMM dd, yyyy")}
                    </div>
                    <div className="flex items-center gap-1">
                      <Tag className="h-3.5 w-3.5" />
                      <Badge variant="secondary" className="text-xs" data-testid={`badge-category-${transaction.id}`}>
                        {transaction.category}
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-2 mt-3 pt-3 border-t">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onEdit(transaction)}
                  className="flex-1"
                  data-testid={`button-edit-${transaction.id}`}
                >
                  <Edit className="h-3.5 w-3.5 mr-1.5" />
                  Edit
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleDelete(transaction.id)}
                  className="flex-1 text-destructive hover:text-destructive"
                  data-testid={`button-delete-${transaction.id}`}
                >
                  <Trash2 className="h-3.5 w-3.5 mr-1.5" />
                  Delete
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  );
}
