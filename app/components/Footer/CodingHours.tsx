import {
  fetchWeeklyCodingTime,
  type CodingDay,
} from "@/app/utility/wakatimeService";
import { format, subDays } from "date-fns";
import s from "./Footer.module.css";
import { useEffect, useState } from "react";
import { Area, AreaChart, CartesianGrid, Tooltip, XAxis } from "recharts";

const CodingHours = () => {
  const [codingHours, setCodingHours] = useState<CodingDay[] | null>();

  useEffect(() => {
    void fetchWeeklyCodingTime().then(setCodingHours);
  }, []);

  const isLoading = codingHours === undefined;
  const todayMinutes = codingHours?.[codingHours.length - 1]?.minutes;
  const isUnavailable = !isLoading && todayMinutes == null;
  const displayedMinutes = todayMinutes ?? 0;
  const today = new Date();
  const chartData = isUnavailable
    ? Array.from({ length: 7 }, (_, index) => ({
        Day: format(subDays(today, 6 - index), "EEE"),
        Minutes: 0,
      }))
    : codingHours?.map(({ day, minutes }) => ({ Day: day, Minutes: minutes })) ?? [];

  return (
    <div className={`${s.border} pt-[1.2em] px-[1.8em] pb-[1.5em]`}>
      <div className={s.header}>
        {isUnavailable ? "Coding hours unavailable" : "Today's Coding Hours"}
      </div>
      <div className={s.dailyTime}>
        {isLoading
          ? "Loading..."
          : `${Math.floor(displayedMinutes / 60)} hr ${displayedMinutes % 60} min`}
      </div>
      <div className="mb-[-1.5em] mt-[1em]">
        <AreaChart
          accessibilityLayer
          data={chartData}
          margin={{
            left: 12,
            right: 12,
          }}
          width={410}
          height={150}
        >
          <CartesianGrid
            vertical={false}
            stroke="rgba(255, 255, 255, 0.2)"
            strokeDasharray="3 3"
          />
          <XAxis dataKey="Day" tick={false} axisLine={false} />
          <Area
            dataKey="Minutes"
            type="linear"
            fill="rgba(255, 255, 255, 0.3)"
            fillOpacity={0.4}
            stroke="white"
          />
          <Tooltip
            content={({ payload }) => {
              if (payload && payload.length > 0) {
                const { Day, Minutes } = payload[0].payload;
                return (
                  <div
                    style={{
                      color: "rgba(255, 255, 255, 0.75)",
                      backgroundColor: "rgba(0, 0, 0, 0.7)",
                      padding: "0.5em",
                      borderRadius: "5px",
                      fontWeight: "300",
                      fontSize: "0.9rem",
                    }}
                  >
                    <strong>{Day}</strong>
                    <div>{Minutes} minutes</div>
                  </div>
                );
              }
              return null;
            }}
          />
        </AreaChart>
      </div>
    </div>
  );
};

export default CodingHours;
