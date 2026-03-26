import { useEffect, useState } from "react";
import ToggleButton from "../../components/AppointmentComponents/ToggleButton";
import Buttons from "../../components/AppointmentComponents/Buttons";
import { useGetAllAppointments, useUpsertAppointment } from "../../services/Appointment";
import { IAppointment } from "@/apps/appointment/utils/types";
import { Alert } from "@/components/ui/alert-dialog";
import { useNavigate } from "react-router-dom";

const AdvancedTurnSend = () => {
    const navigate = useNavigate();
    const [maxLengthMe, setMaxLengthMe] = useState(0);
    const [maxLengthCustomer, setMaxLengthCustomer] = useState(0);
    const [sendSMS, setSendSMS] = useState(() => {
        const saved = localStorage.getItem("sendSMS");
        return saved ? JSON.parse(saved) : false;
    });

    const [reminderSMS, setReminderSMS] = useState(() => {
        const saved = localStorage.getItem("reminderSMS");
        return saved ? JSON.parse(saved) : false;
    });

    const [reminderRepairSMS, setReminderRepairSMS] = useState(() => {
        const saved = localStorage.getItem("reminderRepairSMS");
        return saved ? JSON.parse(saved) : false;
    });

    const [opinionSMS, setOpinionSMS] = useState(() => {
        const saved = localStorage.getItem("opinionSMS");
        return saved ? JSON.parse(saved) : false;
    });

    const [factorSMS, setFactorSMS] = useState(() => {
        const saved = localStorage.getItem("factorSMS");
        return saved ? JSON.parse(saved) : false;
    });

    const [explainMe, setExplainMe] = useState(() => {
        const saved = localStorage.getItem("explainMe");
        return saved ? JSON.parse(saved) : "";
    });

    const [explainCustomer, setExplainCustomer] = useState(() => {
        const saved = localStorage.getItem("explainCustomer");
        return saved ? JSON.parse(saved) : "";
    });

    useEffect(() => {
        localStorage.setItem("sendSMS", JSON.stringify(sendSMS));
        localStorage.setItem("reminderSMS", JSON.stringify(reminderSMS));
        localStorage.setItem("reminderRepairSMS", JSON.stringify(reminderRepairSMS));
        localStorage.setItem("opinionSMS", JSON.stringify(opinionSMS));
        localStorage.setItem("factorSMS", JSON.stringify(factorSMS));
        localStorage.setItem("explainMe", JSON.stringify(explainMe));
        localStorage.setItem("explainCustomer", JSON.stringify(explainCustomer));
    }, [sendSMS, reminderSMS, reminderRepairSMS, opinionSMS, factorSMS, explainMe, explainCustomer]);

    const [btnTrigger, setBtnTrigger] = useState(true);

    useEffect(() => {
        const checkLocalStorage = () => {
            const hasName = localStorage.getItem("selectedName")?.trim() !== "";
            const hasCost = localStorage.getItem("serviceCost")?.trim() !== "";
            const hasTitle = localStorage.getItem("serviceTitle")?.trim() !== "";
            const hasTime = localStorage.getItem("appointmentTime")?.trim() !== "";
            const hasDate = localStorage.getItem("appointmentDate")?.trim() !== "";

            setBtnTrigger(!(hasName && hasCost && hasTitle && hasTime && hasDate));
        };

        checkLocalStorage();

        const intervalId = setInterval(checkLocalStorage, 500);

        return () => {
            clearInterval(intervalId);
        };
    }, []);

    const toEnglishNumbers = (str: string) => {
        const persianNumbers = "۰۱۲۳۴۵۶۷۸۹";
        return str.replace(/[۰-۹]/g, (w) => persianNumbers.indexOf(w).toString());
    };

    // ====================================
    const selectedName = localStorage.getItem("selectedName");
    const selectedPhoneNumber = localStorage.getItem("selectedPhoneNumber");
    const selectedSlideTitle = localStorage.getItem("serviceTitle");
    const selectedCost = localStorage.getItem("serviceCost");
    const selectedDate = toEnglishNumbers(localStorage.getItem("appointmentDate") || "");
    const selectedTime = localStorage.getItem("appointmentTime");
    const selectedSendSMS = JSON.parse(localStorage.getItem("sendSMS") || "false");
    const selectedReminderSMS = JSON.parse(localStorage.getItem("reminderSMS") || "false");
    const selectedReminderRepairSMS = JSON.parse(localStorage.getItem("reminderRepairSMS") || "false");

    // ==============================
    const { mutate: upsertAppointment } = useUpsertAppointment();
    const prepareAppointmentData = (): IAppointment => {
        return {
            name: selectedName || "",
            phone_number: selectedPhoneNumber || "",
            date: selectedDate || "",
            time: selectedTime || "",
            description: selectedCost || "",
            service: selectedSlideTitle || "",
            Done: false,
            send_reminder_sms: selectedReminderSMS || false,
            send_reminder_sms_pattern: null,
            repair_reminder_days: null,
            send_repair_sms: selectedReminderRepairSMS || false,
            repair_sms_pattern: null,
            send_sms: selectedSendSMS || false,
            pattern: null,
            sms_card_link: null,
            send_sms_after_edit: false,
            pattern_after_edit: null,
        };
    };

    const { data: appointmentsData } = useGetAllAppointments();

    const checkDuplicateAppointment = (): boolean => {
        return !!appointmentsData?.appointments?.find((apt) => apt.date === selectedDate && apt.time === selectedTime);
    };

    const createOpinionSMS = (): void => {
        navigate("/opinion-sms")
    };

    const handleClick = () => {
        console.log("ارسال اطلاعات...");

        if (
            !selectedName ||
            !selectedPhoneNumber ||
            !selectedSlideTitle ||
            !selectedCost ||
            !selectedTime ||
            !selectedDate
        ) {
            Alert.fire({
                text: "لطفا نام مشتری، شماره تلفن و سرویس را انتخاب کنید",
                icon: "warning",
            });
            return;
        }

        const appointmentData = prepareAppointmentData();
        const isDuplicate = checkDuplicateAppointment();

        if (isDuplicate) {
            Alert.fire({
                text: `در تاریخ ${selectedDate?.replace(
                    /-/g,
                    "/"
                )}، ساعت ${selectedTime} نوبت وجود دارد. آیا می‌خواهید ادامه دهید؟`,
                icon: "warning",
                showCancelButton: true,
                confirmButtonText: "بله",
                cancelButtonText: "خیر",
            }).then((result) => {
                if (result.isConfirmed) {
                    upsertAppointment(appointmentData);
                }
            });
        } else {
            upsertAppointment(appointmentData);
        }
    };

    return (
        <div className="w-full max-w-2xl px-4 space-y-4">
            <ToggleButton booleanState={sendSMS} label="ارسال پیامک ثبت نوبت" onclick={() => setSendSMS(!sendSMS)} />

            <ToggleButton
                booleanState={reminderSMS}
                label="ارسال پیامک یادآوری"
                onclick={() => setReminderSMS(!reminderSMS)}
            />
            {/* ======================== */}
            <div className="flex flex-col gap-4 mt-6 bg-[#00000005] py-4">
                <ToggleButton
                    booleanState={reminderRepairSMS}
                    label="ارسال پیامک یادآوری ترمیم"
                    onclick={() => setReminderRepairSMS(!reminderRepairSMS)}
                />
                <p className="text-[#2D0A48] text-sm mb-4">شما میتوانید هم اکنون این قابلیت را خریداری نمایید</p>
                <div className="flex gap-4 w-full">
                    <button className="w-full rounded-full py-2 border-2 border-[#AA00FF] bg-white text-[#AA00FF] text-sm hover:text-white font-semibold hover:bg-[#AA00FF] hover:border-[#78787833] ">
                        خرید اشتراک ترمیم
                    </button>
                    <button className="px-3.5 rounded-full py-1 border-2 border-[#AA00FF] bg-white text-[#AA00FF] text-xl hover:text-white font-semibold hover:bg-[#AA00FF] hover:border-[#78787833]">
                        ؟
                    </button>
                </div>
            </div>

            {/* ======================== */}
            <div className="flex flex-col gap-4 mt-6 bg-[#00000005] py-4">
                <ToggleButton
                    booleanState={opinionSMS}
                    label="ارسال پیامک نظر سنجی"
                    onclick={() => setOpinionSMS(!opinionSMS)}
                />
                <p className="text-[#2D0A48] text-sm mb-4">شما میتوانید هم اکنون این قابلیت را خریداری نمایید</p>
                <div className="flex gap-4 w-full">
                    <button
                        onClick={opinionSMS ? createOpinionSMS : () => {}}
                        className="w-full rounded-full py-2 border-2 border-[#AA00FF] bg-white text-[#AA00FF] text-sm hover:text-white font-semibold hover:bg-[#AA00FF] hover:border-[#78787833] "
                    >
                        {opinionSMS ? "ثبت فرم نظرسنجی" : "خرید اشتراک نظرسنجی"}
                    </button>
                    <button className="px-3.5 rounded-full py-1 border-2 border-[#AA00FF] bg-white text-[#AA00FF] text-xl hover:text-white font-semibold hover:bg-[#AA00FF] hover:border-[#78787833]">
                        ؟
                    </button>
                </div>
            </div>
            {/* ======================== */}
            <div className="flex flex-col gap-4 mt-6 bg-[#00000005] py-4">
                <ToggleButton
                    booleanState={factorSMS}
                    label="ارسال پیامک فکتور"
                    onclick={() => setFactorSMS(!factorSMS)}
                />
                <p className="text-[#2D0A48] text-sm mb-4">شما میتوانید هم اکنون این قابلیت را خریداری نمایید</p>
                <div className="flex gap-4 w-full">
                    <button className="w-full rounded-full py-2 border-2 border-[#AA00FF] bg-white text-[#AA00FF] text-sm hover:text-white font-semibold hover:bg-[#AA00FF] hover:border-[#78787833] ">
                        خرید اشتراک فاکتور
                    </button>
                    <button className="px-3.5 rounded-full py-1 border-2 border-[#AA00FF] bg-white text-[#AA00FF] text-xl hover:text-white font-semibold hover:bg-[#AA00FF] hover:border-[#78787833]">
                        ؟
                    </button>
                </div>
            </div>
            {/* ======================== */}

            <div>
                <p className="text-[#2D0A48] text-sm mb-2">توضیحات برای ارسال به مشتری (اختیاری)</p>
                <textarea
                    className="w-full p-2 text-sm bg-white border-2 overflow-hidden border-[#999999] rounded-[8px]"
                    rows={4}
                    value={explainCustomer}
                    maxLength={200}
                    onChange={(e) => {
                        setExplainCustomer(e.target.value);
                        setMaxLengthCustomer(explainCustomer.length);
                    }}
                    placeholder="توضیحات برای مشتری را وارد نمایید"
                />
                <div className="text-red-600 text-xs flex">
                    {maxLengthCustomer > 200 && <p>تعداد حروف وارد شده {maxLengthCustomer} می‌باشد.</p>}
                    <p className="text-[#000000E5]">(تعداد حروف مجاز 200 عدد می‌باشد)</p>
                </div>
            </div>

            <div>
                <p className="text-[#2D0A48] text-sm mb-2">توضیحات برای خودم (اختیاری)</p>
                <textarea
                    className="w-full p-2 text-sm bg-white border-2 overflow-hidden border-[#999999] rounded-[8px]"
                    rows={4}
                    value={explainMe}
                    maxLength={200}
                    onChange={(e) => {
                        setExplainMe(e.target.value);
                        setMaxLengthMe(explainMe.length);
                    }}
                    placeholder="توضیحات برای خود را وارد نمایید"
                />
                <div className="text-red-600 text-xs flex">
                    {maxLengthMe > 200 && <p>تعداد حروف وارد شده {maxLengthMe} می‌باشد.</p>}
                    <p className="text-[#000000E5]">(تعداد حروف مجاز 200 عدد می‌باشد)</p>
                </div>
            </div>

            {/* ============================ */}
            <Buttons onclick={handleClick} disable={btnTrigger} completed={false} />
        </div>
    );
};

export default AdvancedTurnSend;
