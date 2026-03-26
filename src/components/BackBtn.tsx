import { useNavigate } from "react-router-dom";
import { XIcon } from "lucide-react";

const BackBtn = ({
    // label,
    onClick,
    customCalss,
}: {
    label?: string;
    onClick?: () => void;
    customCalss?:string
}) => {
    const navigate = useNavigate();
    return (
        <button
            className={`rounded-full bg-[#e1e1e1] text-[#999999] px-1.5 h-10 text-sm gap-2 flex items-center justify-center border shadow ${customCalss}`}
            onClick={() => {
                if (onClick) onClick();
                else navigate(-1);
            }}
        >
            {/* <span>{label ?? 'بازگشت'}</span> */}
            <XIcon className="size-7 rounded-full lg:size-7" />
        </button>
    );
};

export default BackBtn;
