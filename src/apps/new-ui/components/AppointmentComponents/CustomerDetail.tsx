import {
  useDeleteAppointment,
  useGetAppointmentById,
  useToggleAppointment,
  // useUpsertAppointment,
} from "../../services/Appointment";
import profilePhoto from "../../assets/appointment/avatar.svg";
import doneIcon from "../../assets/appointment/doneApp.svg";
import cancelIcon from "../../assets/appointment/cancelApp.svg";
import callIcon from "../../assets/appointment/callIcon.svg";
import editIcon from "../../assets/appointment/editApp.svg";
import ServiceEditCustomer from "./ServiceEditCustomer";
import { useGetCustomerAppointments } from "../../services/Customer";
import { useState } from "react";
import { Alert } from "@/components/ui/alert-dialog";
import { useQueryClient } from "@tanstack/react-query";
import { appointmentQueryKeys } from "@/apps/appointment/utils/queryKeys";
// import { IAppointment } from "@/apps/appointment/utils/types";

type Props = {
  id: number;
  onclick: () => void;
};

const CustomerDetail: React.FC<Props> = ({ id, onclick }) => {
  const [isDoneOpen, setIsDoneOpen] = useState(false);
  const [isCancelOpen, setIsCancelOpen] = useState(false);
  const [enable, setEnable] = useState(false);
  const queryClient = useQueryClient();
  // const [doneAppointmentEdit, setDoneAppointmentEdit] =
  //   useState<boolean>(false);

  const { mutate: deleteAppointment } = useDeleteAppointment();
  const { data, isLoading, isError } = useGetAppointmentById(id);
  const {
    data: appointments,
    isLoading: isLoadingAppointments,
    isError: isErrorAppointments,
  } = useGetCustomerAppointments(
    data?.phone_number ? String(data.phone_number) : undefined
  );
  // const { mutate: upsertAppointment } = useUpsertAppointment();
  const toggleMutation = useToggleAppointment();

  // useEffect(() => {
  //   localStorage.setItem("doneAppointmentEdit", doneAppointmentEdit.toString());
  // }, [doneAppointmentEdit]);

  if (isLoading) return <p>در حال بارگذاری...</p>;
  if (isError) return <p>خطایی رخ داد</p>;

  if (!data) return <p>نوبتی پیدا نشد</p>;

  if (isLoadingAppointments) return <p>در حال بارگذاری...</p>;
  if (isErrorAppointments) return <p>خطایی رخ داد</p>;

  if (!appointments) return <p>نوبتی برای مشتری ثبت نشده است. </p>;

  const allAppointments = appointments.length;
  const doneAppointments = appointments.filter((app) => app.Done).length;
  const notDoneAppointments = appointments.filter((app) => !app.Done).length;

  // const handleEditDone = () => {
  //   if (!data) return;
  //   setDoneAppointmentEdit(!doneAppointmentEdit);

  //   const serviceTitleEdit =
  //     localStorage.getItem("serviceTitleEdit") || data.service || "";
  //   const doneAppEdit =
  //     localStorage.getItem("doneAppointmentEdit") || data.Done || "";

  //   const updatedAppointment: IAppointment = {
  //     ...data,
  //     id: data.id,
  //     Done: Boolean(doneAppEdit),
  //     service: serviceTitleEdit,
  //     send_sms: false,
  //     send_sms_after_edit: false,
  //     send_reminder_sms: false,
  //     send_repair_sms: false,
  //     send_reminder_sms_pattern: null,
  //     repair_reminder_days: null,
  //     repair_sms_pattern: null,
  //     name: data.name,
  //     phone_number: data.phone_number,
  //     date: data.date,
  //     time: data.time,
  //     description: data.description || "",
  //     pattern: null,
  //     sms_card_link: null,
  //     pattern_after_edit: null,
  //   };

  //   upsertAppointment(updatedAppointment, {
  //     onSuccess: () => {
  //       setIsDoneOpen(false);
  //       Alert.fire({
  //         text: "وضعیت نوبت با موفقیت به 'انجام شد' تغییر یافت",
  //         icon: "success",
  //       });
  //     },
  //     onError: (error) => {
  //       console.error("Error updating appointment:", error);
  //       Alert.fire({
  //         text: "خطا در تغییر وضعیت نوبت",
  //         icon: "error",
  //       });
  //     },
  //   });
  // };

  return (
    <div>
      <div
        onClick={onclick}
        className="absolute cursor-pointer bg-[#dedee3] text-[#999999] text-2xl rounded-full px-3.5 py-1 top-2 right-2 "
      >
        X
      </div>
      <div className="flex gap-4 items-center justify-end pl-5 pt-5">
        <div className="flex flex-col  gap-3 text-[#2D0A48] text-base">
          <p>{data.name}</p>
          <p>{data.phone_number}</p>
        </div>
        <img src={profilePhoto} alt="profile pic" className="w-24 h-24" />
      </div>
      {/* =========date and time======== */}
      <div className="w-full mt-4 flex items-center justify-between bg-[#FCF7FF] py-4 px-8 text-[#2D0A48] text-base">
        <div>{data.time}</div>
        <div className="flex">
          <p className="pl-2">{localStorage.getItem("appointmentWeekday")}</p>
          <p>{" - "}</p>
          <p className="pr-2">{data.date}</p>
        </div>
      </div>
      {/* =============cost========= */}
      <div className="w-full mt-4 flex items-center justify-between bg-[#FCF7FF] py-4 px-8 text-[#2D0A48] text-base">
        <div>{"تومان"}</div>
        <div>{data.description}</div>
      </div>
      {/* ======services===== */}
      <div>
        <ServiceEditCustomer enable={enable} />
      </div>

      {/* =====descriptions===== */}
      <div className="w-full px-4 mt-8">
        <ul className="flex gap-4 list-disc list-inside w-full text-sm text-[#2D0A48]">
          <li className="w-full">توضیحات خودم</li>
          <li className="w-full">توضیحات مشتری</li>
        </ul>
        <div className="flex gap-4 list-disc list-inside w-full">
          <textarea
            disabled={!enable}
            maxLength={200}
            rows={6}
            className="bg-[#00000005] border-2 mt-2 w-full text-[12px] text-[#2D0A48]"
          >
            {
              "برای ناخونای پریسا باید لمینت های براق کد GL-87 گلوسی مارک براون بگیرم . برای کوتاهی رنگ N بگیرم که میخواد دکلره کنه تقریبا 40 دقیقه باید وقت بزارم که مجموعا با ناخن بشه 2 ساعت که برسم انجام بدم"
            }
          </textarea>

          <textarea
            disabled={!enable}
            maxLength={200}
            rows={6}
            className="bg-[#00000005] border-2 mt-2 w-full text-[12px] text-[#2D0A48]"
          >
            {"مهناز جون من شاید نیم ساعت دیر برسم"}
          </textarea>
        </div>
      </div>

      {/* =====statistic====== */}

      <div className="w-full px-4 mt-8">
        <ul className="flex gap-4 list-disc list-inside w-full text-sm text-[#2D0A48]">
          <li>آمار مشتری</li>
        </ul>
      </div>

      <div className="grid grid-cols-2 w-full gap-4 px-4">
        <div className="w-full rounded-full py-3 text-center  bg-[#C73A3A0D] text-[#C73A3ACC] text-sm font-semibold">
          {notDoneAppointments} {"لغو نوبت"}
        </div>
        <div className="w-full rounded-full py-3 text-center  bg-[#8F6C1A0D] text-[#8F6C1A] text-sm font-semibold">
          {allAppointments} {"نوبت"}
        </div>
        <div className="w-full rounded-full py-3 text-center bg-[#067A570D] text-[#067A57] text-sm font-semibold">
          {doneAppointments} {"حضور"}
        </div>
        <div className="w-full rounded-full py-3 text-center  bg-[#0000000A] text-[#00000099] text-sm font-semibold">
          {"درخواست"}
        </div>
      </div>

      {/* ====buttons==== */}
      <div className="fixed z-[150] bottom-12 w-full max-w-2xl items-center justify-center mx-auto left-0 right-0">
        <div className=" grid grid-cols-2 w-full gap-4 pl-8 pr-4">
          <button
            onClick={() => setIsCancelOpen(true)}
            className="gap-2 bg-[#fff0f0] text-[#C73A3A] border-2 border-[#C73A3A] text-sm font-semibold h-12 rounded-full flex items-center justify-center shadow-sm "
          >
            <img src={cancelIcon} alt="cancel" />
            <p>لغو نوبت</p>
          </button>
          <button
            onClick={() => setEnable(true)}
            className="gap-2 flex items-center justify-center rounded-full bg-white text-[#AA00FF] border-2 border-[#AA00FF] text-sm font-semibold h-12 shadow-sm "
          >
            <img src={editIcon} alt="edit" />
            <p>ویرایش نوبت</p>
          </button>
          <button
            onClick={() => {
              setIsDoneOpen(true);
            }}
            className="gap-2 flex items-center justify-center rounded-full bg-[#edfdf8] text-[#067A57] border-2 border-[#067A57] text-sm font-semibold h-12 shadow-sm "
          >
            <img src={doneIcon} alt="done" />
            <p>انجام شد</p>
          </button>

          <button className="gap-2 flex items-center justify-center rounded-full bg-[#AA00FF] text-white border-2 border-[#AA00FF] text-sm font-semibold h-12 shadow-sm ">
            <img src={callIcon} alt="call" />
            <p>تماس تلفنی</p>
          </button>
        </div>
      </div>

      {/* =====done modal==== */}
      {isDoneOpen && (
        <div className="fixed z-[200] inset-0 bg-black/20 flex justify-center items-center">
          <div className="relative bg-white w-[95%] max-w-lg max-h-[500px] rounded-2xl p-6">
            <div
              onClick={() => setIsDoneOpen(false)}
              className="absolute cursor-pointer bg-[#dedee3] text-[#999999] text-2xl rounded-full px-3.5 py-1 top-2 right-2 "
            >
              X
            </div>
            <p className="text-[#76558F] text-center text-sm my-4">
              تعیین انجام شدن خدمات
            </p>
            <div className="flex justify-center">
              <img
                src={profilePhoto}
                alt="profile photo"
                className="w-[172px] h-[172px]"
              />
            </div>
            <p className="mt-8 text-center text-sm text-[#2D0A48]">
              وضعیت به انجام شد تغییر کند ؟
            </p>
            <button
              onClick={() => {
                if (data) {
                  toggleMutation.mutate(
                    { id: String(data.id), status: true }, // Done: true
                    {
                      onSuccess: () => {
                        queryClient.invalidateQueries({ queryKey: [appointmentQueryKeys.CUSTOMERS_APPOINTMENT] });

                        setIsDoneOpen(false);
                        Alert.fire({
                          text: "وضعیت نوبت با موفقیت به 'انجام شد' تغییر یافت",
                          icon: "success",
                        });
                        onclick();
                      },
                      onError: (error) => {
                        console.error("Error toggling appointment:", error);
                        Alert.fire({
                          text: "نمی‌توان وضعیت نوبت را تغییر داد، زیرا زمان آن هنوز فرا نرسیده است.",
                          icon: "error",
                        });
                      },
                    }
                  );
                }
              }}
              className="h-12 border-2 mt-8 text-base font-semibold border-[#067A57CC] bg-[#067A570D] flex items-center gap-2 justify-center w-full rounded-full text-center"
            >
              <img src={doneIcon} alt="done" />
              <p className="text-center text-[#067A57]">انجام شد</p>
            </button>
            <button
              onClick={() => setIsDoneOpen(false)}
              className="h-12 border-2 text-base font-semibold border-[#A780C3] mt-4 bg-white flex items-center gap-2 justify-center w-full rounded-full text-center"
            >
              <p className="text-center text-[#76558F]">خیر </p>
            </button>
          </div>
        </div>
      )}

      {/* =====cancel modal==== */}
      {isCancelOpen && (
        <div className="fixed z-[200] inset-0 bg-black/20 flex justify-center items-center">
          <div className="relative bg-white w-[95%] max-w-lg max-h-[500px] rounded-2xl p-4 overflow-y-auto">
            <div
              onClick={() => setIsCancelOpen(false)}
              className="absolute cursor-pointer bg-[#dedee3] text-[#999999] text-2xl rounded-full px-3.5 py-1 top-2 right-2 "
            >
              X
            </div>
            <p className="text-[#76558F] text-center text-sm my-4">لغو نوبت</p>
            <div className="flex justify-center">
              <img
                src={profilePhoto}
                alt="profile photo"
                className="w-[172px] h-[172px]"
              />
            </div>
            <p className="mt-8 text-center text-sm text-[#2D0A48]">
              {`آیا از لغو نوبت ${data.name} مطمئن هستید ؟`}
            </p>
            <button
              onClick={() => {
                if (!data) return;
                deleteAppointment(String(data.id), {
                  onSuccess: () => {
                    setIsCancelOpen(false);
                    
                    Alert.fire({
                      text: "نوبت با موفقیت لغو شد",
                      icon: "success",
                    });
                    onclick();
                  },
                  onError: (error) => {
                    console.error("Error deleting appointment:", error);
                    Alert.fire({
                      text: "خطا در حذف نوبت",
                      icon: "error",
                    });
                  },
                });
              }}
              className="h-12 border-2 mt-8 text-base font-semibold border-[#C73A3ACC] bg-[#C73A3A0D] flex items-center gap-2 justify-center w-full rounded-full text-center"
            >
              <img src={cancelIcon} alt="done" />
              <p className="text-center text-[#C73A3ACC]">لغو نوبت </p>
            </button>

            <button
              onClick={() => setIsCancelOpen(false)}
              className="h-12 border-2 text-base font-semibold border-[#A780C3] mt-4 bg-white flex items-center gap-2 justify-center w-full rounded-full text-center"
            >
              <p className="text-center text-[#76558F]">خیر </p>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerDetail;
