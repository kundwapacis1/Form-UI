export default function TextArea({
    label,
    name,
    value,
    onChange,
    placeholder,
    error,
    required,
    rows = 4,
}){
return (
    <div className="space-y-1">
        {label && (
            <label className="block text-sm font-medium text-gray-700" >
                {label} {required && <span className="text-red-500">*</span>}
            </label>
        )}
        <textarea
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows= {rows}
        className={`w-full px-3 py-2 border rounded-lg focus:outile-none focus:ring-2 ${
            error
            ? "border-red-500 focus:ring-red-300"
            : "border-gray-300 focus:ring-blue-400"
        }`}
        />
        {error && <p>{error}</p>}

    </div>
);
}