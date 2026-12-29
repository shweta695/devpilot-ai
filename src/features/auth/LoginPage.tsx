import MyButton from "../../components/Button";
import { useNavigate } from "react-router-dom";

function LoginPage() {
    const navigate = useNavigate();

    return (
        <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-black">
            <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl shadow-md w-full max-w-sm">
                <h2 className="text-2xl font-bold text-center mb-4">Login</h2>
                <form className="flex flex-col gap-4">
                    <div className="flex flex-col gap-1">
                        <label htmlFor="email" className="text-left text-sm mb-1 text-gray-700 dark:text-gray-300">
                            Email
                        </label>
                        <input
                            id="email"
                            type="email"
                            placeholder="Email"
                            autoComplete="email"
                            aria-required="true"
                            className="p-2 border  focus:ring-2 focus:ring-blue-500"
                            aria-describedby="error"
                        />
                    </div>
                    <div className="flex flex-col gap-1">
                        <label
                            htmlFor="password"
                            className="text-left text-sm mb-1 text-gray-700 dark:text-gray-300"
                        >
                            Password
                        </label>
                        <input
                            id="password"
                            type="password"
                            placeholder="Password"
                            aria-required="true"
                            className="p-2 border focus:ring-2 focus:ring-blue-500" />
                    </div>
                    <MyButton
                        title="Log In"
                        className="rounded-md bg-blue-600 px-4 py-2 text-white"
                        onClick={()=> navigate("/signup")}
                    />
                </form>
            </div>
        </div>
    )
}
export default LoginPage