import PropTypes from "prop-types";
import { useState } from "react";
import css from "./AuthForm.module.css";

export default function AuthForm({ title, submitLabel, withName, onSubmit }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(
      withName
        ? { name: name.trim(), email: email.trim(), password }
        : { email: email.trim(), password }
    );
  };

  return (
    <form className={css.form} onSubmit={handleSubmit}>
      <h1 className={css.title}>{title}</h1>
      {withName && (
        <label className={css.label}>
          Name
          <input
            className={css.input}
            type="text"
            name="name"
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </label>
      )}
      <label className={css.label}>
        Email
        <input
          className={css.input}
          type="email"
          name="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
      </label>
      <label className={css.label}>
        Password
        <input
          className={css.input}
          type="password"
          name="password"
          minLength="7"
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
      </label>
      <button className={css.button} type="submit">
        {submitLabel}
      </button>
    </form>
  );
}

AuthForm.propTypes = {
  title: PropTypes.string.isRequired,
  submitLabel: PropTypes.string.isRequired,
  withName: PropTypes.bool,
  onSubmit: PropTypes.func.isRequired,
};
