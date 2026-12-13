import styled from "styled-components";
import { useRecentBookings } from "./useRecentBookings";
import { useRecentStays } from "./useRecentStays";
import Stats from "../../ui/Stats";
import Spinner from "../../ui/Spinner";
import SalesChart from "./SalesChart";
import DurationChart from "./DurationChart";
import TodayActivity from "../check-in-out/TodayActivity";
const StyledDashboardLayout = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr;
  grid-template-rows: auto 34rem auto;
  gap: 2.4rem;
`;

export default function DashboardLayout() {
  const { bookings, isBookings, numDays } = useRecentBookings();
  const { isStays, actualStays } = useRecentStays();

  if (isBookings || isStays) return <Spinner />;
  return (
    <StyledDashboardLayout>
      <Stats bookings={bookings} stays={actualStays} numDays={numDays} />
      <TodayActivity />
      <DurationChart stays={actualStays} />
      <SalesChart bookings={bookings} numDays={numDays} />
    </StyledDashboardLayout>
  );
}
