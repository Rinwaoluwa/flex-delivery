'use client';

import React from 'react';

export default function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="relative mb-8">
        {/* Animated box container */}
        <div className="animate-bounce" style={{ animationDuration: '2s' }}>
          <div className="h-24 w-24 rounded-lg bg-gradient-to-br from-blue-100 to-slate-100 flex items-center justify-center border-2 border-dashed border-slate-300 relative">
            {/* Animated floating elements */}
            <div className="absolute top-2 left-2 h-2 w-2 bg-blue-400 rounded-full animate-pulse" />
            <div className="absolute bottom-3 right-3 h-2 w-2 bg-slate-400 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
            
            {/* Main icon */}
            <svg className="h-12 w-12 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
            </svg>
          </div>
        </div>
      </div>

      <h3 className="text-lg font-semibold text-slate-900 mb-2 text-center">
        No listings found
      </h3>
      <p className="text-sm text-slate-600 text-center max-w-sm mb-6">
        Try adjusting your filters or search terms to find what you're looking for.
      </p>
      
      {/* Animated hint text */}
      <div className="text-xs text-slate-500 animate-pulse">
        ✨ Tip: Clear your filters to see all listings
      </div>
    </div>
  );
}
