import LoginForm from "../forms/auth/LoginForm";

export default function LoginPage(){
    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center">
            <h2 className="text-2xl font-bold">Login Page</h2>
            <LoginForm />
        </div>
    )
}