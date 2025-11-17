'use client';

import React, { createContext, useContext, useState } from 'react';

export type PageType = 'marketplace' | 'listing-detail' | 'delivery-jobs' | 'delivery-offers' | 'dashboard' | 'users' | 'all-listings';

interface ListingDetail {
  id: number;
  adId: number;
  sellerName: string;
  askingPrice: string;
  location: string;
  sellingMode: string;
  adTitle: string;
  creationDate: string;
  status: 'Pending' | 'Active' | 'Sold';
}

interface NavigationContextType {
  currentPage: PageType;
  selectedListing: ListingDetail | null;
  navigateTo: (page: PageType, listing?: ListingDetail) => void;
  goBack: () => void;
}

const NavigationContext = createContext<NavigationContextType | undefined>(undefined);

export function NavigationProvider({ children }: { children: React.ReactNode }) {
  const [currentPage, setCurrentPage] = useState<PageType>('marketplace');
  const [selectedListing, setSelectedListing] = useState<ListingDetail | null>(null);
  const [previousPage, setPreviousPage] = useState<PageType>('marketplace');

  const navigateTo = (page: PageType, listing?: ListingDetail) => {
    setPreviousPage(currentPage);
    setCurrentPage(page);
    if (listing) {
      setSelectedListing(listing);
    }
  };

  const goBack = () => {
    setCurrentPage(previousPage);
    setSelectedListing(null);
  };

  return (
    <NavigationContext.Provider value={{ currentPage, selectedListing, navigateTo, goBack }}>
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation() {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error('useNavigation must be used within NavigationProvider');
  }
  return context;
}
