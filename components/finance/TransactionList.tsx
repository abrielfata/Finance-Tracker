'use client';

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Transaction } from '@/lib/models/Transaction';
import { Trash2, AlertCircle } from 'lucide-react';
import { formatIDR } from '@/lib/utils/currency';

interface TransactionListProps {
  transactions: Transaction[];
  onDeleteTransaction: (id: string) => void;
}

const getCategoryDisplay = (category: string): string => {
  return category.charAt(0).toUpperCase() + category.slice(1);
};

const formatDate = (date: Date): string => {
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

const getTypeColor = (type: string): string => {
  return type === 'income' ? 'text-green-700' : 'text-red-700';
};

const getTypeBgColor = (type: string): string => {
  return type === 'income' ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200';
};

export function TransactionList({
  transactions,
  onDeleteTransaction,
}: TransactionListProps) {
  if (transactions.length === 0) {
    return (
      <Card className="p-12 bg-card border border-border flex items-center justify-center min-h-64">
        <div className="text-center">
          <div className="flex justify-center mb-4">
            <AlertCircle className="w-12 h-12 text-muted-foreground/40" />
          </div>
          <p className="text-foreground text-lg font-semibold">
            No transactions found
          </p>
          <p className="text-muted-foreground text-sm mt-1">
            Add your first transaction to get started
          </p>
        </div>
      </Card>
    );
  }

  return (
    <Card className="bg-card border border-border overflow-hidden shadow-sm">
      <div className="divide-y divide-border">
        {transactions.map((transaction) => (
          <div
            key={transaction.id}
            className={`p-4 md:p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-3 md:gap-4 hover:bg-secondary/50 transition-colors duration-200 border-l-4 ${
              transaction.type === 'income'
                ? 'border-l-green-500'
                : 'border-l-red-500'
            }`}
          >
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-2 flex-wrap">
                <div
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${getTypeBgColor(
                    transaction.type
                  )} ${getTypeColor(transaction.type)}`}
                >
                  {transaction.type === 'income' ? '+' : '-'}
                  {getCategoryDisplay(transaction.category)}
                </div>
              </div>
              <p className="text-foreground font-medium text-sm md:text-base break-words">
                {transaction.description}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                {formatDate(transaction.date)}
              </p>
            </div>

            <div className="flex items-center justify-between md:justify-end gap-3 md:gap-4">
              <p className={`text-base md:text-lg font-bold ${getTypeColor(transaction.type)} whitespace-nowrap`}>
                {transaction.type === 'income' ? '+' : '-'}{formatIDR(transaction.amount)}
              </p>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onDeleteTransaction(transaction.id)}
                className="hover:bg-destructive/10 hover:text-destructive text-muted-foreground transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
