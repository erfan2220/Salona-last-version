import React, { useEffect, useState } from "react";
import FrameIcon from "@new-ui/assets/Frame.svg";
import Frame2Icon from "@new-ui/assets/Frame2.svg";
import LockIcon from "@new-ui/assets/lock.svg";
import TaksIcon from "@new-ui/assets/taks.svg";
import FactorIcon from "@new-ui/assets/factor.svg";
import ChartIcon from "@new-ui/assets/chart.svg";
import ExelIcon from "@new-ui/assets/exel.svg";
import ListIcon from "@new-ui/assets/list.svg";
import UnionIcon from "@new-ui/assets/Union.svg";
import { useNavigate } from "react-router-dom";
import { IRangeDates } from "@/apps/appointment/utils/types";
import { useForm } from "react-hook-form";
import { DateTimeInput } from "@/components/DateTimeInput";
import moment from "jalali-moment";

const ReportActionsList = [
    {
        id: 1,
        icon: FrameIcon,
        title: "درآمد ها",
        disabled: false,
    },
    {
        id: 2,
        icon: Frame2Icon,
        title: "هزینه ها",
        disabled: false,
    },
    {
        id: 3,
        icon: FactorIcon,
        title: "صورتحساب",
        disabled: false,
    },
    {
        id: 4,
        icon: TaksIcon,
        title: "مالیات",
        disabled: false,
    },
    {
        id: 5,
        icon: LockIcon,
        title: "حقوق",
        disabled: true,
    },
];

const ReportActionsTypeList = [
    {
        id: 1,
        icon: ChartIcon,
        title: "نمودار",
        disabled: false,
    },
    {
        id: 2,
        icon: ExelIcon,
        title: "اکسل",
        disabled: false,
    },
    {
        id: 3,
        icon: ListIcon,
        title: "لیست",
        disabled: false,
    },
    {
        id: 4,
        icon: LockIcon,
        title: "حقوق",
        disabled: true,
    },
];

const ReportDateRangeList = [
    {
        id: 1,
        range: "1",
        title: "سال",
        disabled: false,
    },
    {
        id: 2,
        range: "1",
        title: "ماه",
        disabled: false,
    },
    {
        id: 3,
        icon: UnionIcon,
        title: "بازه",
        disabled: false,
    },
    {
        id: 4,
        icon: LockIcon,
        title: "قفل",
        disabled: true,
    },
];

interface CardProps {
    customList: Array<any>;
    customState?: any;
    fallback: Function;
    customCardSize?: string;
    customIconSize?: number | string;
}

const Card: React.FC<CardProps> = ({
    customList,
    customState,
    fallback,
    customCardSize = "110px",
    customIconSize = 44,
}) => {
    return (
        <>
            {customList.map((item) => (
                <div
                    onClick={() => fallback(item.id)}
                    key={item.id}
                    className={`cursor-pointer w-[${customCardSize}] h-[${customCardSize}] flex-col rounded-xl border-2 flex items-center justify-center text-lg font-semibold
                      ${
                          item.disabled
                              ? "pointer-events-none border-[#F7EEFF] text-[#2D0A48]"
                              : customState === item.id &&
                                "border-[#AA00FF66] bg-gradient-to-b from-[#F7EEFF] to-white text-[#AA00FF]"
                      }
                    `}
                >
                    {item.icon ? (
                        <img
                            className="h-[55%]"
                            src={item.disabled ? LockIcon : item.icon}
                            alt={item.title}
                            width={customIconSize}
                            style={
                                customState === item.id && item.title === "بازه"
                                    ? {
                                          filter: "invert(40%) sepia(80%) saturate(7315%) hue-rotate(270deg) brightness(96%) contrast(108%)",
                                      }
                                    : undefined
                            }
                        />
                    ) : (
                        <span className="text-2xl">{item.range}</span>
                    )}
                    <p className="text-nowrap contents h-[45%]">{item.title}</p>
                </div>
            ))}
        </>
    );
};

