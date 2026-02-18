
// Core data models for the InnoVista Metal Fabriconix application

export interface Material {
  id: string;
  name: string;
  unit: string;
  costPerUnit: number;
  category: string;
}

export enum QuoteStatus {
  DRAFT = 'DRAFT',
  SENT = 'SENT',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED'
}

export interface Client {
  id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
}

export interface BankDetail {
  id: string;
  bankName: string;
  branchName: string;
  accountName: string;
  accountNumber: string;
}

export interface Attachment {
  id: string;
  name: string;
  type: string;
  data: string; // Base64
  category: 'Drawing' | 'Specification' | 'Site Photo' | 'Other';
}

export interface PaymentMilestone {
  id: string;
  label: string;
  percentage: number;
  amount: number;
}

export interface QuotationItem {
  id: string;
  itemNo: number;
  description: string;
  unitType: string;
  quantity: number;
  rate: number;
  subtotal: number;
  discountRate: number;
  discountAmount: number;
  vatRate: number;
  vatAmount: number;
  grandTotal: number;
  remarks: string;
  profitMargin: number;
  materialCost: number;
  laborCost: number;
  overhead: number;
}

export interface ProjectTask {
  id: string;
  description: string;
  startDate: string;
  endDate: string;
  progress: number;
  assignee: string;
  status: 'Not Started' | 'In Progress' | 'Completed';
  duration: string;
}

export interface Quotation {
  id: string;
  quotationNumber: string;
  projectName: string;
  siteLocation: string;
  status: QuoteStatus;
  items: QuotationItem[];
  finalGrandTotal: number;
  date: string;
  clientId: string;
  submissionDate: string;
  validityDays: number;
  estimatedDurationDays: number;
  contractDiscountRate: number;
  paymentMilestones: PaymentMilestone[];
  attachments: Attachment[];
}
