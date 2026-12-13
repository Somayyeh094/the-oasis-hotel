import { useQuery } from "@tanstack/react-query";
import { subDays } from "date-fns";
import { useSearchParams } from "react-router-dom";
import { getStaysAfterDate } from "../../services/apiBookings";

export function useRecentStays() {
  const [searchParams] = useSearchParams();

  const daydifference = +searchParams.get("last") || 7;

  const date = subDays(new Date(), daydifference).toISOString();
  const { data: stays, isLoading: isStays } = useQuery({
    queryKey: ["stays", `last ${daydifference} days`],
    queryFn: () => getStaysAfterDate(date),
  });
  const actualStays = stays?.filter((stay) => stay.status !== "unconfirmed");
  return { stays, isStays, actualStays };
}
