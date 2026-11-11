import { useSelector } from "react-redux";
import {
  selectContacts,
  selectFilter,
  selectIsLoading,
} from "../../redux/selectors";
import Contact from "../Contact/Contact";
import css from "./ContactList.module.css";

export default function ContactList() {
  const contacts = useSelector(selectContacts);
  const filter = useSelector(selectFilter);
  const isLoading = useSelector(selectIsLoading);

  const normalizedFilter = filter.toLowerCase();
  const visibleContacts = contacts.filter((contact) =>
    contact.name.toLowerCase().includes(normalizedFilter)
  );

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