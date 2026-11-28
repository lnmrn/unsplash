import { MdClose } from "react-icons/md";

function Modal({ selectedImg, setSelectedImg }) {
  return (
    <div onClick={() => setSelectedImg(null)} className="modal-overlay">
      <div onClick={(e) => e.stopPropagation()} className="modal">
        <MdClose className="close-modal" onClick={() => setSelectedImg(null)} />
        <img src={selectedImg} className="modal-image" />
      </div>
    </div>
  );
}

export default Modal;
