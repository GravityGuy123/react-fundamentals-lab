interface ButtonCard2Props {
    type?: "button" | "submit" | "reset";
    text?: string;
    textColor?: string;
    bgColor: string;
    hoverBgColor: string;
    onClick: React.MouseEventHandler<HTMLButtonElement>;
}

export default function ButtonCard2({ type = "button", text = "Click me", textColor = "text-white", bgColor = "bg-indigo-600", hoverBgColor = "bg-indigo-500", onClick }: ButtonCard2Props) {

    return (
        <button
            type={type}
            onClick={onClick}
            className={`w-full py-2.5 ${bgColor} ${hoverBgColor} ${textColor} text-xl rounded-xl cursor-pointer hover:opacity-90 transition-opacity duration-300`}
        >
            {text}
        </button>
    )
}