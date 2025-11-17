'use client';

import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { useNavigation } from '@/contexts/navigation-context';
import { MarketplaceItem } from '@/data/marketplace-data';
import { formatDate } from '@/lib/utils';
import { MoreSquare } from '../svgs/svg';

interface TableRow {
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

const allTableData: TableRow[] = [
  {
    id: 1,
    adId: 3,
    sellerName: 'sdvfa vfv ydfigwe',
    askingPrice: '1000',
    location: 'Egbeda',
    sellingMode: 'P. Protection, D. Contact',
    adTitle: 'Used Iphone 12',
    creationDate: '12th Oct. 2025',
    status: 'Pending',
  },
  {
    id: 2,
    adId: 556,
    sellerName: 'asdv sf',
    askingPrice: '1000',
    location: 'Egbeda',
    sellingMode: 'P. Protection, D. Contact',
    adTitle: 'New Fan Bosch',
    creationDate: '12th Oct. 2025',
    status: 'Pending',
  },
  {
    id: 3,
    adId: 88,
    sellerName: 'Jude ehstnzhd',
    askingPrice: '1000',
    location: 'Egbeda',
    sellingMode: 'Payment Protection',
    adTitle: 'Fairly Used phone',
    creationDate: '12th Oct. 2025',
    status: 'Pending',
  },
  {
    id: 4,
    adId: 89,
    sellerName: 'v svs cv',
    askingPrice: '1000',
    location: 'Egbeda',
    sellingMode: 'P. Protection, D. Contact',
    adTitle: 'Car Tyres',
    creationDate: '12th Oct. 2025',
    status: 'Active',
  },
  {
    id: 5,
    adId: 8,
    sellerName: 'v svs cv',
    askingPrice: '1000',
    location: 'Egbeda',
    sellingMode: 'Direct Contact',
    adTitle: 'Children\'s Cloth',
    creationDate: '12th Oct. 2025',
    status: 'Sold',
  },
  {
    id: 6,
    adId: 9,
    sellerName: 'reahbrg',
    askingPrice: '1000',
    location: 'Egbeda',
    sellingMode: 'P. Protection, D. Contact',
    adTitle: 'Used Curtains',
    creationDate: '12th Oct. 2025',
    status: 'Pending',
  },
  {
    id: 7,
    adId: 97,
    sellerName: 'estdgn h',
    askingPrice: '1000',
    location: 'Egbeda',
    sellingMode: 'Payment Protection',
    adTitle: 'Used Fridge',
    creationDate: '12th Oct. 2025',
    status: 'Pending',
  },
  {
    id: 8,
    adId: 4,
    sellerName: 'stghgfj',
    askingPrice: '1000',
    location: 'Egbeda',
    sellingMode: 'Payment Protection',
    adTitle: 'New Freezer',
    creationDate: '12th Oct. 2025',
    status: 'Active',
  },
  {
    id: 9,
    adId: 76,
    sellerName: 'srtgfx',
    askingPrice: '1000',
    location: 'Egbeda',
    sellingMode: 'Payment Protection',
    adTitle: 'New Iphone XR',
    creationDate: '12th Oct. 2025',
    status: 'Pending',
  },
  {
    id: 10,
    adId: 78,
    sellerName: 'sdtbrgf',
    askingPrice: '1000',
    location: 'Egbeda',
    sellingMode: 'Direct Contact',
    adTitle: 'New Watch',
    creationDate: '12th Oct. 2025',
    status: 'Active',
  },
  // Additional dummy data for production testing
  ...Array.from({ length: 90 }, (_, i) => ({
    id: 11 + i,
    adId: 100 + i,
    sellerName: `Seller ${i + 11}`,
    askingPrice: `${(Math.random() * 500000).toFixed(0)}`,
    location: ['Egbeda', 'Lagos', 'Ikeja', 'Lekki', 'Victoria Island', 'Surulere'][Math.floor(Math.random() * 6)],
    sellingMode: ['P. Protection, D. Contact', 'Payment Protection', 'Direct Contact', 'P. Protection'][Math.floor(Math.random() * 4)],
    adTitle: ['Iphone 15 Pro', 'Samsung Galaxy', 'Dell Laptop', 'Sony Headphones', 'Apple Watch', 'Furniture Set', 'Gaming Console', 'Camera Equipment', 'Smart TV', 'Air Conditioner'][Math.floor(Math.random() * 10)],
    creationDate: `${Math.floor(Math.random() * 28) + 1}th Oct. 2025`,
    status: ['Pending', 'Active', 'Sold'][Math.floor(Math.random() * 3)] as 'Pending' | 'Active' | 'Sold',
  }))
];

interface MarketplaceTableProps {
  itemsPerPage: number;
  currentPage: number;
  data?: MarketplaceItem[];
}

export default function MarketplaceTable({ itemsPerPage, currentPage, data = allTableData }: MarketplaceTableProps) {
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);
  const [selectedRows, setSelectedRows] = useState<Set<number>>(new Set());
  const { navigateTo } = useNavigation();

  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return data.slice(startIndex, endIndex);
  }, [currentPage, itemsPerPage, data]);

  const toggleRowSelection = (id: number) => {
    const newSelected = new Set(selectedRows);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedRows(newSelected);
  };

  const toggleAllRows = () => {
    if (selectedRows.size === paginatedData.length) {
      setSelectedRows(new Set());
    } else {
      setSelectedRows(new Set(paginatedData.map(row => row.id)));
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pending':
        return 'bg-yellow-500';
      case 'Active':
        return 'bg-green-500';
      case 'Sold':
        return 'bg-red-500';
      default:
        return 'bg-slate-500';
    }
  };

  const formatPrice = (price: string) => {
    return `₦${price.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;
  };

  return (
    <div className="w-full overflow-x-auto mt-6 bg-white">
      <table className="w-full bg-white border-collapse-separate border-spacing-y-4">
        <thead>
          <tr>
            <th className="px-6 py-4 text-left">
              <input
                type="checkbox"
                checked={selectedRows.size === paginatedData.length && paginatedData.length > 0}
                onChange={toggleAllRows}
                className="rounded border-slate-300 cursor-pointer transition-all duration-200 hover:ring-2 hover:ring-blue-500"
              />
            </th>
            <th className="px-2 py-4 text-left text-[9.90px] text-[#757F8C]">
              Ad ID
            </th>
            <th className="px-2 py-4 text-left text-[9.90px] text-[#757F8C]">
              Seller Name
            </th>
            <th className="px-2 py-4 text-left text-[9.90px] text-[#757F8C]">
              Asking Price
            </th>
            <th className="px-2 py-4 text-left text-[9.90px] text-[#757F8C]">
              Item Location
            </th>
            <th className="px-2 py-4 text-left text-[9.90px] text-[#757F8C]">
              Selling Mode
            </th>
            <th className="px-2 py-4 text-left text-[9.90px] text-[#757F8C]">
              Ad Title
            </th>
            <th className="px-2 py-4 text-left text-[9.90px] text-[#757F8C]">
              Creation Date
            </th>
            <th className="px-2 py-4 text-left text-[9.90px] text-[#757F8C]">
              Status
            </th>
            <th className="px-2 py-4 text-left text-[9.90px] text-[#757F8C]">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {paginatedData.map((row) => (
            <tr 
              key={row.id} 
              onMouseEnter={() => setHoveredRow(row.id)}
              onMouseLeave={() => setHoveredRow(null)}
              onClick={() => navigateTo('listing-detail', row)}
              className={`bg-[#F9F9FA] rounded-sm cursor-pointer ${
                hoveredRow === row.id ? 'bg-blue-50 shadow-sm' : 'hover:bg-[#F9F9FA]'
              } ${selectedRows.has(row.id) ? 'bg-blue-100' : ''}`}
            >
              <td className="px-6 py-4" onClick={(e) => e.stopPropagation()}>
                <input 
                  type="checkbox" 
                  checked={selectedRows.has(row.id)}
                  onChange={() => toggleRowSelection(row.id)}
                  className="rounded border-slate-300 cursor-pointer transition-all duration-200 hover:ring-2 hover:ring-blue-500"
                />
              </td>
              <td className="px-6 py-4 text-[9.90px] text-slate-900 font-medium">{row.adId}</td>
              <td className="px-6 py-4 text-[9.90px] text-slate-900">{row.sellerName}</td>
              <td className="px-6 py-4 text-[9.90px] text-slate-900">{formatPrice(row.askingPrice)}</td>
              <td className="px-6 py-4 text-[9.90px] text-slate-600">{row.location}</td>
              <td className="px-6 py-4 text-[9.90px] text-slate-600">{row.sellingMode}</td>
              <td className="px-6 py-4 text-[9.90px] text-slate-900">{row.adTitle}</td>
              <td className="px-6 py-4 text-[9.90px] text-slate-600">{formatDate(row.creationDate)}</td>
              <td className="px-6 py-4">
                <span className="flex items-center gap-2 text-[9.90px]">
                  <span className={`h-2 w-2 rounded-full ${getStatusColor(row.status)}`}></span>
                  {row.status}
                </span>
              </td>
              <td className="px-6 py-4" onClick={(e) => e.stopPropagation()}>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="gap-2 hover:bg-slate-100 transition-all duration-200 active:scale-95"
                >
                  <MoreSquare />
                  <span className="text-[9.90px]">MORE</span>
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
