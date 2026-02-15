export default function Input({
    label,
    type="text",
    name,
    value,
    onChange,
    placeholder,
    error,
    required,
}){
    return (
        <div className="space-y1">
            {label && (
                <label className="block text-sm font-medium text-gray-700">
                    {label} {required && <span className="text-red-500">*</span>}
                    </label>
            )}
            <input
            type={type}
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className={`w-full px-3 py-2 border rounded-lg focul:outline-none focus:ring-2 ${
                error
                ? "border-red-500 focus:ring-red-300"
                : "border-gray-300 focus:ring-blue-400"
            }`} />
            {error && <p className="text-sm text-red-500">{error}</p>}
        </div>
    )

}