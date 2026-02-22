import { Transaction, TransactionType, TransactionCategory } from '../models/Transaction';

export type SortCriteria = 'newest' | 'oldest' | 'highest' | 'lowest';
export type HealthStatus = 'healthy' | 'moderate' | 'critical';

interface TopSpendingCategory {
  category: TransactionCategory;
  amount: number;
  percentage: number;
  isHighSpending: boolean;
}

export class FinanceManager {
  private transactions: Transaction[] = [];
  private storageKey = 'finance_transactions';

  constructor() {
    this.loadFromStorage();
  }

  // CRUD Operations
  addTransaction(
    type: TransactionType,
    category: TransactionCategory,
    amount: number,
    description: string,
    date: Date
  ): Transaction {
    const transaction = new Transaction(type, category, amount, description, date);
    this.transactions.push(transaction);
    this.saveToStorage();
    return transaction;
  }

  deleteTransaction(id: string): boolean {
    const index = this.transactions.findIndex((t) => t.id === id);
    if (index > -1) {
      this.transactions.splice(index, 1);
      this.saveToStorage();
      return true;
    }
    return false;
  }

  getTransactions(): Transaction[] {
    return this.transactions;
  }

  // Filtering & Sorting
  getFilteredTransactions(type: 'all' | TransactionType): Transaction[] {
    if (type === 'all') {
      return this.transactions;
    }
    return this.transactions.filter((t) => t.type === type);
  }

  getSortedTransactions(
    transactions: Transaction[],
    criteria: SortCriteria
  ): Transaction[] {
    const sorted = [...transactions];
    switch (criteria) {
      case 'newest':
        sorted.sort((a, b) => b.date.getTime() - a.date.getTime());
        break;
      case 'oldest':
        sorted.sort((a, b) => a.date.getTime() - b.date.getTime());
        break;
      case 'highest':
        sorted.sort((a, b) => b.amount - a.amount);
        break;
      case 'lowest':
        sorted.sort((a, b) => a.amount - b.amount);
        break;
    }
    return sorted;
  }

  // Monthly Filtering
  getTransactionsByMonth(month: number, year: number): Transaction[] {
    return this.transactions.filter((t) => {
      const txMonth = t.date.getMonth() + 1;
      const txYear = t.date.getFullYear();
      return txMonth === month && txYear === year;
    });
  }

  // Summary Calculations
  calculateTotalIncome(transactions: Transaction[]): number {
    return transactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
  }

  calculateTotalExpense(transactions: Transaction[]): number {
    return transactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
  }

  calculateBalance(income: number, expense: number): number {
    return income - expense;
  }

  // Financial Health Indicator
  getFinancialHealthStatus(
    balance: number,
    totalIncome: number
  ): HealthStatus {
    if (totalIncome === 0) {
      return balance >= 0 ? 'moderate' : 'critical';
    }

    const balancePercentage = (balance / totalIncome) * 100;

    if (balancePercentage > 50) {
      return 'healthy';
    } else if (balancePercentage >= 0) {
      return 'moderate';
    } else {
      return 'critical';
    }
  }

  // Category Analytics
  getTopSpendingCategory(): TopSpendingCategory | null {
    const expenseTransactions = this.transactions.filter(
      (t) => t.type === 'expense'
    );

    if (expenseTransactions.length === 0) {
      return null;
    }

    const categoryMap = new Map<TransactionCategory, number>();

    expenseTransactions.forEach((t) => {
      const current = categoryMap.get(t.category) || 0;
      categoryMap.set(t.category, current + t.amount);
    });

    let topCategory: TransactionCategory | null = null;
    let maxAmount = 0;

    categoryMap.forEach((amount, category) => {
      if (amount > maxAmount) {
        maxAmount = amount;
        topCategory = category;
      }
    });

    if (!topCategory) {
      return null;
    }

    const totalExpense = this.calculateTotalExpense(expenseTransactions);
    const percentage = (maxAmount / totalExpense) * 100;
    const isHighSpending = percentage > 40;

    return {
      category: topCategory,
      amount: maxAmount,
      percentage: Math.round(percentage),
      isHighSpending,
    };
  }

  // Persistence
  saveToStorage(): void {
    if (typeof window !== 'undefined') {
      const data = this.transactions.map((t) => t.toJSON());
      localStorage.setItem(this.storageKey, JSON.stringify(data));
    }
  }

  loadFromStorage(): void {
    if (typeof window !== 'undefined') {
      const data = localStorage.getItem(this.storageKey);
      if (data) {
        try {
          const parsed = JSON.parse(data);
          this.transactions = parsed.map((item: any) =>
            Transaction.fromJSON(item)
          );
        } catch (error) {
          console.error('Error loading transactions from storage:', error);
          this.transactions = [];
        }
      }
    }
  }

  clearAll(): void {
    this.transactions = [];
    if (typeof window !== 'undefined') {
      localStorage.removeItem(this.storageKey);
    }
  }
}
