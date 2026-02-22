'use client';

import { useEffect, useRef, useState } from 'react';
import { FinanceManager, SortCriteria } from '@/lib/core/FinanceManager';
import { Transaction, TransactionType, TransactionCategory } from '@/lib/models/Transaction';
import { TransactionForm } from '@/components/finance/TransactionForm';
import { TransactionList } from '@/components/finance/TransactionList';
import { SummaryCard } from '@/components/finance/SummaryCard';
import { FilterBar } from '@/components/finance/FilterBar';
import { AnalyticsCard } from '@/components/finance/AnalyticsCard';
import { ConfirmModal } from '@/components/finance/ConfirmModal';
import { MonthSelector } from '@/components/finance/MonthSelector';
import { Button } from '@/components/ui/button';
import { Trash2 } from 'lucide-react';

export default function FinancePage() {
  const managerRef = useRef<FinanceManager | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [filterType, setFilterType] = useState<'all' | TransactionType>('all');
  const [sortCriteria, setSortCriteria] = useState<SortCriteria>('newest');
  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const [year, setYear] = useState(new Date().getFullYear());
  const [confirmModal, setConfirmModal] = useState<{
    isOpen: boolean;
    type: 'delete-transaction' | 'clear-all';
    transactionId?: string;
  }>({
    isOpen: false,
    type: 'delete-transaction',
  });

  // Initialize FinanceManager
  useEffect(() => {
    managerRef.current = new FinanceManager();
    updateTransactions();
  }, []);

  // Update transactions display when filters/sort/month changes
  useEffect(() => {
    updateTransactions();
  }, [filterType, sortCriteria, month, year]);

  const updateTransactions = () => {
    if (!managerRef.current) return;

    // Get transactions for selected month
    const monthTransactions = managerRef.current.getTransactionsByMonth(month, year);

    // Apply filter
    const filtered = managerRef.current.getFilteredTransactions(filterType);
    const monthFiltered = monthTransactions.filter((t) =>
      filterType === 'all' ? true : t.type === filterType
    );

    // Apply sort
    const sorted = managerRef.current.getSortedTransactions(
      monthFiltered,
      sortCriteria
    );

    setTransactions(sorted);
  };

  const handleAddTransaction = (
    type: TransactionType,
    category: TransactionCategory,
    amount: number,
    description: string,
    date: Date
  ) => {
    if (!managerRef.current) return;
    managerRef.current.addTransaction(type, category, amount, description, date);
    updateTransactions();
  };

  const handleDeleteTransaction = (id: string) => {
    setConfirmModal({
      isOpen: true,
      type: 'delete-transaction',
      transactionId: id,
    });
  };

  const confirmDeleteTransaction = () => {
    if (!managerRef.current || !confirmModal.transactionId) return;
    managerRef.current.deleteTransaction(confirmModal.transactionId);
    updateTransactions();
    setConfirmModal({ isOpen: false, type: 'delete-transaction' });
  };

  const handleClearAll = () => {
    setConfirmModal({
      isOpen: true,
      type: 'clear-all',
    });
  };

  const confirmClearAll = () => {
    if (!managerRef.current) return;
    managerRef.current.clearAll();
    updateTransactions();
    setConfirmModal({ isOpen: false, type: 'clear-all' });
  };

  const handleMonthChange = (newMonth: number, newYear: number) => {
    setMonth(newMonth);
    setYear(newYear);
  };

  // Calculate summaries for current month
  const totalIncome = managerRef.current
    ? managerRef.current.calculateTotalIncome(
        managerRef.current.getTransactionsByMonth(month, year)
      )
    : 0;

  const totalExpense = managerRef.current
    ? managerRef.current.calculateTotalExpense(
        managerRef.current.getTransactionsByMonth(month, year)
      )
    : 0;

  const balance = totalIncome - totalExpense;
  const healthStatus = managerRef.current
    ? managerRef.current.getFinancialHealthStatus(balance, totalIncome)
    : 'moderate';

  const topSpending = managerRef.current
    ? managerRef.current.getTopSpendingCategory()
    : null;

  return (
    <main className="min-h-screen bg-gradient-to-br from-background to-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Header Section */}
        <div className="mb-10 sm:mb-12">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-4xl sm:text-5xl font-bold text-primary mb-2">Finance Tracker</h1>
              <p className="text-lg text-muted-foreground">Track your income and expenses in Indonesian Rupiah</p>
            </div>
            <Button
              variant="destructive"
              size="sm"
              onClick={handleClearAll}
              className="bg-red-600 hover:bg-red-700 text-white flex items-center gap-2 w-fit"
            >
              <Trash2 className="w-4 h-4" />
              Clear All
            </Button>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="space-y-8">
          {/* Month Selector */}
          <MonthSelector
            month={month}
            year={year}
            onMonthChange={handleMonthChange}
          />

          {/* Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            <SummaryCard
              totalIncome={totalIncome}
              totalExpense={totalExpense}
              balance={balance}
              healthStatus={healthStatus}
              month={month}
              year={year}
            />
          </div>

          {/* Form & Analytics Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Form */}
            <div className="lg:col-span-1">
              <TransactionForm onAddTransaction={handleAddTransaction} />
            </div>

            {/* Analytics Card - Show only if there are expenses */}
            {topSpending && totalExpense > 0 && (
              <div className="lg:col-span-2">
                <AnalyticsCard
                  category={topSpending.category}
                  amount={topSpending.amount}
                  percentage={topSpending.percentage}
                  isHighSpending={topSpending.isHighSpending}
                />
              </div>
            )}
          </div>

          {/* Transactions Section */}
          <div className="space-y-5">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">Transactions</h2>
              <FilterBar
                filterType={filterType}
                sortCriteria={sortCriteria}
                onFilterChange={setFilterType}
                onSortChange={setSortCriteria}
              />
            </div>

            {/* Transaction List */}
            <TransactionList
              transactions={transactions}
              onDeleteTransaction={handleDeleteTransaction}
            />
          </div>
        </div>
      </div>

      {/* Confirm Modal */}
      <ConfirmModal
        isOpen={confirmModal.isOpen}
        title={
          confirmModal.type === 'delete-transaction'
            ? 'Delete Transaction'
            : 'Clear All Transactions'
        }
        description={
          confirmModal.type === 'delete-transaction'
            ? 'Are you sure you want to delete this transaction? This action cannot be undone.'
            : 'Are you sure you want to delete all transactions? This action cannot be undone.'
        }
        onConfirm={
          confirmModal.type === 'delete-transaction'
            ? confirmDeleteTransaction
            : confirmClearAll
        }
        onCancel={() => setConfirmModal({ isOpen: false, type: 'delete-transaction' })}
        isDangerous
      />
    </main>
  );
}
