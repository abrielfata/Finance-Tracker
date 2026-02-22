'use client';

import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AlertCircle, TrendingDown } from 'lucide-react';
import { formatIDR } from '@/lib/utils/currency';

interface AnalyticsCardProps {
  category: string;
  amount: number;
  percentage: number;
  isHighSpending: boolean;
}

const getCategoryDisplay = (category: string): string => {
  return category.charAt(0).toUpperCase() + category.slice(1);
};

export function AnalyticsCard({
  category,
  amount,
  percentage,
  isHighSpending,
}: AnalyticsCardProps) {
  return (
    <Card className="p-6 bg-gradient-to-br from-red-500/5 to-red-600/10 border border-red-500/30 shadow-md">
      <div className="space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <TrendingDown className="w-5 h-5 text-red-600" />
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                Top Spending
              </h3>
            </div>
            <p className="text-3xl font-bold text-foreground">
              {getCategoryDisplay(category)}
            </p>
          </div>
          {isHighSpending && (
            <Badge className="bg-red-100/80 text-red-800 border border-red-300/50 flex items-center gap-1 whitespace-nowrap">
              <AlertCircle className="w-4 h-4" />
              High Alert
            </Badge>
          )}
        </div>

        {/* Amount and Percentage */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-background/60 rounded-lg p-3 border border-red-500/10">
            <p className="text-xs text-muted-foreground font-medium mb-1">Amount</p>
            <p className="text-lg font-bold text-red-600">
              {formatIDR(amount)}
            </p>
          </div>
          <div className="bg-background/60 rounded-lg p-3 border border-red-500/10">
            <p className="text-xs text-muted-foreground font-medium mb-1">Of Total Expenses</p>
            <p className="text-lg font-bold text-foreground">{percentage}%</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="w-full h-3 bg-background rounded-full overflow-hidden border border-red-500/10">
            <div
              className={`h-full transition-all duration-500 ${
                isHighSpending 
                  ? 'bg-gradient-to-r from-red-500 to-red-400' 
                  : 'bg-gradient-to-r from-accent to-accent/70'
              }`}
              style={{ width: `${Math.min(percentage, 100)}%` }}
            />
          </div>
          <div className="flex items-center justify-between">
            <p className="text-xs text-muted-foreground">
              {isHighSpending && (
                <span className="inline-flex items-center gap-1">
                  <AlertCircle className="w-3 h-3 text-red-600" />
                  Watch your {getCategoryDisplay(category).toLowerCase()} spending
                </span>
              )}
              {!isHighSpending && `${percentage}% of total expenses`}
            </p>
            <p className="text-xs font-semibold text-foreground">{percentage}%</p>
          </div>
        </div>
      </div>
    </Card>
  );
}
