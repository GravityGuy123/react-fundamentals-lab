type ButtonProps = {
    text: "Login" | "Signup" | "Forgot Password" | "Reset Password" | "Unspecified"
    type: "button" | "reset" | "submit"
}

export default function ButtonCard({type = "button", text = "Unspecified"}: ButtonProps) {
    let bgColor;
    
    if (text.trim().toLowerCase() === "login") {
        bgColor = "bg-blue-600"
    } else if (text.trim().toLowerCase() === "signup") {
        bgColor = "bg-red-600"
    } else if (text.trim().toLowerCase() === "forgot password") {
        bgColor = "bg-purple-600"
    } else {
        bgColor = "bg-green-600"
    }
    
    return (
        <section className={`flex ${bgColor} text-white text-xl items-center text-center justify-center m-4 p-4 rounded-2xl`}>
            <button type={type}>{text}</button>
        </section>
    )
}