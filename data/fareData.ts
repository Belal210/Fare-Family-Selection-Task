import { FareData } from "@/interfaces/fareDate.interface";

export const fareData: FareData = {
  "tripFares": [
    {
      "trip_index": 0,
      "flight_id": "6300200",
      "fareFamilies": [
        {
          "code": "Eco Fly",
          "itinerary_id": 6300020,
          "starts_from_price": 320.00,
          "amenities": [
            {"type": "cabin_baggage", "description": "1 PC 8KG", "free": true},
            {"type": "meal", "description": "MEAL SERVICE", "free": true}
          ]
        },
        {
          "code": "Prime Fly",
          "itinerary_id": 6300021,
          "starts_from_price": 410.00,
          "amenities": [
            {"type": "seat_selection", "description": "FRONT SEAT", "free": true}
          ]
        }
      ]
    },
    {
      "trip_index": 1,
      "flight_id": "6300201",
      "fareFamilies": [
        {
          "code": "Eco Fly",
          "itinerary_id": 6300022,
          "starts_from_price": 280.00,
          "amenities": [
            {"type": "cabin_baggage", "description": "1 PC 8KG", "free": true}
          ]
        },
        {
          "code": "Flex Fly",
          "itinerary_id": 6300023,
          "starts_from_price": 360.00,
          "amenities": [
            {"type": "changeable", "description": "FREE DATE CHANGE", "free": true}
          ]
        }
      ]
    }
  ],
  "availableCombinations": {
    "6300020_6300022": {"iti_id": 6300100, "price": 600.00},
    "6300020_6300023": {"iti_id": 6300101, "price": 680.00},
    "6300021_6300022": {"iti_id": 6300102, "price": 690.00},
    "6300021_6300023": {"iti_id": 6300103, "price": 770.00}
  },
  "itineraries": [
  {
    "id": 6300100,
    "cabin_class": "Economy",
    "passengers": [
      {
        "id": 1,
        "type": "ADT",
        "prices": {
          "currency": "AED",
          "total": 600.00,
          "base": 500.00,
          "taxes": 100.00,
          "total_currency": "AED600.00"
        },
        "prices_info": null,
        "ancillaries": []
      }
    ],
    "prices": {
      "currency": "AED",
      "total": 600.00,
      "base": 500.00,
      "taxes": 100.00,
      "total_currency": "AED600.00"
    },
    "trips": [
      {
        "id": 6300040,
        "departure": "CAI",
        "arrival": "IST",
        "total_flight_time": 150,
        "avail_code": null,
        "flights": [6300011]
      },
      {
        "id": 6300041,
        "departure": "IST",
        "arrival": "CAI",
        "total_flight_time": 140,
        "avail_code": null,
        "flights": [6300003]
      }
    ]
  },

  {
    "id": 6300101,
    "cabin_class": "Economy Flex",
    "passengers": [
      {
        "id": 1,
        "type": "ADT",
        "prices": {
          "currency": "AED",
          "total": 680.00,
          "base": 560.00,
          "taxes": 120.00,
          "total_currency": "AED680.00"
        },
        "prices_info": null,
        "ancillaries": []
      }
    ],
    "prices": {
      "currency": "AED",
      "total": 680.00,
      "base": 560.00,
      "taxes": 120.00,
      "total_currency": "AED680.00"
    },
    "trips": [
      {
        "id": 6300042,
        "departure": "CAI",
        "arrival": "DXB",
        "total_flight_time": 210,
        "avail_code": null,
        "flights": [6300012]
      },
      {
        "id": 6300043,
        "departure": "DXB",
        "arrival": "CAI",
        "total_flight_time": 200,
        "avail_code": null,
        "flights": [6300004]
      }
    ]
  },

  {
    "id": 6300102,
    "cabin_class": "Prime Fly",
    "passengers": [
      {
        "id": 1,
        "type": "ADT",
        "prices": {
          "currency": "AED",
          "total": 690.00,
          "base": 580.00,
          "taxes": 110.00,
          "total_currency": "AED690.00"
        },
        "prices_info": null,
        "ancillaries": []
      }
    ],
    "prices": {
      "currency": "AED",
      "total": 690.00,
      "base": 580.00,
      "taxes": 110.00,
      "total_currency": "AED690.00"
    },
    "trips": [
      {
        "id": 6300044,
        "departure": "CAI",
        "arrival": "JED",
        "total_flight_time": 115,
        "avail_code": null,
        "flights": [6300013]
      },
      {
        "id": 6300045,
        "departure": "JED",
        "arrival": "CAI",
        "total_flight_time": 125,
        "avail_code": null,
        "flights": [6300005]
      }
    ]
  },

  {
    "id": 6300103,
    "cabin_class": "Prime Plus",
    "passengers": [
      {
        "id": 1,
        "type": "ADT",
        "prices": {
          "currency": "AED",
          "total": 770.00,
          "base": 630.00,
          "taxes": 140.00,
          "total_currency": "AED770.00"
        },
        "prices_info": null,
        "ancillaries": []
      }
    ],
    "prices": {
      "currency": "AED",
      "total": 770.00,
      "base": 630.00,
      "taxes": 140.00,
      "total_currency": "AED770.00"
    },
    "trips": [
      {
        "id": 6300046,
        "departure": "CAI",
        "arrival": "FRA",
        "total_flight_time": 240,
        "avail_code": null,
        "flights": [6300014]
      },
      {
        "id": 6300047,
        "departure": "FRA",
        "arrival": "CAI",
        "total_flight_time": 230,
        "avail_code": null,
        "flights": [6300006]
      }
    ]
  }
]

}


