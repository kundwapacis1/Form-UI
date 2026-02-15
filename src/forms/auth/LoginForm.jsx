import {useState} from "react";
import Form from "../../components/ui/Form";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";

export default function LoginForm() {
    const [formData,setFormData]= useState({
        email: "",
        password: "",
    });
    const [errors, setErrors] =useState({});
    const [loading, setLoading] =useState(false);
    // handle input change

    const handleChange = (e) =>{
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    //  validation 
    const validate = ()=>{
        const newErrors = {};

        if (!formData.email){
            newErrors.email = "Email is required";

        }
        if (!formData.password){
            newErrors.password ="Password is required";
        }
        return newErrors;
    }
    
    // Submit
    const handleSubmit = async(e) => {
        e.preventDefault();

        const validationErrors = validate();
        setErrors(validationErrors);

        if (Object.keys(validationErrors).length === 0) {
            try {
                setLoading(true);

                //simulate API call
                await new Promise((resolve) => setTimeout(resolve, 1500));
                console.log("Login Data:", formData);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        }
    };
    return (
        <div className="max-w-md mx-auto mt-10">
            <Form onSubmit={handleSubmit}>
                <h2 className="text-2xl font-bold text-center">
                    Login
                </h2>
                <Input 
                label="Email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                error={errors.email}
                required                
                />
                <Input
                label="Password"
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                error={errors.password}
                required
                />
                <Button type="submit" variant="primary" disabled={loading}>
                    {loading ? "Loading in..." : "Login"}
                </Button>
            </Form>
        </div>
    );

}