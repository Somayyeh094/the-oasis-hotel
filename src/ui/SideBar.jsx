import styled from "styled-components";
import MainNav from "./MainNav";

import Logo from "./Logo";
import Uploader from "../data/Uploader";
const StyledSideBar = styled.aside`
  background-color: var(--color-grey-0);
  border-right: 1px solid var(--color-grey-100);
  padding: 3.2rem 2.4rem;
  grid-row: 1/-1;
`;

export default function SideBar() {
  return (
    <StyledSideBar>
      <Logo />
      <MainNav />
      <Uploader />
    </StyledSideBar>
  );
}
