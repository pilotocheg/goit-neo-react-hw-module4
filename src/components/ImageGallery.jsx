import ImageCard from "./ImageCard";

import css from "./ImageGallery.module.css";
export default function ImageGallery({ images, onImageClick }) {
  return (
    <ul className={css.gallery}>
      {images.map((image) => (
        <li
          className={css.imageItem}
          key={image.id}
          onClick={() => onImageClick(image)}
        >
          <ImageCard image={image} />
        </li>
      ))}
    </ul>
  );
}
