import FareCard from "./FareCard";
import { FareFamily, TripFare } from "@/interfaces/fareDate.interface";

interface TripSectionProps {
  trip: TripFare;
  selectedIti?: number;
  onSelect: (itineraryId: number) => void;
}

export default function TripSection({
  trip,
  selectedIti,
  onSelect,
}: TripSectionProps) {
  return (
    <section className="mb-4 border-2 border-gray-300 shadow-md bg-white rounded-lg p-4">
      <h2 className="text-xl font-semibold mb-3">
        {trip.trip_index === 0 ? "Outbound" : "Inbound"} Trip
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {trip.fareFamilies.map((f: FareFamily) => (
          <FareCard
            key={f.itinerary_id}
            fare={f}
            selected={selectedIti === f.itinerary_id}
            onSelect={onSelect}
          />
        ))}
      </div>
    </section>
  );
}
