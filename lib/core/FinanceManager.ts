import { Transaction, TransactionType, TransactionCategory, TransactionJSON } from '../models/Transaction';

export type SortCriteria = 'newest' | 'oldest' | 'highest' | 'lowest';
export type HealthStatus = 'healthy' | 'moderate' | 'critical';

export interface TopSpendingCategory {
  category: TransactionCategory;
  amount: number;
  percentage: number;
  isHighSpending: boolean;
}

export class FinanceManager {
  private transactions: Transaction[] = [];
  private readonly storageKey = 'finance_transactions';

  constructor() {
    this.loadFromStorage();
  }

  addTransaction(
    type: TransactionType,
    category: TransactionCategory,
    amount: number,
    description: string,
    date: Date
  ): Transaction {
    if (amount <= 0) throw new Error('Amount harus lebih dari 0');
    if (!description.trim()) throw new Error('Deskripsi tidak boleh kosong');

    const transaction = new Transaction(type, category, amount, description.trim(), date);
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
    return [...this.transactions];
  }

  getFilteredTransactions(
    transactions: Transaction[],
    type: 'all' | TransactionType
  ): Transaction[] {
    if (type === 'all') return transactions;
    return transactions.filter((t) => t.type === type);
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

  getTransactionsByMonth(month: number, year: number): Transaction[] {
    return this.transactions.filter((t) => {
      return t.date.getMonth() + 1 === month && t.date.getFullYear() === year;
    });
  }

  getProcessedTransactions(
    month: number,
    year: number,
    filterType: 'all' | TransactionType,
    sortCriteria: SortCriteria
  ): Transaction[] {
    const monthly = this.getTransactionsByMonth(month, year);
    const filtered = this.getFilteredTransactions(monthly, filterType);
    return this.getSortedTransactions(filtered, sortCriteria);
  }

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

  getFinancialHealthStatus(balance: number, totalIncome: number): HealthStatus {
    if (totalIncome === 0) return balance >= 0 ? 'moderate' : 'critical';
    const balancePercentage = (balance / totalIncome) * 100;
    if (balancePercentage > 50) return 'healthy';
    if (balancePercentage >= 0) return 'moderate';
    return 'critical';
  }

  getTopSpendingCategory(month: number, year: number): TopSpendingCategory | null {
    const expenseTransactions = this.getTransactionsByMonth(month, year)
      .filter((t) => t.type === 'expense');

    if (expenseTransactions.length === 0) return null;

    const categoryMap = new Map<TransactionCategory, number>();
    expenseTransactions.forEach((t) => {
      categoryMap.set(t.category, (categoryMap.get(t.category) ?? 0) + t.amount);
    });

    let topCategory: TransactionCategory | null = null;
    let maxAmount = 0;

    categoryMap.forEach((amount, category) => {
      if (amount > maxAmount) {
        maxAmount = amount;
        topCategory = category;
      }
    });

    if (!topCategory) return null;

    const totalExpense = this.calculateTotalExpense(expenseTransactions);
    const percentage = (maxAmount / totalExpense) * 100;

    return {
      category: topCategory,
      amount: maxAmount,
      percentage: Math.round(percentage),
      isHighSpending: percentage > 40,
    };
  }

  saveToStorage(): void {
    if (typeof window === 'undefined') return;
    const data: TransactionJSON[] = this.transactions.map((t) => t.toJSON());
    localStorage.setItem(this.storageKey, JSON.stringify(data));
  }

  loadFromStorage(): void {
    if (typeof window === 'undefined') return;
    const raw = localStorage.getItem(this.storageKey);
    if (!raw) return;
    try {
      const parsed: TransactionJSON[] = JSON.parse(raw);
      this.transactions = parsed.map((item) => Transaction.fromJSON(item));
    } catch (error) {
      console.error('Gagal memuat data dari localStorage:', error);
      this.transactions = [];
    }
  }

  clearAll(): void {
    this.transactions = [];
    if (typeof window !== 'undefined') {
      localStorage.removeItem(this.storageKey);
    }
  }
}