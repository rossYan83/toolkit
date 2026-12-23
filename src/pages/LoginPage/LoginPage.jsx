import { useDispatch } from "react-redux";
import AuthForm from "../../components/AuthForm/AuthForm";
import { logIn } from "../../redux/authSlice";

export default function LoginPage() {
  const dispatch = useDispatch();

  return (
    <AuthForm
      title="Welcome back"
      submitLabel="Log in"
      onSubmit={(credentials) => dispatch(logIn(credentials))}
    />
  );
}
