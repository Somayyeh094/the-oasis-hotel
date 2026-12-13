import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteBooking } from "../../services/apiBookings";
import toast from "react-hot-toast";

export function useDeleteBooking() {
  const queryClient = useQueryClient();
  const { mutate: deleteBook, isPending: isDeleting } = useMutation({
    mutationFn: (id) => deleteBooking(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ active: true });
      toast.success(`Booking successfully deleted`);
    },
    onError: () => toast.error(`There was an error while deleting`),
  });

  return { deleteBook, isDeleting };
}
