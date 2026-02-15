export default function Button({
    children,
    type="button",
    variant="primary",
    onClick,
    disabled,
}){
    const base= "px-4 py-2 rounded-lg font-medium transition duration-200"

    const styles= {
        primary: "bg-blue-600 text-white hover:bg-blue700",
        secondary: "bg-gray-200 text-gray-800 hover:bg-gray-300",
        danger: "bg-red-600 text-white hover:bg-red-700",
    };

    return (
        <button
        type={type}
        onClick={onClick}
        disabled={disabled}
        className={`${base} ${styles[variant]} ${
            disabled ? "opacity-50 cursor-not-allowed" : ""
        }`}
        >
            {children}
        </button>
    )
}