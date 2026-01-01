
import { ProposalData } from './types';

export const INITIAL_PROPOSAL: ProposalData = {
  title: "Brand Identity Design & Web Development",
  proposalNumber: "PRP-2024-001",
  date: new Date().toISOString().split('T')[0],
  validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  sender: {
    name: "Abhisekh Prasai",
    company: "Whoez Group",
    email: "alex@studionova.com",
    phone: "+1 (555) 012-3456",
    address: "123 Creative Way, San Francisco, CA"
  },
  client: {
    name: "Sarah Chen",
    company: "Horizon Tech",
    email: "sarah@horizon.io",
    phone: "+1 (555) 987-6543",
    address: "456 Innovation Blvd, Seattle, WA"
  },
  sections: [
    {
      id: '1',
      title: "Project Overview",
      content: "This project aims to revitalize the Horizon Tech brand identity to better reflect its market leadership in sustainable energy. We will deliver a comprehensive visual system and a responsive flagship website."
    },
    {
      id: '2',
      title: "Scope of Work",
      content: "The scope includes discovery & strategy, logo design (3 initial concepts, 2 rounds of revision), brand guidelines, and a 10-page React-based website with CMS integration."
    }
  ],
  lineItems: [
    { id: 'li1', description: "Brand Strategy & Research", quantity: 1, rate: 2500 },
    { id: 'li2', description: "Visual Identity Design", quantity: 1, rate: 4000 },
    { id: 'li3', description: "Frontend Development (React)", quantity: 120, rate: 75 }
  ],
  bankAccounts: [
    {
      id: 'b1',
      region: 'USA / INTERNATIONAL (USD)',
      bankName: 'JPMorgan Chase & Co.',
      address: '383 Madison Ave, NY 10179',
      fields: [
        { label: 'Beneficiary', value: 'WHOEZ GROUP' },
        { label: 'Account No.', value: '20000045876362' },
        { label: 'ACH Routing', value: '028000024' },
        { label: 'SWIFT/BIC', value: 'CHASUS33XXX' }
      ]
    }
  ],
  currency: "NPR",
  taxRate: 8.5,
  notes: "A 50% deposit is required to commence work. The remaining 50% is due upon project completion.",
  accentColor: "#4f46e5",
  // Added initial values for new properties
  offices: [
    { id: 'o1', countryCode: 'USA', countryName: 'United States', address: '123 Creative Way, San Francisco, CA' },
    { id: 'o2', countryCode: 'IND', countryName: 'India', address: '456 Tech Park, Bangalore, KA' }
  ],
  closingQuote: "Design is not just what it looks like and feels like. Design is how it works.",
  certification: "ISO 9001:2015 CERTIFIED",
  gstNumber: "22AAAAA0000A1Z5"
};

export const COLOR_PRESETS = [
  { name: 'Indigo', value: '#4f46e5' },
  { name: 'Rose', value: '#e11d48' },
  { name: 'Emerald', value: '#10b981' },
  { name: 'Slate', value: '#334155' },
  { name: 'Amber', value: '#d97706' },
];
