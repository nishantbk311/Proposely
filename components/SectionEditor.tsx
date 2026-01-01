
import React from 'react';
import { ProposalSection } from '../types';
import { Trash2, Plus } from 'lucide-react';

interface Props {
  sections: ProposalSection[];
  onChange: (sections: ProposalSection[]) => void;
}

export const SectionEditor: React.FC<Props> = ({ sections, onChange }) => {
  const addSection = () => {
    const newSection: ProposalSection = {
      id: Math.random().toString(36).substr(2, 9),
      title: 'New Section',
      content: ''
    };
    onChange([...sections, newSection]);
  };

  const updateSection = (id: string, field: keyof ProposalSection, value: string) => {
    onChange(sections.map(s => s.id === id ? { ...s, [field]: value } : s));
  };

  const removeSection = (id: string) => {
    onChange(sections.filter(s => s.id !== id));
  };

  return (
    <div className="space-y-4">
      {sections.map((section, idx) => (
        <div key={section.id} className="p-4 border border-gray-200 rounded-lg bg-white shadow-sm relative group">
          <button 
            onClick={() => removeSection(section.id)}
            className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition-colors"
          >
            <Trash2 size={18} />
          </button>
          <div className="mb-3">
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Section Title</label>
            <input
              type="text"
              value={section.title}
              onChange={(e) => updateSection(section.id, 'title', e.target.value)}
              className="w-full text-lg font-medium border-none p-0 focus:ring-0 placeholder-gray-300"
              placeholder="e.g. Project Timeline"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Content</label>
            <textarea
              value={section.content}
              onChange={(e) => updateSection(section.id, 'content', e.target.value)}
              rows={4}
              className="w-full text-sm border-gray-200 rounded-md focus:border-indigo-500 focus:ring-indigo-500 transition-all"
              placeholder="Enter your proposal text here..."
            />
          </div>
        </div>
      ))}
      <button
        onClick={addSection}
        className="w-full py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-indigo-400 hover:text-indigo-500 transition-all flex items-center justify-center gap-2 font-medium"
      >
        <Plus size={20} />
        Add Content Section
      </button>
    </div>
  );
};
