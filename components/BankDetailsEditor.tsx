
import React from 'react';
import { BankAccount, BankField } from '../types';
import { Trash2, Plus, X } from 'lucide-react';

interface Props {
  accounts: BankAccount[];
  onChange: (accounts: BankAccount[]) => void;
}

export const BankDetailsEditor: React.FC<Props> = ({ accounts, onChange }) => {
  const addAccount = () => {
    const newAccount: BankAccount = {
      id: Math.random().toString(36).substr(2, 9),
      region: 'REGION (CURRENCY)',
      bankName: 'Bank Name',
      address: '',
      fields: [{ label: 'Beneficiary', value: '' }]
    };
    onChange([...accounts, newAccount]);
  };

  const updateAccount = (id: string, field: keyof BankAccount, value: any) => {
    onChange(accounts.map(acc => acc.id === id ? { ...acc, [field]: value } : acc));
  };

  const addField = (accountId: string) => {
    onChange(accounts.map(acc => {
      if (acc.id === accountId) {
        return { ...acc, fields: [...acc.fields, { label: 'New Field', value: '' }] };
      }
      return acc;
    }));
  };

  const updateField = (accountId: string, fieldIdx: number, key: keyof BankField, value: string) => {
    onChange(accounts.map(acc => {
      if (acc.id === accountId) {
        const newFields = [...acc.fields];
        newFields[fieldIdx] = { ...newFields[fieldIdx], [key]: value };
        return { ...acc, fields: newFields };
      }
      return acc;
    }));
  };

  const removeField = (accountId: string, fieldIdx: number) => {
    onChange(accounts.map(acc => {
      if (acc.id === accountId) {
        return { ...acc, fields: acc.fields.filter((_, idx) => idx !== fieldIdx) };
      }
      return acc;
    }));
  };

  const removeAccount = (id: string) => {
    onChange(accounts.filter(acc => acc.id !== id));
  };

  return (
    <div className="space-y-8">
      {accounts.map((acc) => (
        <div key={acc.id} className="p-4 md:p-6 border border-gray-100 rounded-2xl bg-white shadow-sm relative group animate-in zoom-in-95 duration-300">
          <button 
            onClick={() => removeAccount(acc.id)}
            className="absolute top-4 right-4 text-gray-300 hover:text-red-500 transition-colors p-1"
            aria-label="Remove bank account"
          >
            <Trash2 size={18} />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Region / Currency</label>
              <input
                type="text"
                value={acc.region}
                onChange={(e) => updateAccount(acc.id, 'region', e.target.value)}
                className="w-full text-sm font-medium border-gray-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Bank Name</label>
              <input
                type="text"
                value={acc.bankName}
                onChange={(e) => updateAccount(acc.id, 'bankName', e.target.value)}
                className="w-full text-sm font-bold text-indigo-600 border-gray-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>
          </div>

          <div className="space-y-3 mb-6">
            <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Account Details</label>
            <div className="space-y-2">
              {acc.fields.map((field, idx) => (
                <div key={idx} className="flex gap-2 items-center group/field">
                  <input
                    type="text"
                    value={field.label}
                    onChange={(e) => updateField(acc.id, idx, 'label', e.target.value)}
                    className="w-[40%] text-xs border-gray-100 bg-gray-50/50 rounded-lg px-3 py-2 outline-none focus:bg-white focus:ring-1 focus:ring-indigo-200"
                    placeholder="Label"
                  />
                  <input
                    type="text"
                    value={field.value}
                    onChange={(e) => updateField(acc.id, idx, 'value', e.target.value)}
                    className="flex-1 text-xs font-semibold border-gray-100 bg-gray-50/50 rounded-lg px-3 py-2 outline-none focus:bg-white focus:ring-1 focus:ring-indigo-200"
                    placeholder="Value"
                  />
                  <button 
                    onClick={() => removeField(acc.id, idx)} 
                    className="text-gray-300 hover:text-red-400 p-1 opacity-0 group-hover/field:opacity-100 transition-opacity"
                  >
                    <X size={14} />
                  </button>
                </div>
              ))}
            </div>
            <button
              onClick={() => addField(acc.id)}
              className="text-xs text-indigo-500 font-bold flex items-center gap-1 hover:text-indigo-600 p-1 mt-2"
            >
              <Plus size={14} /> Add Detail Field
            </button>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Bank Address</label>
            <textarea
              value={acc.address}
              onChange={(e) => updateAccount(acc.id, 'address', e.target.value)}
              className="w-full text-xs border-gray-200 rounded-xl px-4 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Full bank branch address"
              rows={2}
            />
          </div>
        </div>
      ))}
      <button
        onClick={addAccount}
        className="w-full py-5 border-2 border-dashed border-gray-200 rounded-2xl text-gray-400 hover:border-indigo-300 hover:text-indigo-500 flex items-center justify-center gap-2 font-bold transition-all active:scale-[0.98]"
      >
        <Plus size={20} /> Add Bank Account
      </button>
    </div>
  );
};
