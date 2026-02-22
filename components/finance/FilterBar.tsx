'use client';

import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card } from '@/components/ui/card';
import { SortCriteria } from '@/lib/core/FinanceManager';
import { TransactionType } from '@/lib/models/Transaction';

interface FilterBarProps {
  filterType: 'all' | TransactionType;
  sortCriteria: SortCriteria;
  onFilterChange: (type: 'all' | TransactionType) => void;
  onSortChange: (criteria: SortCriteria) => void;
}

export function FilterBar({
  filterType,
  sortCriteria,
  onFilterChange,
  onSortChange,
}: FilterBarProps) {
  return (
    <Card className="p-5 bg-card border border-border shadow-sm">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Filter Type */}
        <div className="space-y-3">
          <label className="text-sm font-semibold text-foreground block">Filter by Type</label>
          <div className="grid grid-cols-3 gap-2">
            <Button
              variant={filterType === 'all' ? 'default' : 'outline'}
              size="sm"
              onClick={() => onFilterChange('all')}
              className={`font-medium transition-all ${
                filterType === 'all' 
                  ? 'bg-primary hover:bg-primary/90 text-primary-foreground' 
                  : 'border-border text-foreground hover:bg-secondary'
              }`}
            >
              All
            </Button>
            <Button
              variant={filterType === 'income' ? 'default' : 'outline'}
              size="sm"
              onClick={() => onFilterChange('income')}
              className={`font-medium transition-all ${
                filterType === 'income' 
                  ? 'bg-green-600 hover:bg-green-700 text-white' 
                  : 'border-green-500/30 text-green-700 hover:bg-green-50'
              }`}
            >
              Income
            </Button>
            <Button
              variant={filterType === 'expense' ? 'default' : 'outline'}
              size="sm"
              onClick={() => onFilterChange('expense')}
              className={`font-medium transition-all ${
                filterType === 'expense' 
                  ? 'bg-red-600 hover:bg-red-700 text-white' 
                  : 'border-red-500/30 text-red-700 hover:bg-red-50'
              }`}
            >
              Expense
            </Button>
          </div>
        </div>

        {/* Sort Criteria */}
        <div className="space-y-3">
          <label htmlFor="sort" className="text-sm font-semibold text-foreground block">
            Sort By
          </label>
          <Select value={sortCriteria} onValueChange={(value) => onSortChange(value as SortCriteria)}>
            <SelectTrigger id="sort" className="bg-input border-border text-foreground">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest First</SelectItem>
              <SelectItem value="oldest">Oldest First</SelectItem>
              <SelectItem value="highest">Highest Amount</SelectItem>
              <SelectItem value="lowest">Lowest Amount</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </Card>
  );
}
