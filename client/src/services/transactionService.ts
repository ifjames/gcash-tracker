import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
  onSnapshot,
  Timestamp,
  getDocs,
} from "firebase/firestore";
import { db } from "@/lib/firebase";

export interface FirestoreTransaction {
  id?: string;
  userId: string;
  description: string;
  amount: number;
  category: string;
  type: "income" | "expense";
  date: Timestamp;
  createdAt: Timestamp;
}

export interface Transaction {
  id: string;
  description: string;
  amount: number;
  category: string;
  type: "income" | "expense";
  date: Date;
}

const COLLECTION_NAME = "transactions";

export const transactionService = {
  // Add a new transaction
  async addTransaction(
    userId: string,
    transaction: Omit<Transaction, "id">
  ): Promise<string> {
    const docRef = await addDoc(collection(db, COLLECTION_NAME), {
      userId,
      description: transaction.description,
      amount: transaction.amount,
      category: transaction.category,
      type: transaction.type,
      date: Timestamp.fromDate(transaction.date),
      createdAt: Timestamp.now(),
    });
    return docRef.id;
  },

  // Update a transaction
  async updateTransaction(
    transactionId: string,
    updates: Partial<Omit<Transaction, "id">>
  ): Promise<void> {
    const docRef = doc(db, COLLECTION_NAME, transactionId);
    const updateData: any = { ...updates };
    if (updates.date) {
      updateData.date = Timestamp.fromDate(updates.date);
    }
    await updateDoc(docRef, updateData);
  },

  // Delete a transaction
  async deleteTransaction(transactionId: string): Promise<void> {
    const docRef = doc(db, COLLECTION_NAME, transactionId);
    await deleteDoc(docRef);
  },

  // Get all transactions for a user (one-time fetch)
  async getTransactions(userId: string): Promise<Transaction[]> {
    const q = query(
      collection(db, COLLECTION_NAME),
      where("userId", "==", userId)
    );
    const querySnapshot = await getDocs(q);
    const transactions = querySnapshot.docs.map((doc) => {
      const data = doc.data() as FirestoreTransaction;
      return {
        id: doc.id,
        description: data.description,
        amount: data.amount,
        category: data.category,
        type: data.type,
        date: data.date.toDate(),
      };
    });
    
    return transactions.sort((a, b) => b.date.getTime() - a.date.getTime());
  },

  // Subscribe to real-time updates
  subscribeToTransactions(
    userId: string,
    callback: (transactions: Transaction[]) => void
  ): () => void {
    const q = query(
      collection(db, COLLECTION_NAME),
      where("userId", "==", userId)
    );

    const unsubscribe = onSnapshot(
      q,
      (querySnapshot) => {
        const transactions: Transaction[] = querySnapshot.docs.map((doc) => {
          const data = doc.data() as FirestoreTransaction;
          return {
            id: doc.id,
            description: data.description,
            amount: data.amount,
            category: data.category,
            type: data.type,
            date: data.date.toDate(),
          };
        });
        
        const sortedTransactions = transactions.sort((a, b) => b.date.getTime() - a.date.getTime());
        callback(sortedTransactions);
      },
      (error) => {
        if (error.name !== 'AbortError') {
          console.error("Error in transaction subscription:", error);
        }
      }
    );

    return unsubscribe;
  },

  // Clear all transactions for a user
  async clearAllTransactions(userId: string): Promise<void> {
    const q = query(
      collection(db, COLLECTION_NAME),
      where("userId", "==", userId)
    );
    const querySnapshot = await getDocs(q);
    
    const deletePromises = querySnapshot.docs.map((doc) => 
      deleteDoc(doc.ref)
    );
    
    await Promise.all(deletePromises);
  },
};
