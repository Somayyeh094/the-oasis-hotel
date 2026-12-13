import Button from "../../ui/Button";
import Modal from "../../ui/Modal";
import CreateCabinForm from "./CreateCabinForm";
export default function AddCabin() {
  return (
    <div>
      <Modal>
        <Modal.Open toBeOpened="modal-form">
          <Button variation="primary" size="medium">
            Add new cabin{" "}
          </Button>
        </Modal.Open>
        <Modal.Window name="modal-form">
          <CreateCabinForm />
        </Modal.Window>
      </Modal>
    </div>
  );
}
