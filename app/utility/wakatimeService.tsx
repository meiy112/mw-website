import { format, subDays } from "date-fns";

export type CodingDay = {
  day: string;
  minutes: number | null;
};

type CodingTotal = { date: string; seconds: number };

export async function fetchWeeklyCodingTime(): Promise<CodingDay[] | null> {
  try {
    const response = await fetch("/api/fetchCodingHours");
    if (!response.ok) return null;

    const { data }: { data: CodingTotal[] | null } = await response.json();
    if (!data?.length) return null;

    const totals = new Map(data.map(({ date, seconds }) => [date, seconds]));
    const today = new Date();

    return Array.from({ length: 7 }, (_, index) => {
      const date = subDays(today, 6 - index);
      const seconds = totals.get(format(date, "yyyy-MM-dd"));

      return {
        day: format(date, "EEE"),
        minutes: seconds === undefined ? null : Math.ceil(seconds / 60),
      };
    });
  } catch {
    return null;
  }
}
