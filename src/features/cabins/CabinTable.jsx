import CabinRow from "./CabinRow";
import Spinner from "../../ui/Spinner";
import useCabins from "./useCabins";
import Table from "../../ui/Table";
import Menus from "../../ui/Menus";
import { useSearchParams } from "react-router-dom";

export default function CabinTable() {
  const { isLoading, cabins } = useCabins();
  const [searchParams] = useSearchParams();
  const filteredValue = searchParams.get("discount") || "all";
  if (isLoading) return <Spinner />;
  //Filter
  function filteredCabins(value) {
    if (value === "all") return cabins;
    if (value === "no-discount")
      return cabins.filter((cabin) => cabin.discount === 0);
    if (value === "with-discount")
      return cabins.filter((cabin) => cabin.discount > 0);
  }
  //Sort
  const sortBy = searchParams.get("sortBy") || "regularPrice-asc";
  const [field, direction] = sortBy.split("-");
  const modifier = direction === "asc" ? 1 : -1;

  const sortedCabins = filteredCabins(filteredValue).sort(
    (a, b) => (a[field] - b[field]) * modifier,
  );
  return (
    <Menus>
      <Table columns="0.6fr 1.8fr 2.2fr 1fr 1fr 1fr">
        <Table.Header>
          <div></div>
          <div>Cabin</div>
          <div>Max Capacity</div>
          <div>Price</div>
          <div>Discount</div>
          <div></div>
        </Table.Header>
        <Table.Body
          // data={cabins}
          data={sortedCabins}
          render={(cabin) => <CabinRow cabin={cabin} key={cabin.id} />}
        />
      </Table>
    </Menus>
  );
}
