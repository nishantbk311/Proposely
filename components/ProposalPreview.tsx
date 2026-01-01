import React from 'react';
import { ProposalData } from '../types';

interface Props {
  data: ProposalData;
}

export const ProposalPreview: React.FC<Props> = ({ data }) => {
  const subtotal = data.lineItems.reduce((acc, item) => acc + (item.quantity * item.rate), 0);
  const taxAmount = subtotal * (data.taxRate / 100);
  const total = subtotal + taxAmount;

  return (
    <div className="proposal-page bg-white min-h-[1123px] w-full max-w-[800px] mx-auto shadow-2xl p-6 md:p-12 lg:p-16 flex flex-col print:shadow-none print:p-0 print:block">
      {/* PAGE 1: Header, Info, and Sections */}
      <div className="flex flex-col print:block">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start mb-12 lg:mb-16 gap-8 md:gap-4">
          <div className="flex items-start">
            <div className="w-1.5 lg:w-2 h-16 lg:h-20 mr-4 lg:mr-6 rounded-full" style={{ backgroundColor: data.accentColor }}></div>
            <div>
              <h1 className="text-4xl lg:text-6xl font-serif font-bold text-gray-900 leading-[0.9]">
                Project<br className="hidden lg:block" /> Proposal
              </h1>
              <p className="mt-3 lg:mt-4 text-gray-500 font-medium tracking-wide text-base lg:text-lg">{data.title}</p>
            </div>
          </div>
          <div className="text-left md:text-right w-full md:w-auto">
            <div className="text-2xl lg:text-3xl font-bold mb-1" style={{ color: data.accentColor }}>{data.sender.company}</div>
            <div className="text-xs lg:text-sm text-gray-400 font-medium tracking-wider">REF: {data.proposalNumber}</div>
          </div>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 mb-16 lg:mb-20">
          <div className="space-y-4 lg:space-y-6">
            <h3 className="text-[10px] lg:text-[11px] font-black uppercase tracking-[0.2em] text-gray-300">Proposed For</h3>
            <div className="space-y-1">
              <p className="font-bold text-gray-900 text-lg">{data.client.name}</p>
              <p className="text-gray-600 font-medium text-sm lg:text-base">{data.client.company}</p>
              <p className="text-xs lg:text-sm text-gray-400 whitespace-pre-line leading-relaxed">{data.client.address}</p>
              <p className="text-xs lg:text-sm text-indigo-600 font-bold mt-2">{data.client.email}</p>
            </div>
          </div>
          <div className="space-y-4 lg:space-y-6">
            <h3 className="text-[10px] lg:text-[11px] font-black uppercase tracking-[0.2em] text-gray-300">Prepared By</h3>
            <div className="space-y-1">
              <p className="font-bold text-gray-900 text-lg">{data.sender.name}</p>
              <p className="text-gray-600 font-medium text-sm lg:text-base">{data.sender.company}</p>
              <p className="text-xs lg:text-sm text-gray-400 whitespace-pre-line leading-relaxed">{data.sender.email}</p>
              <div className="flex flex-wrap gap-x-4 gap-y-1 pt-2">
                <p className="text-xs text-gray-500 font-medium">Date: {new Date(data.date).toLocaleDateString()}</p>
                <div className="flex gap-1.5 items-center">
                  <p className="text-[9px] font-black text-rose-500 uppercase tracking-widest">Expires:</p>
                  <p className="text-xs font-bold text-rose-600">{new Date(data.validUntil).toLocaleDateString()}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Content Sections */}
        <div className="space-y-12 lg:space-y-16 mb-16 lg:mb-20">
          {data.sections.map((section) => (
            <div key={section.id}>
              <h2 className="text-lg lg:text-xl font-bold text-gray-900 mb-4 lg:mb-6 flex items-center gap-3 lg:gap-4">
                <span className="w-6 lg:w-8 h-1 rounded-full" style={{ backgroundColor: data.accentColor }}></span>
                {section.title}
              </h2>
              <div className="text-gray-600 leading-relaxed text-sm lg:text-base whitespace-pre-line px-1 lg:px-2">
                {section.content}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="print-page-break hidden print:block"></div>

      {/* PAGE 2: Pricing Table */}
      <div className="mb-16 lg:mb-20 overflow-x-auto print:block">
        <h2 className="text-lg lg:text-xl font-bold text-gray-900 mb-6 lg:mb-8 px-1 lg:px-2 uppercase tracking-widest">Investment Details</h2>
        <table className="w-full text-left min-w-[500px]">
          <thead>
            <tr className="border-b-2 border-gray-900">
              <th className="py-3 lg:py-4 px-1 lg:px-2 text-[10px] lg:text-sm font-black uppercase tracking-widest text-gray-900">Service Description</th>
              <th className="py-3 lg:py-4 text-[10px] lg:text-sm font-black uppercase tracking-widest text-gray-900 text-center w-16 lg:w-24">Qty</th>
              <th className="py-3 lg:py-4 text-[10px] lg:text-sm font-black uppercase tracking-widest text-gray-900 text-right w-24 lg:w-32">Rate ({data.currency})</th>
              <th className="py-3 lg:py-4 px-1 lg:px-2 text-[10px] lg:text-sm font-black uppercase tracking-widest text-gray-900 text-right w-24 lg:w-32">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {data.lineItems.map((item) => (
              <tr key={item.id}>
                <td className="py-4 lg:py-5 px-1 lg:px-2 text-xs lg:text-base text-gray-700 font-medium">{item.description}</td>
                <td className="py-4 lg:py-5 text-xs lg:text-base text-gray-500 text-center">{item.quantity}</td>
                <td className="py-4 lg:py-5 text-xs lg:text-base text-gray-500 text-right">
                  {item.rate.toLocaleString()}
                </td>
                <td className="py-4 lg:py-5 px-1 lg:px-2 text-xs lg:text-base font-bold text-gray-900 text-right">
                  {(item.quantity * item.rate).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t border-gray-100">
              <td colSpan={2}></td>
              <td className="py-4 text-[10px] lg:text-sm font-bold text-gray-400 text-right uppercase tracking-wider">Subtotal</td>
              <td className="py-4 px-1 lg:px-2 text-sm lg:text-lg font-bold text-gray-900 text-right">
                {subtotal.toLocaleString()}
              </td>
            </tr>
            {data.taxRate > 0 && (
              <tr>
                <td colSpan={2}></td>
                <td className="py-1 text-[10px] lg:text-sm font-bold text-gray-400 text-right uppercase tracking-wider">Tax ({data.taxRate}%)</td>
                <td className="py-1 px-1 lg:px-2 text-sm lg:text-lg font-bold text-gray-900 text-right">
                  {taxAmount.toLocaleString()}
                </td>
              </tr>
            )}
            <tr>
              <td colSpan={2}></td>
              <td className="py-6 lg:py-8 text-sm lg:text-lg font-black text-gray-900 text-right border-t-2 border-gray-900 uppercase tracking-widest">Total</td>
              <td className="py-6 lg:py-8 px-1 lg:px-2 text-xl lg:text-3xl font-black text-gray-900 text-right border-t-2 border-gray-900">
                <span className="mr-1 lg:mr-2">{data.currency}</span>
                {total.toLocaleString()}
              </td>
            </tr>
          </tfoot>
        </table>
        <div className="mt-8 px-4 py-6 bg-slate-50 border border-slate-100 rounded-xl print:bg-white print:border-gray-200">
          <h4 className="text-[10px] lg:text-[11px] font-black uppercase text-gray-300 tracking-[0.2em] mb-3">Investment Notes</h4>
          <p className="text-xs lg:text-sm text-gray-500 italic leading-relaxed whitespace-pre-line">
            {data.notes || "Pricing is subject to change if the project scope is modified."}
          </p>
        </div>
      </div>

      <div className="print-page-break hidden print:block"></div>

      {/* PAGE 3: Payment, Signature, Presence */}
      <div className="flex flex-col print:block">
        {/* Bank Transfer Details Section */}
        {data.bankAccounts.length > 0 && (
          <div className="mb-16 lg:mb-20 bg-gray-50 p-6 lg:p-10 rounded-2xl lg:rounded-3xl border border-gray-100 print:bg-white print:border-gray-200">
            <h2 className="text-[10px] lg:text-xs font-black uppercase tracking-[0.2em] text-gray-300 mb-8 lg:mb-10 pb-4 border-b border-gray-200">
              Payment Details
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16 print:grid-cols-2">
              {data.bankAccounts.map((acc) => (
                <div key={acc.id} className="space-y-4 lg:space-y-6">
                  <div className="space-y-1 lg:space-y-2">
                    <p className="text-[9px] lg:text-[10px] font-black text-indigo-400 uppercase tracking-[0.2em]">{acc.region}</p>
                    <p className="text-xl lg:text-2xl font-black leading-tight text-gray-900">{acc.bankName}</p>
                  </div>
                  
                  <div className="space-y-2">
                    {acc.fields.map((field, idx) => (
                      <div key={idx} className="flex justify-between items-baseline text-[10px] lg:text-xs border-b border-gray-200 pb-1.5 lg:pb-2">
                        <span className="text-gray-400 font-bold uppercase tracking-widest mr-4">{field.label}:</span>
                        <span className="text-gray-900 font-black uppercase text-right">{field.value}</span>
                      </div>
                    ))}
                    {acc.address && (
                      <div className="pt-2">
                        <span className="text-[9px] lg:text-[10px] text-gray-400 font-bold uppercase tracking-widest block mb-1">Branch:</span>
                        <span className="text-[10px] lg:text-xs text-gray-800 font-medium uppercase leading-relaxed block">{acc.address}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Signature Section */}
        <div className="pt-10 border-t border-gray-100 print:border-gray-900">
          <div className="mb-12 lg:mb-14 px-1 lg:px-2">
            <h4 className="text-[10px] lg:text-[11px] font-black uppercase text-gray-300 tracking-[0.2em] mb-3 lg:mb-4">Notes & Acceptance</h4>
            <p className="text-xs lg:text-sm text-gray-500 italic leading-relaxed whitespace-pre-line">
              {data.notes || "This proposal is valid for 30 days from the issue date."}
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 sm:gap-16 lg:gap-20 mb-14 print:grid-cols-2">
            <div className="space-y-4">
              <div className="border-t-2 border-gray-900 w-full pt-4">
                <p className="text-sm lg:text-base font-black text-gray-900 uppercase tracking-wider">{data.sender.company}</p>
                <p className="text-[9px] lg:text-[10px] font-black text-gray-300 uppercase tracking-[0.2em]">Authorized Signature</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="border-t-2 border-gray-900 w-full pt-4">
                <p className="text-sm lg:text-base font-black text-gray-900 uppercase tracking-wider">Accepted By</p>
                <p className="text-[9px] lg:text-[10px] font-black text-gray-300 uppercase tracking-[0.2em]">Client Signature</p>
              </div>
            </div>
          </div>

          {/* Global Presence Section */}
          {data.offices && data.offices.length > 0 && (
            <div className="mb-10 border-t border-slate-100 pt-10 print:border-gray-200">
              <h2 className="text-[10px] lg:text-[11px] font-black uppercase tracking-[0.15em] text-slate-500 mb-8 pb-1.5 border-b border-slate-100 w-fit print:text-gray-400 print:border-gray-200">
                OUR GLOBAL PRESENCE
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-y-10 gap-x-10 print:grid-cols-3">
                {data.offices.map((office) => (
                  <div key={office.id} className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-black text-slate-900 uppercase">{office.countryCode}</span>
                      <span className="text-xs font-bold text-slate-900">{office.countryName}</span>
                    </div>
                    <p className="text-[10px] leading-relaxed text-slate-400 font-medium">
                      {office.address}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Closing Quote */}
          {data.closingQuote && (
            <div className="mb-10 py-12 border-t border-slate-100 text-center print:border-gray-200">
              <p className="text-lg md:text-xl lg:text-2xl font-serif italic text-slate-600 leading-tight px-8 print:text-gray-600">
                "{data.closingQuote}"
              </p>
            </div>
          )}

          {/* Final Footer Bar */}
          <div className="mt-auto pt-8 border-t border-slate-100 -mx-6 md:-mx-12 lg:-mx-16 px-6 md:px-12 lg:px-16 pb-6 bg-white print:border-gray-200 print:m-0 print:p-0">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 print:flex-row">
              <div className="flex items-center gap-3">
                <span className="text-xl font-bold text-slate-600">{data.sender.company}</span>
                {data.certification && (
                  <>
                    <div className="h-3 w-px bg-slate-200"></div>
                    <span className="bg-sky-50 text-sky-600 text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wider border border-sky-100 print:bg-white print:border-gray-200">
                      {data.certification}
                    </span>
                  </>
                )}
              </div>
              
              <div className="flex flex-wrap justify-center md:justify-end gap-x-5 gap-y-1 text-[10px] font-medium text-slate-500 print:flex-row">
                <span className="hover:text-indigo-600 transition-colors">{data.sender.company.toLowerCase()}.co.in</span>
                <div className="hidden md:block w-px h-2.5 bg-slate-200 self-center"></div>
                <span className="hover:text-indigo-600 transition-colors">{data.sender.email}</span>
              </div>
            </div>
            
            <div className="flex flex-col md:flex-row justify-between items-center mt-6 gap-3 print:flex-row">
              {data.gstNumber && (
                <div className="text-[9px] font-bold text-slate-300 uppercase tracking-widest">
                  GST: {data.gstNumber}
                </div>
              )}
              <div className="flex items-center gap-1.5 text-slate-900 font-bold text-xs">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-sky-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                {data.sender.phone}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};