"use client";
import ItineraryDetails from "@/Components/ItineraryDetails";
import TripSection from "@/Components/TripSection";
import { fareData } from "@/data/fareData";
import { useState } from "react";

export default function Home() {

  const [selected, setSelected] = useState<Record<number, number>>({});

  // * ===> Register Outbound Trip (key: 0) and Inbound Trip (key; 1) in State

  const handleSelect = (tripIndex: number) => (itiId: number) => {
    setSelected((prev) => ({ ...prev, [tripIndex]: itiId }));
  };  

  // * ===> Total Price Func

  function calculateTotalPrice() {
    const selectedOutbound = selected[0];
    const selectedInbound = selected[1];

    if (!selectedInbound || !selectedOutbound) return null;

    const key = `${selectedOutbound}_${selectedInbound}`;

    return fareData.availableCombinations[key].price || null;
  }

  const totalPrice = calculateTotalPrice();

  // * ===> Selected Itinerary Func

  function getSelectedItinerary() {
    const selectedOutbound = selected[0];
    const selectedInbound = selected[1];

    if (!selectedOutbound || !selectedInbound) return null;

    const key = `${selectedOutbound}_${selectedInbound}`;

    const combination = fareData.availableCombinations[key];
    if (!combination) return null;

    const itinerary = fareData.itineraries.find(
      (iti) => iti.id === combination.iti_id
    );

    return itinerary || null;
  }

  const selectedItinerary = getSelectedItinerary();


  return (
    <main className="bg-gray-50">
      <div className="container mx-auto p-6">
        <h1 className="text-2xl font-bold mb-4">
          Fare Family Selection Task
        </h1>

        {fareData.tripFares.map((trip) => (
          <TripSection
            key={trip.trip_index}
            trip={trip}
            selectedIti={selected[trip.trip_index]}
            onSelect={handleSelect(trip.trip_index)}
          />
        ))}

        <div className="flex flex-col *:w-full md:flex-row md:*:w-96 gap-6 mt-6">
          <div className="p-4 border border-blue-600 bg-white shadow rounded-lg">
            <h3 className="font-semibold">Summary</h3>
            <p>Outbound : {selected[0] ?? "—"}</p>
            <p>Inbound : {selected[1] ?? "—"}</p>
          </div>
          {totalPrice && (
            <div className="p-4 bg-green-100 border border-green-300 shadow-sm rounded-lg">
              <h3 className="text-xl font-semibold">Total Price</h3>
              <p className="text-lg mt-2">{totalPrice} AED</p>
            </div>
          )}
        </div>

        {selectedItinerary && (
          <ItineraryDetails itinerary={selectedItinerary} />
        )}
      </div>
    </main>
  );
}