const Accounting: React.FC = () => {
    const navigate = useNavigate();
    const [reportActions, setReportActions] = useState<number | null>(null);
    const [reportActionsType, setReportActionsType] = useState<number | null>(null);
    const [reportDateRange, setReportDateRange] = useState<number | null>(1);
    const [isShowDateRange, setIsShowDateRange] = useState<boolean>(false);

    const { control, } = useForm<IRangeDates>({
        defaultValues: {
            startDate: "",
            endDate: "",
        },
    });

    useEffect(() => {}, [reportActions, reportActionsType, reportDateRange]);

    const btnTrigger = reportActions && reportActionsType && reportDateRange;

    const handleSelectReportActions = (id: number) => {
        setReportActions(id);
    };

    const handleSelectReportActionsType = (id: number) => {
        setReportActionsType(id);
    };

    const handleSelectReportDateRange = (id: number) => {
        setReportDateRange(id);
        if (id === 3) setIsShowDateRange(true);
    };

    // const [selectedDates, setSelectedDates] = useState<IRangeDates | undefined>(undefined);

    return (
        <div className="pt-5">
            {/* =====report actions======= */}
            <div className="flex flex-wrap justify-start mx-2.5 gap-[1rem]">
                <Card customList={ReportActionsList} customState={reportActions} fallback={handleSelectReportActions} />
            </div>

            {/* =====report types======= */}
            <div className="relative border-y-2 border-[#0000001A] mt-10">
                <span className="absolute right-3 top-0 transform -translate-y-1/2 bg-white px-2 text-sm font-semibold text-[#2D0A48]">
                    نوع گزارش
                </span>

                <div className="flex flex-wrap justify-start mx-2.5 my-8 gap-[1rem]">
                    <Card
                        customList={ReportActionsTypeList}
                        customState={reportActionsType}
                        fallback={handleSelectReportActionsType}
                    />
                </div>
            </div>

            {/* =====date range======= */}
            <div className="relative border-y-2 border-[#0000001A] mt-10 mb-28">
                <span className="absolute right-3 top-0 transform -translate-y-1/2 bg-white px-2 text-sm font-semibold text-[#2D0A48]">
                    زمان
                </span>

                <div className="flex flex-wrap justify-start mx-2.5 my-8 gap-[1rem]">
                    <Card
                        customList={ReportDateRangeList}
                        customCardSize="78px"
                        customIconSize={33}
                        customState={reportDateRange}
                        fallback={handleSelectReportDateRange}
                    />
                </div>

                {isShowDateRange && (
                    <div className="mx-4 mb-8">
                        {/* <RangeDateSelector setDates={setSelectedDates} /> */}
                        <DateTimeInput
                            label="تاریخ شروع"
                            required
                            name="startDate"
                            type="date"
                            output="persianDate"
                            control={control}
                            rules={{ required: true }}
                            mobileMode
                        />
                        <DateTimeInput
                            label="تاریخ پایان"
                            required
                            name="endDate"
                            type="date"
                            output="persianDate"
                            control={control}
                            rules={{
                                required: true,
                                validate: (v, formValues) => {
                                    const jalaliDate1 = moment(v, "jYYYY-jMM-jDD");
                                    const jalaliDate2 = moment(formValues.startDate, "jYYYY-jMM-jDD");
                                    const isDate1AfterDate2 = jalaliDate1.isAfter(jalaliDate2);
                                    const isDate1SameDate2 = jalaliDate1.isSame(jalaliDate2);
                                    if (isDate1AfterDate2 || isDate1SameDate2) return true;
                                    return "تاریخ پایان باید بعد از تاریخ شروع باشد.";
                                },
                            }}
                            mobileMode
                        />
                    </div>
                )}
            </div>

            {/* =======buttons========= */}
            <div className="w-full flex gap-4 items-center fixed bottom-10 mx-auto max-w-2xl px-4 z-30 ">
                <button
                    onClick={() => navigate("/explore")}
                    disabled={!btnTrigger}
                    className={`flex items-center justify-center gap-2 text-lg h-14 rounded-full w-full ${
                        btnTrigger
                            ? "text-white bg-gradient-to-t from-[#AA00FF] to-[#E6B4FF]"
                            : "text-[#999999] bg-white border-2 border-[#999999]"
                    }`}
                >
                    محاسبه
                </button>
            </div>
        </div>
    );
};

export default Accounting;
