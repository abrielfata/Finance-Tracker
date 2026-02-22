export type TransactionType = 'income' | 'expense';
export type TransactionCategory =
  | 'salary'
  | 'freelance'
  | 'investment'
  | 'food'
  | 'transport'
  | 'utilities'
  | 'entertainment'
  | 'shopping'
  | 'health'
  | 'other';

export interface TransactionJSON {
  id: string;
  type: TransactionType;
  category: TransactionCategory;
  amount: number;
  description: string;
  date: string;
}

export class Transaction {
  id: string;
  type: TransactionType;
  category: TransactionCategory;
  amount: number;
  description: string;
  date: Date;

  constructor(
    type: TransactionType,
    category: TransactionCategory,
    amount: number,
    description: string,
    date: Date,
    id?: string
  ) {
    this.id = id ?? this.generateId();
    this.type = type;
    this.category = category;
    this.amount = amount;
    this.description = description;
    this.date = date;
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substring(2, 9);
  }

  toJSON(): TransactionJSON {
    return {
      id: this.id,
      type: this.type,
      category: this.category,
      amount: this.amount,
      description: this.description,
      date: this.date.toISOString(),
    };
  }

  static fromJSON(data: TransactionJSON): Transaction {
    return new Transaction(
      data.type,
      data.category,
      data.amount,
      data.description,
      new Date(data.date),
      data.id
    );
  }
}