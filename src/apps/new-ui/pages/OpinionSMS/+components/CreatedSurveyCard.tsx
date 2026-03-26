import { CreatedSurvey } from "../types"; // مسیر را تنظیم کن
import GroupListIcon from "@new-ui/assets/GroupListIcon.jpg";
import FormIcon from "@new-ui/assets/waiting-img.svg";
import { Share2, X } from "lucide-react";

type Props = {
    survey: CreatedSurvey;
    isPreview?: boolean;
    onDelete: (id: string) => void;
    onShare: (s: CreatedSurvey) => void;
};

const CreatedSurveyCard: React.FC<Props> = ({ survey, isPreview, onDelete, onShare }) => {
    const createdAtText = new Date(survey.createdAt).toLocaleDateString("fa-IR", {
        year: "numeric",
        month: "short",
        day: "numeric",
    });

    return (
        <div
            className={`bg-white rounded-xl shadow-md p-4 flex flex-col transition-transform ${
                isPreview ? "ring-2 ring-[#AA00FF]/30" : ""
            }`}
        >
            <div className="flex items-start gap-3 flex-wrap">
                <div className="flex w-full justify-between">
                    <div className="flex flex-col">
                        <div className="flex">
                            <img className="ml-2 object-contain" src={GroupListIcon} alt="GroupListIcon" />
                            <div className="text-lg font-semibold text-[#2D0A48]">{survey.form.title}</div>
                        </div>
                        <div className="text-sm my-2 text-[#AA00FF]/90 font-semibold">در انتظار پاسخ</div>
                        <div className="text-xs text-[#8B8B8B]">تاریخ ایجاد: {createdAtText}</div>
                    </div>

                    <img src={FormIcon} alt="form-img" className="w-20 h-full rounded-lg object-contain" />
                </div>

                {/* user card */}
                        <div className="flex">
                            <img
                                className="object-contain w-[50px] h-[50px]"
                                src={survey.customer.img}
                                alt={survey.customer.title + "-img"}
                            />
                            <div className="mr-4 mt-1">
                                <p className="text-base font-[500]">{survey.customer.title}</p>
                                <p className="text-xs mt-1 opacity-60 tracking-widest">{survey.customer.description}</p>
                            </div>
                        </div>

                {/* action buttons */}
                <div className="flex w-full items-center gap-3 mt-4">
                    <button
                        onClick={() => onShare(survey)}
                        className="w-[60%] justify-center px-4 py-2 rounded-full border-[1px] border-[#AA00FF] text-[#AA00FF] flex items-center gap-2"
                    >
                        <Share2 />
                        اشتراک گذاری
                    </button>
                    <button
                        onClick={() => onDelete(survey.id)}
                        className="w-[40%] justify-center px-4 py-2 rounded-full border-[1px] border-[#C73A3A] text-[#C73A3A] flex items-center gap-2"
                    >
                        <X />
                        حذف
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CreatedSurveyCard;
