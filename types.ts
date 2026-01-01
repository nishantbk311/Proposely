
export interface LineItem {
  id: string;
  description: string;
  quantity: number;
  rate: number;
}

export interface ProposalSection {
  id: string;
  title: string;
  content: string;
}

export interface PartyInfo {
  name: string;
  company: string;
  email: string;
  phone: string;
  address: string;
}

export interface BankField {
  label: string;
  value: string;
}

export interface BankAccount {
  id: string;
  region: string;
  bankName: string;
  fields: BankField[];
  address: string;
}

// Office interface for the global presence section in the preview
export interface Office {
  id: string;
  countryCode: string;
  countryName: string;
  address: string;
}

export interface ProposalData {
  title: string;
  proposalNumber: string;
  date: string;
  validUntil: string;
  sender: PartyInfo;
  client: PartyInfo;
  sections: ProposalSection[];
  lineItems: LineItem[];
  bankAccounts: BankAccount[];
  currency: string;
  taxRate: number;
  notes: string;
  accentColor: string;
  // Added missing fields to support advanced preview sections (Global Presence, Quotes, Branding)
  offices?: Office[];
  closingQuote?: string;
  certification?: string;
  gstNumber?: string;
}
