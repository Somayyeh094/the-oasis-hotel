import styled from "styled-components";
import Tag from "../../ui/Tag";
import { Flag } from "../../ui/Flag";
import Button from "../../ui/Button";
import { Link } from "react-router-dom";
import { useCheckout } from "./useCheckout";
import SpinnerMini from "../../ui/SpinnerMini";
const StyledTodayItem = styled.li`
  display: grid;
  grid-template-columns: 9rem 2rem 1fr 7rem 9rem;
  gap: 1.2rem;
  align-items: center;

  font-size: 1.4rem;
  padding: 0.8rem 0;
  border-bottom: 1px solid var(--color-grey-100);

  &:first-child {
    border-top: 1px solid var(--color-grey-100);
  }
`;

const Guest = styled.div`
  font-weight: 500;
`;

export default function TodayItem({ booking }) {
  const { checkout, isCheckout } = useCheckout();
  return (
    <StyledTodayItem>
      {booking.status === "unconfirmed" && <Tag type="green">Arriving</Tag>}
      {booking.status === "checked-in" && <Tag type="blue">Departing</Tag>}
      <Flag src={booking.guests.countryFlag} />
      <Guest>{booking.guests.fullName}</Guest>
      <div>{booking.numNights} nights</div>
      {booking.status === "unconfirmed" && (
        <Button
          variation="primary"
          size="small"
          as={Link}
          to={`/checkin/${booking.id}`}
        >
          check in
        </Button>
      )}
      {booking.status === "checked-in" && (
        <Button
          variation="primary"
          size="small"
          onClick={() => checkout(booking.id)}
          disabled={isCheckout}
        >
          {!isCheckout ? "check out" : <SpinnerMini />}
        </Button>
      )}
    </StyledTodayItem>
  );
}
