import GaugeChart from "../+components/GaugeChart"; // مسیر رو مطابق پروژه تنظیم کن

type Props = {
    totalSurveys: number;
    averagePercent: number;
};

const GaugeCard: React.FC<Props> = ({ totalSurveys, averagePercent }) => {
    if (totalSurveys === 0) return null;
    return (
        <div className="bg-white rounded-xl shadow-md p-4 flex flex-col items-center">
            <GaugeChart
                width={300}
                height={160}
                needleWidthOverride={10}
                data={[
                    { name: "bad", value: 30, color: "#FF6B6B" },
                    { name: "mid", value: 40, color: "#FFD56B" },
                    { name: "good", value: 30, color: "#5FD0B8" },
                ]}
                value={(averagePercent / 100) * 100}
            />
            <div className="mt-4 text-center z-10">
                <div className="text-2xl font-semibold text-[#2D0A48]">{`${averagePercent} درصد در ${totalSurveys} نظرسنجی`}</div>
                <div className="text-sm text-[#8B8B8B]">میانگین کل امتیاز ها</div>
            </div>
        </div>
    );
};

export default GaugeCard;
