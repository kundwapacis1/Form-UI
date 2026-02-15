export default function Form({ children, onSubmit}){
    return (
        <form 
        onSubmit={onSubmit}
        className="bg-white p-6 rounded-xl shadow-md space-y-6"
        >
            {children}
        </form>
    );
}