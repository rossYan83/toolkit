import { useSelector } from "react-redux";
import {
  selectIsLoading,
  selectVisibleContacts,
} from "../../redux/selectors";
import Contact from "../Contact/Contact";
import css from "./ContactList.module.css";

export default function ContactList() {
  const visibleContacts = useSelector(selectVisibleContacts);
  const isLoading = useSelector(selectIsLoading);

  if (visibleContacts.length === 0 && !isLoading) {
    return <p className={css.empty}>No contacts found.</p>;
  }

  return (
    <>
      {isLoading && <p aria-live="polite">Loading contacts...</p>}
      {visibleContacts.length > 0 && (
        <ul className={css.list}>
          {visibleContacts.map(({ id, name, number }) => (
            <Contact key={id} id={id} name={name} number={number} />
          ))}
        </ul>
      )}
    </>
  );
}