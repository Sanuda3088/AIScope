export const mockData = {
  user: {
    name: "Aria",
    birthDate: { month: "March", day: 15, year: 1995 },
    birthTime: { hour: 14, minute: 30, period: "PM" },
    location: "New York, NY",
    big3: {
      tropical: {
        sun: { sign: "Pisces", element: "Water", icon: "♓" },
        moon: { sign: "Virgo", element: "Earth", icon: "♍" },
        rising: { sign: "Leo", element: "Fire", icon: "♌" }
      },
      sidereal: {
        sun: { sign: "Aquarius", element: "Air", icon: "♒" },
        moon: { sign: "Leo", element: "Fire", icon: "♌" },
        rising: { sign: "Cancer", element: "Water", icon: "♋" }
      }
    }
  },
  dailyOracle: {
    date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
    quote: "The stars align not to dictate your path, but to illuminate the choices you are brave enough to make today.",
    luckyColor: "#93c5fd", // Soft blue
    colorName: "Starlight Blue",
  },
  matchmakingQueue: [
    {
      id: "1",
      name: "Leo",
      sunSign: "Sagittarius",
      element: "Fire",
      synergyScore: 92,
      bio: "Chasing sunsets and deep conversations.",
    },
    {
      id: "2",
      name: "Mia",
      sunSign: "Gemini",
      element: "Air",
      synergyScore: 88,
      bio: "Lost in the clouds, grounded by connection.",
    },
    {
      id: "3",
      name: "Elena",
      sunSign: "Scorpio",
      element: "Water",
      synergyScore: 76,
      bio: "Still waters run deep.",
    },
    {
      id: "4",
      name: "Julian",
      sunSign: "Taurus",
      element: "Earth",
      synergyScore: 65,
      bio: "Rooted, stable, seeking warmth.",
    }
  ]
};
