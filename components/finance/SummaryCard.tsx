'use client';

import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { HealthStatus } from '@/lib/core/FinanceManager';
import { TrendingUp, TrendingDown, Wallet } from 'lucide-react';
import { formatIDR } from '@/lib/utils/currency';

interface SummaryCardProps {
  totalIncome: number;
  totalExpense: number;
  balance: number;
  healthStatus: HealthStatus;
  month: number;
  year: number;
}

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const getHealthColor = (status: HealthStatus): string => {
  switch (status) {
    case 'healthy':
      return 'bg-green-100 text-green-800 border-green-300';
    case 'moderate':
      return 'bg-yellow-100 text-yellow-800 border-yellow-300';
    case 'critical':
      return 'bg-red-100 text-red-800 border-red-300';
  }
};

const getHealthText = (status: HealthStatus): string => {
  switch (status) {
    case 'healthy':
      return 'Healthy';
    case 'moderate':
      return 'Moderate';
    case 'critical':
      return 'Critical';
  }
};

export function SummaryCard({
  totalIncome,
  totalExpense,
  balance,
  healthStatus,
  month,
  year,
}: SummaryCardProps) {
  const isNegative = balance < 0;

  return (
    <div className="space-y-4">
      {/* Month/Year Header */}
      <div className="text-center">
        <h1 className="text-2xl font-bold text-foreground">
          {MONTHS[month - 1]} {year}
        </h1>
      </div>

      {/* Balance Card - Most Dominant */}
      <Card className={`p-6 bg-gradient-to-br ${
        isNegative 
          ? 'from-red-500/10 to-red-600/10 border-2 border-red-500/30' 
          : 'from-accent/10 to-accent/20 border-2 border-accent/30'
      } shadow-lg`}>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground font-medium mb-1">Balance</p>
            <p className={`text-4xl font-bold ${isNegative ? 'text-destructive' : 'text-accent'}`}>
              {formatIDR(balance)}
            </p>
          </div>
          <div className={`p-3 rounded-full ${
            isNegative 
              ? 'bg-destructive/20' 
              : 'bg-accent/20'
          }`}>
            <Wallet
              className={`w-8 h-8 ${isNegative ? 'text-destructive' : 'text-accent'}`}
            />
          </div>
        </div>
        <div className="mt-4">
          <Badge className={getHealthColor(healthStatus)}>
            {getHealthText(healthStatus)}
          </Badge>
        </div>
      </Card>

      {/* Income & Expense Cards */}
      <div className="grid grid-cols-2 gap-4">
        {/* Income Card */}
        <Card className="p-5 bg-gradient-to-br from-green-500/5 to-green-600/10 border border-green-500/30 hover:shadow-md transition-shadow">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-full bg-green-500/20">
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium">Income</p>
              <p className="text-lg font-bold text-green-600 mt-1">
                {formatIDR(totalIncome)}
              </p>
            </div>
          </div>
        </Card>

        {/* Expense Card */}
        <Card className="p-5 bg-gradient-to-br from-red-500/5 to-red-600/10 border border-red-500/30 hover:shadow-md transition-shadow">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-full bg-red-500/20">
              <TrendingDown className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium">Expense</p>
              <p className="text-lg font-bold text-red-600 mt-1">
                {formatIDR(totalExpense)}
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
