import { useMutation } from "@tanstack/react-query";
import { signup as signupAPI } from "../../services/apiAuth";
import toast from "react-hot-toast";

export function useSignup() {
  const { mutate: signup, isPending: isSignup } = useMutation({
    mutationFn: signupAPI,
    onSuccess: (data) => {
      console.log(data);
      toast.success("Account successfully created");
    },
    onError: () => toast.error("Something went wrong"),
  });
  return { signup, isSignup };
}
