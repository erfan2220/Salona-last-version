import EmptyListIcon from "@new-ui/assets/empty-list.svg";
import { Plus } from "lucide-react";

type Props = { onCreate: () => void };

const EmptyState: React.FC<Props> = ({ onCreate }) => {
    return (
        <div className="mt-20 flex flex-col justify-evenly items-center">
            <img src={EmptyListIcon} alt="empty List Icon" />
            <p className="text-2xl font-[400] text-center opacity-60 my-8">لیست فرم نظرسنجی خالی می باشد</p>
            <button
                onClick={onCreate}
                className={`flex items-center justify-center gap-2 text-lg h-14 rounded-full w-[80%] text-white bg-gradient-to-t from-[#AA00FF] to-[#E6B4FF]`}
            >
                <Plus />
                ایجاد فرم نظرسنجی
            </button>
        </div>
    );
};

export default EmptyState;
