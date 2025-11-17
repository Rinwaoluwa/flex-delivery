"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useNavigation } from "@/contexts/navigation-context";
import {
  Building,
  Contact,
  Dialer,
  Edit,
  Email,
  HalfStar,
  Home,
  Star,
  Views,
} from "../svgs/svg";
import box1 from "../../public/box-1.png";
import box2 from "../../public/box-2.png";
import box3 from "../../public/box-3.png";
import box4 from "../../public/box-4.png";
import man from "../../public/Man.png";
import Image from "next/image";
import LensZoomImage from "../ui/lense-zoom-image";

export default function ListingDetailPage() {
  const { selectedListing, goBack } = useNavigation();
  const [activeImage, setActiveImage] = useState(box1);
  const [expandedSection, setExpandedSection] = useState<string | null>(
    "package-details"
  );

  if (!selectedListing) {
    return null;
  }

  const mockImages = [box1, box2, box3, box4];

  const sections = [
    {
      id: "pickup-details",
      title: "Pick up & Delivery Details",
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <p className="text-sm text-slate-600">Created at</p>
              <p className="text-lg font-semibold text-slate-900">
                25th Aug 2025
              </p>
            </div>
            <div>
              <p className="text-sm text-slate-600">Ad Expiry date</p>
              <p className="text-lg font-semibold text-slate-900">
                25th Aug 2027
              </p>
            </div>
            <div>
              <p className="text-sm text-slate-600">Pickup Type</p>
              <p className="text-lg font-semibold text-slate-900">
                From Sender's location
              </p>
            </div>
            <div>
              <p className="text-sm text-slate-600">Delivery Type</p>
              <p className="text-lg font-semibold text-slate-900">
                PP, Direct Contact
              </p>
            </div>
          </div>
          <div className="space-y-4">
            <div className="border-l-4 border-blue-500 pl-4">
              <p className="text-sm font-medium text-slate-600 mb-2">
                Pick up Details:
              </p>
              <p className="text-sm font-semibold text-slate-900">
                Name: Adebayo Ojoba
              </p>
              <p className="text-xs text-slate-600 mt-1">
                Address: 24 Akonwonjo Road, Egbeda, Alimoso
              </p>
              <p className="text-xs text-slate-600">
                Phone Number: +2348037456908
              </p>
            </div>
            <Button
              size="sm"
              variant="outline"
              className="gap-2 hover:bg-blue-50 transition-all duration-200 active:scale-95"
            >
              <Edit />
              Edit Details
            </Button>
          </div>
        </div>
      ),
    },
    {
      id: "package-details",
      title: "Package Details",
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <p className="text-sm text-slate-600">Title</p>
              <p className="text-lg font-semibold text-slate-900">
                {selectedListing.adTitle}
              </p>
            </div>
            <div>
              <p className="text-sm text-slate-600">Category</p>
              <p className="text-lg font-semibold text-slate-900">
                Electronics
              </p>
            </div>
            <div>
              <p className="text-sm text-slate-600">Product category</p>
              <p className="text-xs text-slate-600 mt-1">
                Multi Category (Petroleum/ Liquids/Chemicals/ Agricultural
                Produce)
              </p>
            </div>
          </div>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-slate-600">Package Weight</p>
              <p className="text-lg font-semibold text-slate-900">5kg</p>
            </div>
            <div>
              <p className="text-sm text-slate-600">
                Monetary Worth of Package
              </p>
              <p className="text-lg font-semibold text-slate-900">
                {selectedListing.askingPrice}
              </p>
            </div>
            <div>
              <p className="text-sm text-slate-600">Pickup preference</p>
              <p className="text-lg font-semibold text-slate-900">No Vehicle</p>
            </div>
            <div>
              <p className="text-sm text-slate-600">
                Delivery Fee Invoice Recipient
              </p>
              <p className="text-lg font-semibold text-slate-900">Sender</p>
              <Button
                size="sm"
                variant="outline"
                className="mt-2 gap-2 hover:bg-blue-50 transition-all duration-200 active:scale-95"
              >
                <Edit />
              </Button>
            </div>
          </div>
        </div>
      ),
    },
  ];

  return (
    <main className="flex-1 overflow-auto bg-white">
      <div className="space-y-6 p-6">
        {/* Header with back button */}
        <div className="flex items-center justify-between border-b border-b-[#EAECF2] pb-2">
          <div className="flex items-center gap-2">
            <Button
              onClick={goBack}
              variant="ghost"
              size="sm"
              className="hover:bg-blue-50 transition-all duration-200 active:scale-95"
            >
              ← Back
            </Button>
            <div className="flex  items-center gap-2">
              <span className="flex items-center gap-2">
                <p className="text-sm text-[#757F8C]">Sell Ad:</p>
                <p className="text-[#1D1E20]">AD-{selectedListing.adId}</p>
              </span>
              <div className="flex items-center gap-2">
                <span
                  className={`h-1.5 w-1.5 text-sm rounded-full ${
                    selectedListing.status === "Pending"
                      ? "bg-yellow-500"
                      : selectedListing.status === "Active"
                      ? "bg-green-500"
                      : "bg-red-500"
                  }`}
                ></span>
                <span className="text-sm font-medium text-slate-600">
                  {selectedListing.status}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Main content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Product images */}
          <div className="lg:col-span-1 rounded-md animate-in fade-in slide-in-from-left-4 duration-500 bg-white border border-[#EAECF2] p-4">
            <div className="bg-white px-4 py-2 rounded-sm border border-[#DDDDDD]rounded-md flex items-center gap-2">
              <Views />
              <span className="text-xs text-slate-700">25 Views</span>
            </div>
            <div className="h-1 w-full my-2 border-b border-b-[#EAECF2]"></div>
            <div className="bg-[#F9FAFB] mb-2 aspect-square flex items-center justify-center relative overflow-hidden group">
              <LensZoomImage src={activeImage?.src as any} alt="Package" />
            </div>

            {/* Thumbnail gallery */}
            <div className="flex justify-between p-3 bg-slate-50 overflow-x-auto">
              {mockImages.map((image, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(image)}
                  className={`h-12 w-12 p-2 lex-shrink-0 transition-all duration-200 hover:ring-2 hover:ring-blue-400 ${
                    activeImage === image
                      ? "ring-2 ring-blue-500 bg-[#F9FAFB]"
                      : "bg-bg-[#F9FAFB}"
                  }`}
                >
                  <Image src={image} alt="Package" />
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-md bg-[#FBFCFE] border border-[#EAECF2] p-4">
            <p className="text-xs text-[#757F8C] font-semibold">
              Pick up & Delivery Details
            </p>
            <div className="h-1 w-full my-2 border-b border-b-[#EAECF2]"></div>

            <div className="bg-white p-2 flex flex-col gap-2">
              <div className="flex justify-between items-center">
                <p className="text-xs text-[#757F8C]">Created at</p>
                <p className="text-xs text-[#1D1E20] font-semibold">
                  25th Aug 2025
                </p>
              </div>

              <div className="flex justify-between items-center">
                <p className="text-xs text-[#757F8C]">Ad Expiry date</p>
                <p className="text-xs text-[#1D1E20] font-semibold">
                  25th Aug 2025
                </p>
              </div>

              <div className="flex justify-between items-center">
                <p className="text-xs text-[#757F8C]">Pickup Type</p>
                <p className="text-xs text-[#1D1E20] font-semibold">
                  From Sender’s location
                </p>
              </div>

              <div className="flex justify-between items-center">
                <p className="text-xs text-[#757F8C]">Delivery Type</p>
                <p className="text-xs text-[#1D1E20] font-semibold">
                  PP, Direct Contact
                </p>
              </div>
              <div className="h-1 w-full my-2 border-b border-b-[#EAECF2]"></div>

              <div>
                <div className="flex gap-2">
                  <input type="radio" />
                  <p className="text-[10px] text-[#757F8C] my-2">
                    Pick up Details:
                  </p>
                </div>
                <span className="flex my-2">
                  <p className="text-xs text-[#757F8C]">Name:</p>
                  <p className="text-xs text-[#1D1E20]">Adebayo Ojoba</p>
                </span>
                <span className="flex my-2">
                  <p className="text-xs text-[#757F8C]">Address:</p>
                  <p className="text-xs text-[#1D1E20]">
                    24 AKonwonjo Road, Egbeda, Alimoso
                  </p>
                </span>
                <span className="flex my-2">
                  <p className="text-xs text-[#757F8C]">Phone Number:</p>
                  <p className="text-xs text-[#1D1E20]">+2348037456908</p>
                </span>
              </div>
            </div>
            <div className="flex justify-end my-4">
              <Edit />
            </div>
          </div>

          <div className="rounded-md bg-[#FBFCFE] border border-[#EAECF2] p-4">
            <p className="text-xs text-[#757F8C] font-semibold">
              Package Details
            </p>
            <div className="h-1 w-full my-2 border-b border-b-[#EAECF2]"></div>

            <div className="bg-white p-2 flex flex-col gap-2">
              <div className="flex justify-between items-center">
                <p className="text-xs text-[#757F8C]">Title</p>
                <p className="text-xs text-[#1D1E20] font-semibold">
                  {selectedListing.adTitle}
                </p>
              </div>

              <div className="flex justify-between items-center">
                <p className="text-xs text-[#757F8C]">Category</p>
                <p className="text-xs text-[#1D1E20] font-semibold">Package</p>
              </div>

              <div className="flex justify-between items-center gap-12">
                <p className="text-xs text-[#757F8C] text-nowrap">Product category</p>
                <p className="text-xs text-[#1D1E20] font-semibold">
                  Multi Category (Petroleum/ Liquids/Chemicals/ Agricultural
                  Produce)
                </p>
              </div>

              <div className="h-1 w-full my-2 border-b border-b-[#EAECF2]"></div>

              <div>
                <span className="flex justify-between my-2">
                  <p className="text-xs text-[#757F8C]">Package Weight</p>
                  <p className="text-xs text-[#1D1E20] font-semibold">
                    {selectedListing.adId}kg
                  </p>
                </span>
                <span className="flex justify-between my-2">
                  <p className="text-xs text-[#757F8C]">
                    Monetary Worth of Package
                  </p>
                  <p className="text-xs text-[#1D1E20] font-semibold">
                    {selectedListing.askingPrice}
                  </p>
                </span>
                <span className="flex justify-between my-2">
                  <p className="text-xs text-[#757F8C]">Pickup preference</p>
                  <p className="text-xs text-[#1D1E20] font-semibold">No Vehicle</p>
                </span>
                <span className="flex justify-between my-2">
                  <p className="text-xs text-[#757F8C]">
                    Delivery Fee Invoice Recipient
                  </p>
                  <p className="text-xs text-[#1D1E20] font-semibold">Sender</p>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Seller & Buyer section */}
        <div className="flex flex-col md:flex-row gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
          {/* Seller */}
          <div className="rounded-lg bg-[#FBFCFE] border border-[#EAECF2] py-8 px-4 w-full max-w-[434px]">
            <p className="text-md font-bold text-[#757F8C] mb-2">Seller</p>
            <div className="h-1 w-full mt-2 border-b border-b-[#EAECF2]"></div>

            <div className="bg-white pt-6 pb-2">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 flex items-center justify-center shrink-0 group hover:scale-110 transition-transform duration-300">
                  <Image src={man} alt="Man" />
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-slate-900">
                    Bright Azu - Sender
                  </h4>
                  <div className="flex items-center gap-2">
                    <span className="flex gap-0.5">
                      {Array(4)
                        .fill(null)
                        .map((_, i) => (
                          <Star key={i} />
                        ))}
                      <HalfStar />
                    </span>
                    <span className="text-sm font-semibold text-slate-700">
                      4.6
                    </span>
                  </div>
                  <div className="flex flex-wrap items-end gap-1 h-6 mt-2">
                    <Dialer />
                    <Email />
                    <Contact />
                    <Home />
                    <Building />
                  </div>
                </div>
              </div>
              <span className="flex gap-1 mt-4">
                <p className="text-sm text-[#757F8C] font-semibold w-42">
                  Dispatch Details
                </p>
                <div className="h-1 w-full mt-2 border-b border-b-[#EAECF2]"></div>
              </span>
            </div>
          </div>

          {/* Buyer */}
          <div className="rounded-lg bg-[#FBFCFE] border border-[#EAECF2] py-8 px-4 w-full max-w-[434px]">
            <p className="text-md font-bold text-[#757F8C] mb-2">Buyer</p>
            <div className="h-1 w-full mt-2 border-b border-b-[#EAECF2]"></div>

            <div className="bg-white pt-6 pb-2">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 flex items-center justify-center shrink-0 group hover:scale-110 transition-transform duration-300">
                  <Image src={man} alt="Man" />
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-slate-900">
                    Bright Azu - Sender
                  </h4>
                  <div className="flex items-center gap-2">
                    <span className="flex gap-0.5">
                      {Array(4)
                        .fill(null)
                        .map((_, i) => (
                          <Star key={i} />
                        ))}
                      <HalfStar />
                    </span>
                    <span className="text-sm font-semibold text-slate-700">
                      4.6
                    </span>
                  </div>
                  <div className="flex flex-wrap items-end gap-1 h-6 mt-2">
                    <Dialer />
                    <Email />
                    <Contact />
                    <Home />
                    <Building />
                  </div>
                </div>
              </div>
              <span className="flex gap-1 mt-4">
                <p className="text-sm text-[#757F8C] font-semibold w-44">
                  Purchase Details
                </p>
                <div className="h-1 w-full mt-2 border-b border-b-[#EAECF2]"></div>
              </span>

              <span className="flex justify-between my-2">
                <p className="text-xs text-[#757F8C]">Purchase Date</p>
                <p className="text-xs text-[#1D1E20] font-semibold">
                  {selectedListing.creationDate}
                </p>
              </span>
              <span className="flex justify-between my-2">
                <p className="text-xs text-[#757F8C]">Purchase mode</p>
                <p className="text-xs text-[#1D1E20] font-semibold">Purchase Protection</p>
              </span>
              <span className="flex justify-between my-2">
                <p className="text-xs text-[#757F8C]">Linked Delivery Job</p>
                <p className="text-xs text-[#1D1E20] font-semibold">PP-5698</p>
              </span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
