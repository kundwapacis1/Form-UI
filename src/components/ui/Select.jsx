export default function Select({
    label,
    name,
    value,
    onChange,
    options =[],
    error,
    required,
}){
    return (
        <div className="space-y-1">
            {label && (<label className="block text-sm font-medium text-gray-700">
                {label} {required && <span className="text-red-500">*</span>}
                </label>
            )}
            <select 
            name={name}
            value={value}
            onChange={onChange}
            className={`w-full px-3 py-2 border rounded-lg focus:outilne-none focus:ring-2 ${
                error 
                ? "border-red-500 focus:ring-red-300"
                : "border-gray-300 focus:ring-blue-400"
            }`}
            >
                <option value="">Select ...</option>
                {options.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                        {opt.label}
                        </option>
                ))}
            </select>
            {error && <p className="text-sm text-red-500">{error}</p>}
            
        </div>
    );
}