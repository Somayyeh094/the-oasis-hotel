import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { updateBooking } from "../../services/apiBookings";
import toast from "react-hot-toast";

export function useCheckout() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { isPending: isCheckout, mutate: checkout } = useMutation({
    mutationFn: (bookingId) =>
      updateBooking(bookingId, {
        status: "checked-out",
      }),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ active: true });
      toast.success(`Booking #${data.id} successfully check out`);
      navigate("/");
    },
    onError: () => toast.error("There was an error while checking out"),
  });
  return { checkout, isCheckout };
}
