import { HiArrowRightEndOnRectangle } from "react-icons/hi2";
import { useLogout } from "./useLogout";
import ButtonIcon from "../../ui/ButtonIcon";
import SpinnerMini from "../../ui/SpinnerMini";
export default function Logout() {
  const { isLogout, logout } = useLogout();
  return (
    <ButtonIcon disabled={isLogout} onClick={logout}>
      {!isLogout ? <HiArrowRightEndOnRectangle /> : <SpinnerMini />}
    </ButtonIcon>
  );
}
