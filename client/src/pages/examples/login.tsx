import LoginPage from "../login";

export default function LoginPageExample() {
  return <LoginPage onLogin={() => console.log("Login successful")} />;
}
