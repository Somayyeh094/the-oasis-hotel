import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateUser as updateUserAPI } from "../../services/apiAuth";
import toast from "react-hot-toast";

export function useUpdateUser() {
  const queryClient = useQueryClient();
  const { isPending: isUpdating, mutate: updateUser } = useMutation({
    mutationFn: updateUserAPI,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ ["user"]: true });
      toast.success("User data successfully updated");
    },
    onError: () => toast.error("Something went wrong"),
  });
  return { isUpdating, updateUser };
}
