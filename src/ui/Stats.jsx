import { HiOutlineBriefcase, HiOutlineChartBar } from "react-icons/hi";
import Stat from "../features/dashboard/Stat";
import { HiOutlineBanknotes, HiOutlineCalendarDays } from "react-icons/hi2";
import { formatCurrency } from "../utils/helpers";
import useCabins from "../features/cabins/useCabins";
export default function Stats({ bookings, stays, numDays }) {
  const numBookings = bookings.length;
  const totalSales = bookings.reduce(
    (acc, booking) => acc + booking.totalPrice,
    0,
  );
  const checkin = stays.length;
  const checkins = stays.reduce((sum, stay) => sum + stay.numNights, 0);
  const { cabins } = useCabins();

  const occupancyRate = Math.round(
    (checkins / (numDays * cabins?.length)) * 100,
  );
  return (
    <>
      <Stat
        icon={<HiOutlineBriefcase />}
        color="blue"
        title="Bookings"
        value={numBookings}
      />
      <Stat
        icon={<HiOutlineBanknotes />}
        color="green"
        title="sales"
        value={formatCurrency(totalSales)}
      />
      <Stat
        icon={<HiOutlineCalendarDays />}
        color="indigo"
        title="check ins"
        value={checkin}
      />
      <Stat
        icon={<HiOutlineChartBar />}
        color="yellow"
        title="occupancy rate"
        value={`${occupancyRate}%`}
      />
    </>
  );
}
