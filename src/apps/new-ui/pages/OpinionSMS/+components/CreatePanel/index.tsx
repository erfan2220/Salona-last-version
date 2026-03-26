import { useMemo } from "react";
import { CustomerItem, FormItem } from "../../types";
import UserCard from "../UserCard";
import searchIcon from "@new-ui/assets/PurchaseSubscription/Search.svg";
import microphoneIcon from "@new-ui/assets/PurchaseSubscription/microphone.svg";
import arrowWhiteIcon from "@new-ui/assets/smsKade/ArrowWhite.svg";
import arrowGrayIcon from "@new-ui/assets/smsKade/ArrowGray.svg";

type Props = {
    customers: CustomerItem[];
    forms: FormItem[];
    selectedCustomerId: number | null;
    selectedFormId: number | null;
    onSelectCustomer: (id: number) => void;
    onSelectForm: (id: number) => void;
    onCancel: () => void;
    onSubmit: () => void;
    customerSearch: string;
    setCustomerSearch: (s: string) => void;
};

const CreatePanel: React.FC<Props> = ({
    customers,
    forms,
    selectedCustomerId,
    selectedFormId,
    onSelectCustomer,
    onSelectForm,
    onCancel,
    onSubmit,
    customerSearch,
    setCustomerSearch,
}) => {
    const filteredCustomers = useMemo(() => {
        const term = customerSearch.trim();
        if (!term) return customers;
        return customers.filter((c) => c.title.includes(term) || c.description?.includes(term));
    }, [customers, customerSearch]);

    const canAdd = !!(selectedCustomerId && selectedFormId);

    return (
        <>
            <div className="relative border-t-2 border-[#0000001A] mt-10">
                <span className="absolute right-3 top-0 transform -translate-y-1/2 bg-white px-2 text-sm font-semibold text-[#2D0A48]">
                    انتخاب مشتری
                </span>
                <div className="relative my-6 mx-auto w-[95%]">
                    <img src={searchIcon} alt="search icon" className="w-[22px] h-[22px] absolute right-2 top-2" />
                    <img
                        src={microphoneIcon}
                        alt="microphone icon"
                        className="w-[22px] h-[22px] absolute left-2 top-2 "
                    />
                    <input
                        value={customerSearch}
                        onChange={(e) => setCustomerSearch(e.target.value)}
                        className="w-full bg-[#7878801F] py-2 rounded-full px-10"
                        placeholder="جستجو"
                    />
                </div>

                <div className="mb-4 relative h-56 bg-white rounded-lg shadow-sm">
                    <div
                        aria-hidden
                        className="pointer-events-none absolute inset-x-0 top-0 h-10 z-10 bg-gradient-to-b from-white/95 to-transparent"
                    />
                    <div
                        aria-hidden
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-10 z-10 bg-gradient-to-t from-white/95 to-transparent"
                    />
                    <div className="h-full overflow-auto" role="listbox" aria-label="لیست کاربران">
                        {filteredCustomers.map((user) => (
                            <UserCard
                                key={user.id}
                                img={user.img}
                                checked={selectedCustomerId === user.id}
                                title={user.title}
                                description={user.description}
                                onClick={() => onSelectCustomer(user.id)}
                            />
                        ))}
                    </div>
                </div>
            </div>

            <div className="relative border-t-2 border-[#0000001A] pt-4 mt-10">
                <span className="absolute right-3 top-0 transform -translate-y-1/2 bg-white px-2 text-sm font-semibold text-[#2D0A48]">
                    انتخاب فرم سوالات
                </span>

                <div className="mb-4 relative h-60 bg-white rounded-lg shadow-sm">
                    <div
                        aria-hidden
                        className="pointer-events-none absolute inset-x-0 top-0 h-10 z-10 bg-gradient-to-b from-white/95 to-transparent"
                    />
                    <div
                        aria-hidden
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-10 z-10 bg-gradient-to-t from-white/95 to-transparent"
                    />
                    <div className="h-full overflow-auto" role="listbox" aria-label="لیست فرم سوالات">
                        {forms.map((form) => (
                            <UserCard
                                key={form.id}
                                img={form.img}
                                checked={selectedFormId === form.id}
                                title={form.title}
                                questions={form.questions}
                                description={form.description}
                                onClick={() => onSelectForm(form.id)}
                                onView={() => {}}
                            />
                        ))}
                    </div>
                </div>
            </div>

            <div className="w-full flex gap-4 items-center fixed bottom-10 mx-auto max-w-2xl px-4 z-30 ">
                <button
                    onClick={onCancel}
                    className="border-2 border-[#C73A3A] bg-white text-[#C73A3A] text-lg h-14 rounded-full w-2/5"
                >
                    انصراف
                </button>
                <button
                    disabled={!canAdd}
                    onClick={onSubmit}
                    className={`flex items-center justify-center gap-2 text-lg h-14 rounded-full w-3/5  ${
                        canAdd
                            ? "text-white bg-gradient-to-t from-[#AA00FF] to-[#E6B4FF]"
                            : "text-[#999999] bg-white border-2 border-[#999999]"
                    }`}
                >
                    ثبت فرم نظرسنجی
                    {canAdd ? (
                        <img src={arrowWhiteIcon} alt="arrow icon" />
                    ) : (
                        <img src={arrowGrayIcon} alt="arrow icon" />
                    )}
                </button>
            </div>
        </>
    );
};

export default CreatePanel;
