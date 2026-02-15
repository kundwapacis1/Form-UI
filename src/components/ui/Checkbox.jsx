export default function Checkbox({label,name,checked,onChange,error}){
    return (
        <div className="flex items-center space-x-2">
            <input 
            type="checkbox"
            name={name}
            checked={checked}
            onChange={onChange}
            className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500" 
            />
            {label && <span className="text-gray-700">{label}</span>}
            {error && <p className="text-sm text-red-500">{error}</p>}
        </div>
    );
}