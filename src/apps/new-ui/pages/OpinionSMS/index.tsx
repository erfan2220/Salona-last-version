import { useMemo, useState } from "react";
import { CustomerItem, FormItem, CreatedSurvey } from "./types";
import Header from "./+components/Header";
import SearchBar from "./+components/SearchBar";
import GaugeCard from "./+components/GaugeCard";
import EmptyState from "./+components/EmptyState";
import CreatedSurveyCard from "./+components/CreatedSurveyCard";
import CreatePanel from "./+components/CreatePanel";
import BottomActions from "./+components/BottomActions";
import profilePicture from "@new-ui/assets/Profile pic.png";
import waitingIcon from "@new-ui/assets/waiting-img.svg";
import "./OpinionSMS.css";

const opinionSMSListItemsTest: CustomerItem[] = [
    { id: 1, img: profilePicture, checked: false, title: "1 پریسا آذری", description: "09121234567" },
    { id: 2, img: profilePicture, checked: false, title: "2 پریسا آذری", description: "09121234567" },
    { id: 3, img: profilePicture, checked: false, title: "پریسا آذری", description: "09121234567" },
    { id: 4, img: profilePicture, checked: false, title: "پریسا آذری", description: "09121234567" },
    { id: 5, img: profilePicture, checked: false, title: "پریسا آذری", description: "09121234567" },
    { id: 6, img: profilePicture, checked: false, title: "پریسا آذری", description: "09121234567" },
    { id: 7, img: profilePicture, checked: false, title: "پریسا آذری", description: "09121234567" },
];

const opinionSMSFormsListItemsTest: FormItem[] = [
    {
        id: 1,
        img: waitingIcon,
        checked: false,
        title: "فرم شماره 1",
        description: "سوالات استاندارد",
        questions: [
            { id: 1, title: "رفتار و برخورد آرایشگر چگونه بود ؟", choices: ["بسیار خوب", "خوب", "معمولی", "بد"] },
            { id: 2, title: "میزان تمیزی و بهداشت وسایل چقدر بود تا خط دوم برسد ؟" },
            { id: 3, title: "آیا وقت دهی به موقع انجام شد ؟" },
        ],
    },
    { id: 2, img: waitingIcon, checked: false, title: "فرم شماره 2", description: "سوالات تخصصی ترمیم" },
    { id: 3, img: waitingIcon, checked: false, title: "فرم شماره 3", description: "سوالات تخصصی ترمیم" },
    { id: 4, img: waitingIcon, checked: false, title: "فرم شماره 4", description: "سوالات تخصصی ترمیم" },
];

const OpinionSMS: React.FC = () => {
    const [customers] = useState<CustomerItem[]>(opinionSMSListItemsTest);
    const [forms] = useState<FormItem[]>(opinionSMSFormsListItemsTest);

    // selection states
    const [selectedCustomerId, setSelectedCustomerId] = useState<number | null>(null);
    const [selectedFormId, setSelectedFormId] = useState<number | null>(null);
    const [isShowCreateList, setIsShowCreateList] = useState<boolean>(false);

    // created surveys
    const [createdSurveys, setCreatedSurveys] = useState<CreatedSurvey[]>([]);
    const [showCreatedPreviewId, setShowCreatedPreviewId] = useState<string | null>(null);

    // searches
    const [searchMain, setSearchMain] = useState<string>("");
    const [customerSearch, setCustomerSearch] = useState<string>("");

    const selectedCustomer = useMemo(
        () => customers.find((c) => c.id === selectedCustomerId) || null,
        [customers, selectedCustomerId]
    );
    const selectedForm = useMemo(() => forms.find((f) => f.id === selectedFormId) || null, [forms, selectedFormId]);

    const totalSurveys = createdSurveys.length;
    const averagePercent = 0; // placeholder

    const submitSurvey = () => {
        if (!(selectedCustomer && selectedForm)) return;

        const payload: CreatedSurvey = {
            id: `${Date.now()}`,
            customer: selectedCustomer,
            form: selectedForm,
            createdAt: new Date().toISOString(),
        };

        // reset selection and hide panel first
        setSelectedCustomerId(null);
        setSelectedFormId(null);
        setIsShowCreateList(false);

        setTimeout(() => {
            setCreatedSurveys((p) => [payload, ...p]);
            setShowCreatedPreviewId(payload.id);
        }, 0);
    };

    const handleDeleteCreatedSurvey = (id: string) => {
        setCreatedSurveys((p) => p.filter((s) => s.id !== id));
        if (showCreatedPreviewId === id) setShowCreatedPreviewId(null);
    };

    const handleShareCreatedSurvey = (s: CreatedSurvey) => {
        const text = `فرم نظرسنجی برای ${s.customer.title} - ${s.form.title}`;
        if ((navigator as any).share) {
            (navigator as any).share({ title: "فرم نظرسنجی", text }).catch(() => {});
        } else {
            console.log("share:", text);
        }
    };

    const filteredCreatedSurveys = useMemo(() => {
        const t = searchMain.trim();
        if (!t) return createdSurveys;
        return createdSurveys.filter(
            (s) =>
                s.form.title.includes(t) ||
                s.form.description?.includes(t) ||
                s.customer.title.includes(t) ||
                s.customer.description?.includes(t)
        );
    }, [createdSurveys, searchMain]);

    return (
        <>
            <Header />
            {/* Gauge + Main Search */}
            {!isShowCreateList && totalSurveys > 0 && (
                <div className="max-w-2xl mx-auto px-4">
                    <GaugeCard totalSurveys={totalSurveys} averagePercent={averagePercent} />
                    <SearchBar value={searchMain} onChange={setSearchMain} />
                </div>
            )}

            {/* Created Surveys */}
            {!isShowCreateList && filteredCreatedSurveys.length > 0 ? (
                <div className="pb-[6.5rem]">
                    {filteredCreatedSurveys.map((s) => (
                        <div className="max-w-2xl mx-auto px-4 mt-6 space-y-4">
                            <CreatedSurveyCard
                                key={s.id}
                                survey={s}
                                isPreview={showCreatedPreviewId === s.id}
                                onDelete={handleDeleteCreatedSurvey}
                                onShare={handleShareCreatedSurvey}
                            />
                        </div>
                    ))}
                </div>
            ) : (
                !isShowCreateList && <EmptyState onCreate={() => setIsShowCreateList(true)} />
            )}

            {/* Create panel */}
            {isShowCreateList && (
                <CreatePanel
                    customers={customers}
                    forms={forms}
                    selectedCustomerId={selectedCustomerId}
                    selectedFormId={selectedFormId}
                    onSelectCustomer={(id) => setSelectedCustomerId((p) => (p === id ? null : id))}
                    onSelectForm={(id) => setSelectedFormId((p) => (p === id ? null : id))}
                    onCancel={() => {
                        setIsShowCreateList(false);
                        setSelectedCustomerId(null);
                        setSelectedFormId(null);
                    }}
                    onSubmit={submitSurvey}
                    customerSearch={customerSearch}
                    setCustomerSearch={setCustomerSearch}
                />
            )}

            {/* Bottom actions */}
            {filteredCreatedSurveys.length != 0 && (
                <BottomActions
                    onCreate={() => setIsShowCreateList(true)}
                    onClose={() => console.log("close")}
                    hidden={isShowCreateList}
                />
            )}
        </>
    );
};

export default OpinionSMS;
