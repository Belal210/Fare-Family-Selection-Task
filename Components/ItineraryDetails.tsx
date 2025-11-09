import { Itinerary } from "@/interfaces/fareDate.interface";

export default function ItineraryDetails({
  itinerary,
}: {
  itinerary: Itinerary;
}) {
  if (!itinerary)
    return (
      <div className="text-center text-gray-500">
        No itinerary selected yet.
      </div>
    );

  return (
    <div className="mt-6 p-4 border border-gray-400 rounded-lg bg-white shadow-lg w-full">
      <h3 className="text-xl font-semibold mb-1">Itinerary Details</h3>

      <p className="font-medium text-gray-700 mb-2">
        <strong>Cabin Class:</strong> {itinerary.cabin_class}
      </p>

      <p className="text-sm text-gray-700 ">
        <strong>Base:</strong> {itinerary.prices.base}{" "}
        {itinerary.prices.currency}
      </p>
      <p className="text-sm text-gray-700 my-1">
        <strong>Taxes:</strong> {itinerary.prices.taxes}{" "}
        {itinerary.prices.currency}
      </p>

      <p className="font-medium text-gray-800 mt-1">
        <strong>Total:</strong> {itinerary.prices.total}{" "}
        {itinerary.prices.currency}
      </p>

      <div className="mt-3">
        <h4 className="font-semibold">Trips</h4>

        <ul className="mt-2 space-y-3">
          {itinerary.trips.map((trip) => (
            <li
              key={trip.id}
              className="border rounded p-3 bg-gray-50 text-sm space-y-1"
            >
              <p>
                From: <span className="font-bold">{trip.departure}</span> → To:{" "}
                <span className="font-bold">{trip.arrival}</span>
              </p>
              <p>Flight time: {trip.total_flight_time} minutes</p>
              <p className="text-sm text-gray-800">
                Flights: {trip.flights[0]}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
