'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card } from '@/components/ui/card';
import { TransactionType, TransactionCategory } from '@/lib/models/Transaction';

const INCOME_CATEGORIES: TransactionCategory[] = [
  'salary',
  'freelance',
  'investment',
  'other',
];

const EXPENSE_CATEGORIES: TransactionCategory[] = [
  'food',
  'transport',
  'utilities',
  'entertainment',
  'shopping',
  'health',
  'other',
];

interface TransactionFormProps {
  onAddTransaction: (
    type: TransactionType,
    category: TransactionCategory,
    amount: number,
    description: string,
    date: Date
  ) => void;
}

export function TransactionForm({ onAddTransaction }: TransactionFormProps) {
  const [type, setType] = useState<TransactionType>('expense');
  const [category, setCategory] = useState<TransactionCategory>(
    EXPENSE_CATEGORIES[0]
  );
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const categories =
    type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  const handleTypeChange = (newType: TransactionType) => {
    setType(newType);
    setCategory(newType === 'income' ? INCOME_CATEGORIES[0] : EXPENSE_CATEGORIES[0]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!amount || !description) {
      alert('Please fill in all fields');
      return;
    }

    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      alert('Please enter a valid amount');
      return;
    }

    onAddTransaction(type, category, numAmount, description, new Date(date));

    setAmount('');
    setDescription('');
    setDate(new Date().toISOString().split('T')[0]);
    setCategory(type === 'income' ? INCOME_CATEGORIES[0] : EXPENSE_CATEGORIES[0]);
  };

  return (
    <Card className="p-6 bg-card border border-border shadow-md hover:shadow-lg transition-shadow">
      <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
        <span className="text-primary">+</span> Add Transaction
      </h2>
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Type Selection */}
        <div className="grid grid-cols-2 gap-3">
          <Button
            type="button"
            variant={type === 'income' ? 'default' : 'outline'}
            onClick={() => handleTypeChange('income')}
            className={`font-semibold transition-all ${
              type === 'income' 
                ? 'bg-green-600 hover:bg-green-700 text-white' 
                : 'border-green-500/30 text-green-700 hover:bg-green-50'
            }`}
          >
            Income
          </Button>
          <Button
            type="button"
            variant={type === 'expense' ? 'default' : 'outline'}
            onClick={() => handleTypeChange('expense')}
            className={`font-semibold transition-all ${
              type === 'expense' 
                ? 'bg-red-600 hover:bg-red-700 text-white' 
                : 'border-red-500/30 text-red-700 hover:bg-red-50'
            }`}
          >
            Expense
          </Button>
        </div>

        {/* Category Selection */}
        <div>
          <Label htmlFor="category" className="text-foreground text-sm font-semibold mb-2 block">
            Category
          </Label>
          <Select value={category} onValueChange={(value) => setCategory(value as TransactionCategory)}>
            <SelectTrigger id="category" className="bg-input border-border text-foreground">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {categories.map((cat) => (
                <SelectItem key={cat} value={cat}>
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Amount Input */}
        <div>
          <Label htmlFor="amount" className="text-foreground text-sm font-semibold mb-2 block">
            Amount (IDR)
          </Label>
          <Input
            id="amount"
            type="number"
            placeholder="0"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            step="1000"
            min="0"
            className="bg-input border-border text-foreground focus:ring-primary"
          />
          <p className="text-xs text-muted-foreground mt-1">Enter amount in Indonesian Rupiah</p>
        </div>

        {/* Description Input */}
        <div>
          <Label htmlFor="description" className="text-foreground text-sm font-semibold mb-2 block">
            Description
          </Label>
          <Input
            id="description"
            type="text"
            placeholder="e.g., Grocery shopping"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="bg-input border-border text-foreground focus:ring-primary"
          />
        </div>

        {/* Date Input */}
        <div>
          <Label htmlFor="date" className="text-foreground text-sm font-semibold mb-2 block">
            Date
          </Label>
          <Input
            id="date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="bg-input border-border text-foreground focus:ring-primary"
          />
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-2 h-auto rounded-lg"
        >
          Add Transaction
        </Button>
      </form>
    </Card>
  );
}
