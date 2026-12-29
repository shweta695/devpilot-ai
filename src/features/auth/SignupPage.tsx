import MyButton from "../../components/Button";
import { Link } from "react-router-dom";

function SignupPage() {

    return (
        <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-black px-4">
            <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl shadow-md w-full max-w-sm">
                <h2 className="text-2xl font-bold text-center mb-6 text-black dark:text-white">
                    Signup
                </h2>
                <form className="flex flex-col gap-4">
                    <div className="flex flex-col">
                        <label className="text-left text-sm mb-1 text-gray-700 dark:text-gray-300">
                            Name
                        </label>
                        <input
                            id="name"
                            type="text"
                            placeholder="Enter your Name"
                            autoComplete="email"
                            aria-required="true"
                            className="p-2 border focus:ring-2 focus:ring-blue-500"
                        />

                    </div>
                    <div className="flex flex-col">
                        <label
                            className="text-left text-sm mb-1 text-gray-700 dark:text-gray-300"
                        >
                            Email
                        </label>
                        <input
                            id="email"
                            type="email"
                            placeholder="Enter your Email"
                            aria-required="true"
                            autoComplete="email"
                            className="p-2 border focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <div className="flex flex-col">
                        <label
                            className="text-left text-sm mb-1 text-gray-700 dark:text-gray-300"
                        >
                            Password
                        </label>
                        <input
                            id="password"
                            type="password"
                            aria-required="true"
                            placeholder="Enter your Password"
                            className="p-2 border focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <div className="flex flex-col">
                        <label
                            className="text-left text-sm mb-1 text-gray-700 dark:text-gray-300"
                        >
                            Confirm Password
                        </label>
                        <input
                            id="confirmpassword"
                            type="password"
                            aria-required="true"
                            placeholder="Enter your Confirm Password"
                            className="p-2 border focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <div className="flex flex-col">
                        <label
                            className="text-left text-sm mb-1 text-gray-700 dark:text-gray-300"
                        >
                            Role
                        </label>
                        <select
                            id="role"
                            className="p-2 border focus:ring-2 focus:ring-blue-500"
                        >
                            <option value="">Select Role</option>
                            <option value="admin">Admin</option>
                            <option value="author">Author</option>
                            <option value="viewer">Viewer</option>
                        </select>
                    </div>
                    <MyButton
                        title="Signup"
                        type="submit"
                        className="w-full sm:w-auto 
                        bg-blue-600 text-white 
                        py-2 px-4 rounded-md 
                        text-sm sm:text-base
                        cursor-pointer 
                        hover:bg-blue-700 transition 
                        focus:outline-none focus:ring-2 focus:ring-blue-300 focus:ring-offset-2
                        disabled:opacity-50 disabled:cursor-not-allowed" />

                    <p className="text-sm text-center text-gray-600 dark:text-gray-400 mt-2">
                        Already have an account?{" "}
                        <Link to="/" className="text-blue-600 hover:underline">
                            Login
                        </Link>
                    </p>
                </form>
            </div>
        </div>
    )
}

export default SignupPage;