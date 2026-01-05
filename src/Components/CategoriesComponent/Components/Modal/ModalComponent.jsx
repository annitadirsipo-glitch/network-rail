import { Modal } from "react-bootstrap";
import CategoriesList from "../CategoriesList/CategoriesList";
import { categoryList } from "../../utils";
import style from "./ModalComponent.module.css";
// import style from "./CategoriesList.module.css";
const ModalComponent = ({ modalOpen, onClose }) => {
  return (
    <Modal
      size="lg"
      aria-labelledby="contained-modal-title-vcenter"
      centered
      show={modalOpen}
      onHide={onClose}
      backdrop="static"
      contentClassName="custom-modal"
    >
      <Modal.Header
        closeButton
        className={style["custom-modal-header"]}
      ></Modal.Header>
      <Modal.Body>
        <div className={style["category-wrapper"]}>
          <CategoriesList
            categoryList={[...categoryList]}
          />
        </div>
      </Modal.Body>
    </Modal>
  );
};
export default ModalComponent;
