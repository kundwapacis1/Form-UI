import FormDemo from "./pages/FormDemo";
import LoginForm from "./forms/auth/LoginForm";
import RegisterForm from "./forms/auth/Register";
export default function App(){
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <FormDemo />
      <LoginForm />
      <RegisterForm />
    </div>
  )
}