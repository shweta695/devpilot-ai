import type { MyButtonProps } from "./Button.types";

function MyButton({ title, type = "button", onClick, disabled = false, className = " " }: MyButtonProps) {
    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={`cursor-pointer ${className}`}
        >
            {title}
        </button>
    )
}
export default MyButton