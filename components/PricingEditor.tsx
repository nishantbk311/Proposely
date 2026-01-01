
import React from 'react';
import { LineItem } from '../types';
import { Trash2, Plus } from 'lucide-react';

interface Props {
  items: LineItem[];
  onChange: (items: LineItem[]) => void;
  currency: string;
}

export const PricingEditor: React.FC<Props> = ({ items, onChange, currency }) => {
  const addItem = () => {
    const newItem: LineItem = {
      id: Math.random().toString(36).substr(2, 9),
      description: 'New Service',
      quantity: 1,
      rate: 0
    };
    onChange([...items, newItem]);
  };

  const updateItem = (id: string, field: keyof LineItem, value: string | number) => {
    onChange(items.map(item => item.id === id ? { ...item, [field]: value } : item));
  };

  const removeItem = (id: string) => {
    onChange(items.filter(item => item.id !== id));
  };

  return (
    <div className="space-y-4 lg:space-y-3">
      {/* Header - Desktop only */}
      <div className="hidden lg:grid grid-cols-12 gap-4 px-2 mb-2">
        <div className="col-span-6 text-xs font-bold text-gray-400 uppercase tracking-widest">Description</div>
        <div className="col-span-2 text-xs font-bold text-gray-400 uppercase text-center tracking-widest">Qty</div>
        <div className="col-span-3 text-xs font-bold text-gray-400 uppercase text-right tracking-widest">Rate ({currency})</div>
        <div className="col-span-1"></div>
      </div>

      {items.map((item) => (
        <div key={item.id} className="relative bg-gray-50/50 p-4 lg:p-3 rounded-xl border border-gray-100 lg:grid lg:grid-cols-12 lg:gap-4 items-center shadow-sm">
          {/* Mobile Labels and Layout */}
          <div className="lg:col-span-6 mb-4 lg:mb-0">
            <label className="lg:hidden text-[10px] font-bold text-gray-400 uppercase mb-1 block">Description</label>
            <input
              type="text"
              value={item.description}
              onChange={(e) => updateItem(item.id, 'description', e.target.value)}
              className="w-full text-sm border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              placeholder="Service description"
            />
          </div>
          
          <div className="flex gap-4 lg:contents">
            <div className="flex-1 lg:col-span-2">
              <label className="lg:hidden text-[10px] font-bold text-gray-400 uppercase mb-1 block">Qty</label>
              <input
                type="number"
                value={item.quantity}
                onChange={(e) => updateItem(item.id, 'quantity', parseFloat(e.target.value) || 0)}
                className="w-full text-sm border-gray-200 rounded-lg lg:text-center focus:ring-2 focus:ring-indigo-500 outline-none"
                placeholder="Qty"
              />
            </div>
            
            <div className="flex-1 lg:col-span-3">
              <label className="lg:hidden text-[10px] font-bold text-gray-400 uppercase mb-1 block">Rate ({currency})</label>
              <input
                type="number"
                value={item.rate}
                onChange={(e) => updateItem(item.id, 'rate', parseFloat(e.target.value) || 0)}
                className="w-full text-sm border-gray-200 rounded-lg lg:text-right focus:ring-2 focus:ring-indigo-500 outline-none"
                placeholder="Rate"
              />
            </div>

            <div className="lg:col-span-1 text-right self-end lg:self-center">
              <button 
                onClick={() => removeItem(item.id)}
                className="text-gray-300 hover:text-red-500 p-2 lg:p-1 transition-colors"
                aria-label="Remove item"
              >
                <Trash2 size={18} className="lg:w-4 lg:h-4" />
              </button>
            </div>
          </div>
        </div>
      ))}

      <button
        onClick={addItem}
        className="flex items-center gap-2 text-indigo-600 hover:text-indigo-700 font-bold text-sm mt-4 p-2 transition-all active:scale-95"
      >
        <Plus size={18} />
        Add Line Item
      </button>
    </div>
  );
};
