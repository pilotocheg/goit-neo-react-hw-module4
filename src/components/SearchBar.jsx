import toast from "react-hot-toast";
import { CiSearch } from "react-icons/ci";

import css from "./SearchBar.module.css";

export default function SearchBar({ onSearch }) {
  const handleSubmit = (evt) => {
    evt.preventDefault();
    const form = evt.target;
    const query = form.elements.query.value.trim();
    if (!query) {
      toast.error("The search query cannot be empty.");
      return;
    }

    onSearch(query);
  };

  return (
    <header className={css.header}>
      <form className={css.form} onSubmit={handleSubmit}>
        <input
          className={css.input}
          name="query"
          type="text"
          autoComplete="off"
          autoFocus
          placeholder="Search images and photos"
        />
        <button className={css.button} type="submit">
          <CiSearch color="black" />
        </button>
      </form>
    </header>
  );
}
