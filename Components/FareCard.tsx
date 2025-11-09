"use client";

import { FareFamily } from "@/interfaces/fareDate.interface";

interface FareCardProps {
  fare: FareFamily;
  selected: boolean;
  onSelect: (itineraryId: number) => void;
}

export default function FareCard({ fare, selected, onSelect }: FareCardProps) {
  return (
    <div
      className={`border rounded-lg p-4 shadow-sm hover:shadow-md cursor-pointer transition ${
        selected ? "border-green-500 bg-green-50" : "border-gray-200 bg-white"
      }`}
      onClick={() => onSelect(fare.itinerary_id)}
    >
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-lg font-semibold">{fare?.code}</h3>
          <p className="text-sm text-gray-600">Starts from</p>
          <p className="text-xl font-bold">{fare?.starts_from_price} AED</p>
        </div>
        <p className="text-sm text-gray-500">#{fare?.itinerary_id}</p>
      </div>
      <p className="font-semibold text-gray-700 mt-3 mb-1">- Amenities</p>
      <ul className=" text-gray-700 space-y-1">
        {fare?.amenities.map((a, i) => (
          <li key={i} className="text-sm">
            • {a.description}
          </li>
        ))}
      </ul>

      <div className="mt-4">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onSelect(fare.itinerary_id);
          }}
          className={`px-3 py-1 rounded cursor-pointer ${
            selected
              ? "bg-white border text-green-600 border-blue-600"
              : "bg-blue-600 text-white"
          }`}
        >
          {selected ? (
            <div>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="size-6"
              >
                <path
                  fillRule="evenodd"
                  d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm13.36-1.814a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
          ) : (
            "اختر الرحلة"
          )}
        </button>
      </div>
    </div>
  );
}
