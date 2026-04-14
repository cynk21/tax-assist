export interface Invoice {
  id?: string;
  vendor_name: string;
  date: string; // YYYY-MM-DD
  total_amount: number;
  tax_rate: number; // 7 or 19
  currency: string;
  skr_account: string; // e.g. "4900"
  status: 'pending' | 'verified';
  image_url?: string;
  created_at?: string;
}

export type Screen = 'Dashboard' | 'Camera' | 'EditForm';
