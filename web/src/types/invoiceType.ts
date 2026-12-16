export type InvoiceStatus = "paid" | "pending";

interface Customer {
    id: number;
    name: string;
    email: string;
  }

export interface Invoice {
  id: number;
  amount: number;
  status: InvoiceStatus;
  issuedDate: string;
  dueDate: string;
  customers: Customer;
}