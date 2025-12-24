export const floodReports = [
    {
        id: 1,
        location: "Kaduwela Bridge",
        lat: 6.9344,
        lng: 79.9842,
        severity: "red", // High
        waterLevel: "4ft",
        status: "Flooded",
        timestamp: "10 mins ago",
        description: "Water level rising rapidly. Road completely blocked."
    },
    {
        id: 2,
        location: "Kelaniya Temple Area",
        lat: 6.9515,
        lng: 79.9196,
        severity: "orange", // Medium
        waterLevel: "2.5ft",
        status: "Warning",
        timestamp: "25 mins ago",
        description: "Knee deep water on approach roads."
    },
    {
        id: 3,
        location: "Biyagama Road",
        lat: 6.9450,
        lng: 79.9700,
        severity: "yellow", // Low
        waterLevel: "0.5ft",
        status: "Passable",
        timestamp: "1 hour ago",
        description: "Minor overflow near the junction."
    },
    {
        id: 4,
        location: "Safe Zone - Kelaniya Campus",
        lat: 6.9740,
        lng: 79.9150,
        severity: "green", // Safe
        waterLevel: "0ft",
        status: "Safe Shelter",
        timestamp: "Active",
        type: "safe_shelter",
        description: "University gymnasium open for displaced families."
    },
    {
        id: 5,
        location: "Paliyagoda Interchange",
        lat: 6.9600,
        lng: 79.8850,
        severity: "black", // Danger
        waterLevel: "5ft+",
        status: "Danger",
        timestamp: "5 mins ago",
        description: "Extremely dangerous current. Do not approach."
    }
];
