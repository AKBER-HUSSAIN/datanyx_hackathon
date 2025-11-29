import { Entry, Platform, Forecast } from "./types";

export const mockPlatforms: Platform[] = [
  { id: "1", name: "Uber", userId: "user1" },
  { id: "2", name: "Ola", userId: "user1" },
  { id: "3", name: "Zomato", userId: "user1" },
  { id: "4", name: "Swiggy", userId: "user1" },
  { id: "5", name: "Rapido", userId: "user1" },
  { id: "6", name: "Amazon Flex", userId: "user1" },
];

export const mockEntries: Entry[] = [
  {
    id: "1",
    type: "earning",
    date: new Date(),
    time: "10:30",
    platformId: "1",
    amount: 450,
    distance: 12,
    userId: "user1",
  },
  {
    id: "2",
    type: "earning",
    date: new Date(Date.now() - 86400000),
    time: "14:20",
    platformId: "2",
    amount: 380,
    distance: 10,
    userId: "user1",
  },
  {
    id: "3",
    type: "expense",
    date: new Date(Date.now() - 86400000),
    time: "08:00",
    platformId: "1",
    amount: 250,
    expenseType: "fuel",
    userId: "user1",
  },
  {
    id: "4",
    type: "earning",
    date: new Date(Date.now() - 2 * 86400000),
    time: "16:45",
    platformId: "3",
    amount: 520,
    distance: 15,
    userId: "user1",
  },
  {
    id: "5",
    type: "expense",
    date: new Date(Date.now() - 3 * 86400000),
    time: "09:30",
    platformId: "1",
    amount: 500,
    expenseType: "service",
    userId: "user1",
  },
];

export const mockForecast: Forecast = {
  next1Day: 420,
  next7Days: 2800,
  next30Days: 12000,
  confidence: 0.78,
  data: Array.from({ length: 30 }, (_, i) => ({
    date: new Date(Date.now() + i * 86400000),
    predicted: 400 + Math.random() * 100,
    confidence: 0.78 - i * 0.01,
  })),
};

export function getTodayEarnings(): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return mockEntries
    .filter(
      (e) =>
        e.type === "earning" &&
        e.date >= today &&
        e.date < new Date(today.getTime() + 86400000)
    )
    .reduce((sum, e) => sum + e.amount, 0);
}

export function getWeekEarnings(): number {
  const weekAgo = new Date(Date.now() - 7 * 86400000);
  return mockEntries
    .filter((e) => e.type === "earning" && e.date >= weekAgo)
    .reduce((sum, e) => sum + e.amount, 0);
}

export function getMonthEarnings(): number {
  const monthAgo = new Date(Date.now() - 30 * 86400000);
  return mockEntries
    .filter((e) => e.type === "earning" && e.date >= monthAgo)
    .reduce((sum, e) => sum + e.amount, 0);
}

export function getTotalExpenses(): number {
  return mockEntries
    .filter((e) => e.type === "expense")
    .reduce((sum, e) => sum + e.amount, 0);
}

