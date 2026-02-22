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
    this.id = id || Date.now().toString();
    this.type = type;
    this.category = category;
    this.amount = amount;
    this.description = description;
    this.date = date;
  }

  toJSON() {
    return {
      id: this.id,
      type: this.type,
      category: this.category,
      amount: this.amount,
      description: this.description,
      date: this.date.toISOString(),
    };
  }

  static fromJSON(data: any): Transaction {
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
