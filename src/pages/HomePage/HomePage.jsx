import { Link } from "react-router-dom";
import css from "./HomePage.module.css";

export default function HomePage() {
  return (
    <section className={css.hero}>
      <h1 className={css.title}>Your contacts, always within reach</h1>
      <p className={css.text}>
        Create an account or log in to manage your private contact list.
      </p>
      <Link className={css.link} to="/register">
        Get started
      </Link>
    </section>
  );
}
