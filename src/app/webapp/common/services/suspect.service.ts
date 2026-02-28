import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class SuspectService {

  suspects = [
    { id: 1, name: 'Ravi Sharma', age: 32, risk: 'High' },
    { id: 2, name: 'Amit Khan', age: 28, risk: 'Medium' },
    { id: 3, name: 'Vikram Singh', age: 35, risk: 'High' },
    { id: 4, name: 'Sanjay Verma', age: 30, risk: 'Low' }
  ];

  travelData: any = {

    // =========================
    // 🔴 SUSPECT 1 – Delhi Network
    // =========================
    1: {
      name: "Ravi Sharma",
      baseCity: "Delhi",

      days: {

        1: [
          { place: "Home - Laxmi Nagar, Delhi", lat: 28.6304, lng: 77.2773, time: "08:15 AM" },
          { place: "ATM Withdrawal - Preet Vihar", lat: 28.6415, lng: 77.2950, time: "09:10 AM" },
          { place: "Abandoned Warehouse - Shahdara", lat: 28.6692, lng: 77.2948, time: "11:40 AM" },
          { place: "Home - Laxmi Nagar", lat: 28.6304, lng: 77.2773, time: "09:30 PM" }
        ],

        2: [
          { place: "Home - Delhi", lat: 28.6304, lng: 77.2773, time: "07:45 AM" },
          { place: "Jaipur Bus Stand", lat: 26.9124, lng: 75.7873, time: "01:15 PM" },
          { place: "Industrial Area Meeting - Jaipur", lat: 26.8851, lng: 75.8030, time: "03:20 PM" },
          { place: "Budget Hotel Stay - Jaipur", lat: 26.9221, lng: 75.7789, time: "11:10 PM" }
        ],

        3: [
          { place: "Hotel - Jaipur", lat: 26.9221, lng: 75.7789, time: "08:10 AM" },
          { place: "Agra - Taj Ganj Area", lat: 27.1767, lng: 78.0081, time: "02:45 PM" },
          { place: "Suspicious Finance Office - Agra", lat: 27.1800, lng: 78.0200, time: "04:30 PM" },
          { place: "Return to Delhi - ISBT", lat: 28.6692, lng: 77.2310, time: "11:50 PM" }
        ]
      }
    },

    // =========================
    // 🔵 SUSPECT 2 – Western Corridor
    // =========================
    2: {
      name: "Amit Khan",
      baseCity: "Mumbai",

      days: {

        1: [
          { place: "Home - Kurla, Mumbai", lat: 19.0728, lng: 72.8826, time: "07:30 AM" },
          { place: "Dockyard Area - Mumbai Port", lat: 18.9536, lng: 72.8400, time: "10:15 AM" },
          { place: "Private Warehouse - Navi Mumbai", lat: 19.0330, lng: 73.0297, time: "01:45 PM" },
          { place: "Returned Home - Kurla", lat: 19.0728, lng: 72.8826, time: "09:00 PM" }
        ],

        2: [
          { place: "Mumbai CST", lat: 18.9402, lng: 72.8356, time: "08:10 AM" },
          { place: "Pune Railway Station", lat: 18.5286, lng: 73.8743, time: "11:40 AM" },
          { place: "Industrial Storage Unit - Pimpri", lat: 18.6298, lng: 73.7997, time: "02:20 PM" },
          { place: "Low Profile Lodge - Pune", lat: 18.5204, lng: 73.8567, time: "10:50 PM" }
        ],

        3: [
          { place: "Pune Lodge", lat: 18.5204, lng: 73.8567, time: "09:00 AM" },
          { place: "Surat Textile Market", lat: 21.1702, lng: 72.8311, time: "03:15 PM" },
          { place: "Cash Exchange Office - Surat", lat: 21.1458, lng: 79.0882, time: "05:00 PM" },
          { place: "Returned Mumbai - Bandra", lat: 19.0596, lng: 72.8295, time: "11:20 PM" }
        ]
      }
    },

    // =========================
    // 🟢 SUSPECT 3 – Eastern Route
    // =========================
    3: {
      name: "Vikram Singh",
      baseCity: "Kolkata",

      days: {

        1: [
          { place: "Home - Salt Lake, Kolkata", lat: 22.5726, lng: 88.3639, time: "08:20 AM" },
          { place: "Kolkata Port Area", lat: 22.5500, lng: 88.3100, time: "11:00 AM" },
          { place: "Warehouse - Howrah Industrial Area", lat: 22.5958, lng: 88.2636, time: "02:30 PM" },
          { place: "Returned Home", lat: 22.5726, lng: 88.3639, time: "10:15 PM" }
        ],

        2: [
          { place: "Kolkata Railway Station", lat: 22.5676, lng: 88.3702, time: "07:45 AM" },
          { place: "Bhubaneswar Station", lat: 20.2961, lng: 85.8245, time: "01:10 PM" },
          { place: "Private Storage - Bhubaneswar", lat: 20.2643, lng: 85.8282, time: "03:45 PM" },
          { place: "Budget Guest House", lat: 20.3000, lng: 85.8200, time: "11:00 PM" }
        ],

        3: [
          { place: "Guest House - Bhubaneswar", lat: 20.3000, lng: 85.8200, time: "08:30 AM" },
          { place: "Patna Industrial Area", lat: 25.5941, lng: 85.1376, time: "03:30 PM" },
          { place: "Financial Consultant Office", lat: 25.6110, lng: 85.1440, time: "05:10 PM" },
          { place: "Return Kolkata", lat: 22.5726, lng: 88.3639, time: "11:55 PM" }
        ]
      }
    },

    // =========================
    // 🟣 SUSPECT 4 – Southern Chain
    // =========================
    4: {
      name: "Sanjay Verma",
      baseCity: "Bangalore",

      days: {

        1: [
          { place: "Home - Whitefield, Bangalore", lat: 12.9716, lng: 77.5946, time: "08:00 AM" },
          { place: "Electronic Market - SP Road", lat: 12.9600, lng: 77.5800, time: "11:20 AM" },
          { place: "Storage Facility - KR Puram", lat: 13.0070, lng: 77.6950, time: "02:40 PM" },
          { place: "Returned Home", lat: 12.9716, lng: 77.5946, time: "09:10 PM" }
        ],

        2: [
          { place: "Bangalore Station", lat: 12.9784, lng: 77.5726, time: "07:50 AM" },
          { place: "Chennai Central", lat: 13.0827, lng: 80.2707, time: "12:30 PM" },
          { place: "Harbor Industrial Area", lat: 13.1000, lng: 80.3000, time: "03:00 PM" },
          { place: "Chennai Hotel Stay", lat: 13.0500, lng: 80.2500, time: "11:30 PM" }
        ],

        3: [
          { place: "Hotel - Chennai", lat: 13.0500, lng: 80.2500, time: "08:40 AM" },
          { place: "Hyderabad Old City", lat: 17.3850, lng: 78.4867, time: "03:10 PM" },
          { place: "Warehouse - Secunderabad", lat: 17.4399, lng: 78.4983, time: "05:25 PM" },
          { place: "Return Bangalore", lat: 12.9716, lng: 77.5946, time: "11:45 PM" }
        ]
      }
    }

  };
getSuspects() {
  return this.suspects;
}

getSuspect(id: number) {
  return this.travelData[id];
}

getTravelData(id: number) {
  return this.travelData[id];
}
}