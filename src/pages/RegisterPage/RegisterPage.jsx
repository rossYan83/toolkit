import { useDispatch } from "react-redux";
import AuthForm from "../../components/AuthForm/AuthForm";
import { register } from "../../redux/authSlice";

export default function RegisterPage() {
  const dispatch = useDispatch();

  return (
    <AuthForm
      title="Create account"
      submitLabel="Register"
      withName
      onSubmit={(credentials) => dispatch(register(credentials))}
    />
  );
}
