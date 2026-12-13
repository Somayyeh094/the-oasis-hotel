import styled from "styled-components";
import { useDarkMode } from "../../context/DarkModeContext";
import DashboardBox from "./DashboardBox";
import Heading from "../../ui/Heading";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { eachDayOfInterval, format, isSameDay, subDays } from "date-fns";

const StyledSalesChart = styled(DashboardBox)`
  grid-column: 1 / -1;

  /* Hack to change grid line colors */
  & .recharts-cartesian-grid-horizontal line,
  & .recharts-cartesian-grid-vertical line {
    stroke: var(--color-grey-300);
  }
`;

export default function SalesChart({ bookings, numDays }) {
  const { isDarkMode } = useDarkMode();

  const allDates = eachDayOfInterval({
    start: subDays(new Date(), numDays - 1),
    end: new Date(),
  });

  const data = allDates.map((date) => {
    return {
      label: format(date, "MMM dd"),
      totalSales: bookings
        .filter((booking) => isSameDay(new Date(booking.created_at), date))
        .reduce((sum, booking) => sum + booking.totalPrice, 0),

      extrasSales: bookings
        .filter((booking) => isSameDay(new Date(booking.created_at), date))
        .reduce((sum, booking) => sum + booking.extrasPrice, 0),
    };
  });
  const colors = isDarkMode
    ? {
        totalSales: { stroke: "#4f46e5", fill: "#4f46e5" },
        extrasSales: { stroke: "#22c55e", fill: "#22c55e" },
        text: "#e5e7eb",
        background: "#18212f",
      }
    : {
        totalSales: { stroke: "#4f46e5", fill: "#c7d2fe" },
        extrasSales: { stroke: "#16a34a", fill: "#dcfce7" },
        text: "#374151",
        background: "#fff",
      };

  return (
    <StyledSalesChart>
      <Heading as="h2">
        Sales from ${format(allDates.at(0), "MMM dd yyyy")}&mdash;$
        {format(allDates.at(-1), "MMM dd yyyy")}
      </Heading>
      <AreaChart
        data={data}
        style={{ width: "100%", height: "40vh", aspectRatio: 1.618 }}
        responsive
        margin={{ top: 0, right: 20, bottom: 20, left: 20 }}
      >
        <CartesianGrid strokeDasharray="4" />
        <Area
          dataKey="totalSales"
          type="monotone"
          stroke={colors.totalSales.stroke}
          fill={colors.totalSales.fill}
          name="Total sales"
          unit="$"
        />
        <Area
          dataKey="extrasSales"
          type="monotone"
          stroke={colors.extrasSales.stroke}
          fill={colors.extrasSales.fill}
          name="Extras sales"
          unit="$"
        />

        <XAxis
          dataKey="label"
          tick={{ fill: colors.text }}
          tickLine={{ stroke: colors.text }}
          label={{
            position: "bottom",
            value: "Days",
            fill: colors.text,
          }}
        />
        <YAxis
          unit="$"
          label={{
            position: "left",
            value: "Sales",
            angle: -90,
            fill: colors.text,
          }}
          tick={{ fill: colors.text }}
          tickLine={{ stroke: colors.text }}
        />
        <Tooltip contentStyle={{ background: colors.background }} />
      </AreaChart>
    </StyledSalesChart>
  );
}
