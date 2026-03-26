import BackBtn from "@/components/BackBtn";

type Question = {
    id: number;
    title: string;
    choices?: string[];
};

type SurveyModalProps = {
    open: boolean;
    onClose: () => void;
    questions?: Question[];
};

const defaultQuestions: Question[] = [
    { id: 1, title: "کیفیت خدمات ارائه شده چقدر بود ؟" },
    {
        id: 2,
        title: "رفتار و برخورد آرایشگر چگونه بود ؟",
        choices: ["بسیار خوب", "خوب", "معمولی", "بد"],
    },
    { id: 3, title: "میزان تمیزی و بهداشت وسایل چقدر بود تا خط دوم برسد ؟" },
    { id: 4, title: "آیا وقت دهی به موقع انجام شد ؟" },
    { id: 5, title: "آرایشگر چقدر به سلیقه شما اهمیت داد ؟" },
    { id: 6, title: "رضایت شما از مدل نهایی چقدر بود ؟" },
    { id: 7, title: "رضایت شما از مدل نهایی چقدر بود ؟" },
    { id: 8, title: "رضایت شما از مدل نهایی چقدر بود ؟" },
    { id: 9, title: "رضایت شما از مدل نهایی چقدر بود ؟" },
];

export default function SurveyModal({ open, onClose, questions = defaultQuestions }: SurveyModalProps) {
    if (!open) return null;

    return (
        <div
            className="fixed inset-0 z-[99] flex items-center justify-center px-4 sm:px-6"
            aria-modal="true"
            role="dialog"
        >
            <div onClick={onClose} className="absolute inset-0 bg-black/40 backdrop-blur-sm" />

            <div
                dir="rtl"
                className="relative z-10 w-full max-w-md mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden"
                style={{ maxHeight: "88vh" }}
            >
                {/* header */}
                <BackBtn customCalss="absolute top-[10px] right-[10px]" onClick={onClose} />
                <div className="flex items-center justify-center py-4 relative">
                    <h3 className="text-gray-700 font-semibold">سوالات فرم شماره 1</h3>
                </div>

                <div className="px-4 pb-6">
                    <div className="h-[1px] bg-gray-100" />

                    <div className="overflow-y-auto mt-4 px-1" style={{ maxHeight: "44vh" }}></div>

                    {/* فرم انتخابی — کدی که شما فرستادید با کمی تغییر برای سازگاری */}
                    <div className="relative h-96 bg-white rounded-lg shadow-sm">
                        {/* top gradient (fixed relative to container) */}
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-0 top-0 h-10 z-10 bg-gradient-to-b from-white/95 to-transparent"
                        />

                        {/* bottom gradient (fixed relative to container) */}
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-0 bottom-0 h-10 z-10 bg-gradient-to-t from-white/95 to-transparent"
                        />

                        <div className="h-full overflow-auto" role="listbox" aria-label="لیست فرم سوالات">
                            <div className="space-y-4 pb-6 mr-2 mt-6">
                                {questions.map((q) => (
                                    <div key={q.id} className="relative">
                                        <div className="absolute -right-2 -top-3">
                                            <div className="w-8 h-8 rounded-full border-2 border-purple-400 flex items-center justify-center bg-white">
                                                <span className="text-sm text-purple-600 font-semibold">{q.id}</span>
                                            </div>
                                        </div>

                                        <div className="pl-3 pr-3">
                                            <div className="bg-white border border-gray-200 rounded-2xl p-3 shadow-sm">
                                                <p className="text-gray-700 text-right text-sm leading-relaxed">
                                                    {q.title}
                                                </p>

                                                {q.choices && (
                                                    <ul className="mt-3 mr-2 list-disc list-inside text-sm text-gray-600">
                                                        {q.choices.map((c, i) => (
                                                            <li key={i} className="py-0.5 text-right">
                                                                {c}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="px-4 pb-6">
                    <div className="flex flex-col gap-3">
                        <button
                            onClick={onClose}
                            className="w-full py-3 rounded-full border-2 border-purple-600 text-purple-700 font-medium bg-white"
                        >
                            بستن
                        </button>

                        <div className="w-full h-4 -mt-3 rounded-t-3xl bg-gradient-to-r from-transparent via-purple-200 to-transparent opacity-80" />
                    </div>
                </div>
            </div>
        </div>
    );
}
