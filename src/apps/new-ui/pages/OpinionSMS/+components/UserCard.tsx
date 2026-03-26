import { useState } from "react";
import tick from "@new-ui/assets/appointment/tick.svg";
import emptyTick from "@new-ui/assets/appointment/emptyTick.svg";
import { Eye } from "lucide-react";
import SurveyModal from "./SurveyModal";

interface Props {
    img: string | undefined;
    title: string;
    description: string | undefined;
    checked: boolean;
    questions?: any;
    onClick?: () => void;
    onView?: () => void;
}

const UserCard: React.FC<Props> = ({ img, title, questions, checked, description, onClick, onView }) => {
    const [showModal, setShowModal] = useState(false);

    return (
        <div
            className={`${
                checked ? "border-[1px] border-[#AA00FF] rounded-md" : "border-b-[1px] border-[#ddd9de]"
            } flex justify-between items-center p-2 m-2`}
            onClick={() => onClick && onClick()}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onClick && onClick();
                }
            }}
        >
            <div className="info flex">
                <img className="object-contain w-[50px] h-[50px]" src={img} alt={title + "-img"} />
                <div className="mr-4 mt-1">
                    <p className="text-base font-[500]">{title}</p>
                    <p
                        className={`${
                            checked ? "text-[#AA00FF] opacity-100 font-[500]" : ""
                        } text-xs mt-1 opacity-60 tracking-widest`}
                    >
                        {description}
                    </p>
                </div>
            </div>

            <div className="check flex justify-between">
                {title.includes("فرم") && (
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            onView && onView();
                            setShowModal(!showModal);
                        }}
                        className="flex items-center gap-[6px] px-2 ml-2 border-2 border-[#AA00FF] bg-white text-[#AA00FF] text-lg rounded-full"
                        type="button"
                    >
                        <Eye />
                        دیدن
                        <SurveyModal open={showModal} onClose={() => setShowModal(false)} questions={questions} />
                    </button>
                )}
                {checked ? <img src={tick} alt="tick" /> : <img src={emptyTick} alt="emptyTick" />}
            </div>
        </div>
    );
};

export default UserCard;
