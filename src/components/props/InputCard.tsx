interface TextInputProps {
    label: string;
    type: "text" | "email" | "password" | "number";
    value?: string;
    onChange: React.ChangeEventHandler<HTMLInputElement>;
    placeholder: string;
    required: boolean
}


export default function InputCard({ label, type = "text", value, onChange, placeholder = "", required = false }: TextInputProps) {

    return (
        <div className="flex flex-col gap-1">
            <label htmlFor="" className="text-amber-400 mb-1.5- font-bold">
                {label} {required && <span className="text-red-600">*</span>}
            </label>

            <input
                type={type}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                required={required}
                className="p-2 w-full border border-amber-400 rounded-sm focus:outline-none focus:ring-1 focus:ring-amber-300"
                 />
        </div>
    )
}