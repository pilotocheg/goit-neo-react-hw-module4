import ReactModal from "react-modal";

import css from "./ImageModal.module.css";

ReactModal.setAppElement("#root");

export default function ImageModal({ image, onClose }) {
  return (
    <ReactModal
      overlayClassName={css.overlay}
      className={css.content}
      isOpen={!!image}
      onRequestClose={onClose}
    >
      {image && (
        <img
          className={css.image}
          src={image.urls.regular}
          alt={image.alt_description}
        />
      )}
    </ReactModal>
  );
}
