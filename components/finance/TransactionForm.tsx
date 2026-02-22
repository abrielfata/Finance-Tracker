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
import { toast } from 'sonner';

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

interface FormErrors {
  amount?: string;
  description?: string;
}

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
  const [category, setCategory] = useState<TransactionCategory>(EXPENSE_CATEGORIES[0]);
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [errors, setErrors] = useState<FormErrors>({});

  const categories = type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  const handleTypeChange = (newType: TransactionType) => {
    setType(newType);
    setCategory(newType === 'income' ? INCOME_CATEGORIES[0] : EXPENSE_CATEGORIES[0]);
    setErrors({});
  };

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!amount) {
      newErrors.amount = 'Amount wajib diisi';
    } else if (isNaN(parseFloat(amount)) || parseFloat(amount) <= 0) {
      newErrors.amount = 'Amount harus lebih dari 0';
    }
    if (!description.trim()) {
      newErrors.description = 'Deskripsi wajib diisi';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      onAddTransaction(type, category, parseFloat(amount), description, new Date(date));
      toast.success('Transaksi berhasil ditambahkan', {
        description: `${type === 'income' ? 'Pemasukan' : 'Pengeluaran'} Rp ${parseFloat(amount).toLocaleString('id-ID')} dicatat`,
      });
      setAmount('');
      setDescription('');
      setDate(new Date().toISOString().split('T')[0]);
      setCategory(type === 'income' ? INCOME_CATEGORIES[0] : EXPENSE_CATEGORIES[0]);
      setErrors({});
    } catch (error) {
      toast.error('Gagal menambahkan transaksi', {
        description: error instanceof Error ? error.message : 'Terjadi kesalahan',
      });
    }
  };

  return (
    <Card className="p-6 bg-card border border-border shadow-md hover:shadow-lg transition-shadow">
      <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
        <span className="text-primary">+</span> Add Transaction
      </h2>
      <form onSubmit={handleSubmit} className="space-y-5">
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

        <div>
          <Label htmlFor="category" className="text-foreground text-sm font-semibold mb-2 block">
            Category
          </Label>
          <Select
            value={category}
            onValueChange={(value) => setCategory(value as TransactionCategory)}
          >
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

        <div>
          <Label htmlFor="amount" className="text-foreground text-sm font-semibold mb-2 block">
            Amount (IDR)
          </Label>
          <Input
            id="amount"
            type="number"
            placeholder="0"
            value={amount}
            onChange={(e) => {
              setAmount(e.target.value);
              if (errors.amount) setErrors((prev) => ({ ...prev, amount: undefined }));
            }}
            step="1000"
            min="0"
            className={`bg-input border-border text-foreground focus:ring-primary ${
              errors.amount ? 'border-red-500' : ''
            }`}
          />
          {errors.amount && (
            <p className="text-red-500 text-xs mt-1">{errors.amount}</p>
          )}
          <p className="text-xs text-muted-foreground mt-1">Masukkan nominal dalam Rupiah</p>
        </div>

        <div>
          <Label htmlFor="description" className="text-foreground text-sm font-semibold mb-2 block">
            Description
          </Label>
          <Input
            id="description"
            type="text"
            placeholder="e.g., Grocery shopping"
            value={description}
            onChange={(e) => {
              setDescription(e.target.value);
              if (errors.description) setErrors((prev) => ({ ...prev, description: undefined }));
            }}
            className={`bg-input border-border text-foreground focus:ring-primary ${
              errors.description ? 'border-red-500' : ''
            }`}
          />
          {errors.description && (
            <p className="text-red-500 text-xs mt-1">{errors.description}</p>
          )}
        </div>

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