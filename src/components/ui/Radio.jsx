export default function Radio({label,name,value,checked,onChange,error}) {
    return (
        <div className="flex items-center space-x-2">
            <input 
            type="radio"
            name={name}
            value={value}
            checked={checked}
            onChange={onChange}
            className="h-4 w-4 text-blue border-gray-300 focus:ring-blue-500"
            />
            {label} && <span>{label}</span>
            {error && <p>{error}</p>}
        </div>
    );
}