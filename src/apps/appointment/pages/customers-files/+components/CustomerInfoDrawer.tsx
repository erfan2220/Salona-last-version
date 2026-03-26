import { UseFormReturn } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ICustomer } from "@appointment/utils/types";
import { useCompleteCustomerInfo } from "@appointment/services/Customer";
import { DateTimeInput } from "@/components/DateTimeInput";
import { Textarea } from "@/components/ui/textarea";
import { Drawer, DrawerContent } from "@/components/ui/drawer";

const CustomerInfoDrawer = ({
    isOpen,
    useFormValues,
    onClose,
}: {
    isOpen: boolean;
    useFormValues: UseFormReturn<ICustomer>;
    onClose: () => void;
}) => {
    const {
        control,
        register,
        handleSubmit,
        formState: { errors },
        watch,
    } = useFormValues;
    const { mutate: updateCustomerInfo, isPending: updateCustomerInfoPending } = useCompleteCustomerInfo();
    const updateCustomerHandler = handleSubmit((data) => {
        if (data.id) {
            updateCustomerInfo(
                {
                    customerId: data.id,
                    date_of_birth: data.customer_date_of_birth || "",
                    description: data.description || "",
                },
                {
                    onSuccess: (response) => {
                        if (response.status >= 200 && response.status < 300) {
                            onClose();
                        }
                    },
                }
            );
        }
    });

    return (
        <Drawer direction="bottom" open={isOpen} dismissible={false}>
            <DrawerContent className="z-50" onOverlayClick={onClose}>
                <form className="w-full grid grid-cols-1 gap-5 p-5 max-w-3xl mx-auto" onSubmit={updateCustomerHandler}>
                    <h2 className="font-bold text-center text-lg">فرم تکمیل اطلاعات {watch("name")}</h2>
                    <Input label="نام مشترک" value={watch("name")} disabled />
                    <Input label="شماره همراه مشترک" value={watch("phone_number")} disabled />
                    <DateTimeInput
                        label="تاریخ تولد"
                        required
                        name="customer_date_of_birth"
                        type="date"
                        output="persianDate"
                        control={control}
                        rules={{ required: true }}
                        mobileMode
                    />
                    <Textarea
                        label="توضیحات (اختیاری)"
                        {...register("description", {
                            maxLength: {
                                value: 150,
                                message: "حداکثر تعداد کاراکتر مجاز 150 حرف میباشد",
                            },
                        })}
                        rows={6}
                        error={errors.description}
                    />
                    <Button type="submit" className="w-full rounded-full" isLoading={updateCustomerInfoPending}>
                        ثبت اطلاعات
                    </Button>
                </form>
            </DrawerContent>
        </Drawer>
    );
};

export default CustomerInfoDrawer;
