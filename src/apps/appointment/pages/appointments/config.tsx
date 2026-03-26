import { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useParams } from 'react-router-dom';
import { DateTimeInput } from '@/components/DateTimeInput';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import {
  useGetAppointmentById,
  useGetAppointmentsInDate,
  useUpsertAppointment,
} from '@appointment/services/Appointments';
import type { IAppointment, ICustomer } from '@appointment/utils/types';
import { Button } from '@/components/ui/button';
import { appointmentRoutes } from '@appointment/routes';
import { PageLoading } from '@/components/PageLoading';
import { useGetUserInfo } from '@appointment/services/User';
import CustomerSelectorModal from '@appointment/components/CustomerSelectorModal';
import moment from 'jalali-moment';
import { Alert } from '@/components/ui/alert-dialog';
import { repairItemsStructure } from '@appointment/data/repair-items-structure';
import { CircleHelpIcon } from 'lucide-react';
import { HoverTooltip } from '@/components/ui/tooltip';
import smsSwalVector from '@appointment/assets/images/sms-swal-vector.png';
import { numberOnInputHandler } from '@/utils/fa-to-en-numbers';
import {
  AbilityActionEnum,
  SMSPatternGroupKeyEnum,
} from '@appointment/utils/enums';
import { cn } from '@/utils/cn';
import ServiceSelector from '@appointment/components/ServiceSelector';
import { MOBILE_REGEX_PATTERN, PHONE_REGEX_PATTERN } from '@/utils/constants';
import { useGetReservedAppointmentById } from '@appointment/services/ReservedAppointment';
import SMSPatternSelector from '@appointment/components/SMSPatternSelector';
import { useGetSMSPatterns } from '@appointment/services/SMSPatterns';
import MobileTimePicker from '@/components/MobilePicker/MobileTimePicker';
// import SMSLinkSelector from '@appointment/components/SMSLinkSelector';

const jalaliMoment = moment().locale('fa');
const today = jalaliMoment.format('jYYYY-jMM-jDD');

const initialAppointment: IAppointment = {
  Done: false,
  name: '',
  date: today,
  time: '12:30',
  description: '',
  service: '',
  send_reminder_sms: false,
  send_reminder_sms_pattern: '',
  repair_reminder_days: 0,
  send_repair_sms: false,
  repair_sms_pattern: '',
  // On Add Only
  send_sms: false,
  pattern: '',
  sms_card_link: null,
  phone_number: '',
  // On Edit Only
  send_sms_after_edit: false,
  pattern_after_edit: '',
};
//==========================================
// Used for min date in datePicker
// It should be in gregorian format
const now = new Date();
const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
//==========================================
const AppointmentConfig = () => {
  const { id = '', reserveId = '' } = useParams();
  const [showRepairDetail, setShowRepairDetail] = useState(false);
  const [selectedSMSPatternModal, setSelectedSMSPatternModal] = useState<
    SMSPatternGroupKeyEnum | undefined
  >();
  const useFormObject = useForm({ defaultValues: initialAppointment });
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
    setValue,
    watch,
    getValues,
    setError,
    clearErrors,
  } = useFormObject;
  // ============================================
  // ================= READ =====================
  // ============================================
  const { data: userInfo, isLoading: userInfoLoading } = useGetUserInfo();
  const { data: dateAppointments } = useGetAppointmentsInDate(watch('date'));
  // ============================================
  // ============= SMS PATTENRS =================
  // ============================================
  const { data: SMSPatterns, isLoading: SMSPatternsLoading } =
    useGetSMSPatterns();
  const selectedSMSPatternId = useMemo(() => {
    switch (selectedSMSPatternModal) {
      case SMSPatternGroupKeyEnum.AppointmentWithService:
      case SMSPatternGroupKeyEnum.AppointmentWithServiceWithVisitCard:
      case SMSPatternGroupKeyEnum.AppointmentWithoutService:
      case SMSPatternGroupKeyEnum.AppointmentWithoutServiceWithVisitCard:
        return watch('pattern');
      case SMSPatternGroupKeyEnum.Reminder:
      case SMSPatternGroupKeyEnum.ReminderWithVisitCard:
        return watch('send_reminder_sms_pattern');
      case SMSPatternGroupKeyEnum.Repair:
      case SMSPatternGroupKeyEnum.RepairWithVisitCard:
        return watch('repair_sms_pattern');
      default:
        return '';
    }
  }, [
    SMSPatterns,
    selectedSMSPatternModal,
    watch('pattern'),
    watch('send_reminder_sms_pattern'),
    watch('repair_sms_pattern'),
  ]);
  const SMSPatternsData = useMemo(() => {
    if (!SMSPatterns || !selectedSMSPatternModal) return [];
    return SMSPatterns[selectedSMSPatternModal];
  }, [SMSPatterns, selectedSMSPatternModal]);
  const onSMSPatternsChange = (
    SMSPatternGroupKey: SMSPatternGroupKeyEnum,
    newPatternId: string,
  ) => {
    switch (SMSPatternGroupKey) {
      case SMSPatternGroupKeyEnum.AppointmentWithService:
      case SMSPatternGroupKeyEnum.AppointmentWithServiceWithVisitCard:
      case SMSPatternGroupKeyEnum.AppointmentWithoutService:
      case SMSPatternGroupKeyEnum.AppointmentWithoutServiceWithVisitCard:
        setValue('pattern', newPatternId);
        break;
      case SMSPatternGroupKeyEnum.Reminder:
      case SMSPatternGroupKeyEnum.ReminderWithVisitCard:
        setValue('send_reminder_sms_pattern', newPatternId);
        break;
      case SMSPatternGroupKeyEnum.Repair:
      case SMSPatternGroupKeyEnum.RepairWithVisitCard:
        setValue('repair_sms_pattern', newPatternId);
        break;
      default:
        break;
    }
  };
  // ============================================
  // =========== CREATE OR UPDATE ===============
  // ============================================
  const { mutate: upsertAppointment, isPending } = useUpsertAppointment();
  const preUpsertAppointmentHandler = handleSubmit((data) => {
    if (showRepairDetail && !data.repair_reminder_days) {
      setError('repair_reminder_days', {
        type: 'required',
        message: 'در صورت انتخاب یادآوری ترمیم، انتخاب دوره ترمیم الزامی است.',
      });
      return;
    }
    clearErrors('repair_reminder_days');
    const converted_time = data.time.slice(0, 5);
    const findedApt = dateAppointments?.appointments.find(
      (apt) =>
        apt.date === data.date &&
        apt.time === converted_time &&
        apt.id !== data.id,
    );
    if (findedApt) {
      Alert.fire({
        text: `در حال حاضر در تاریخ ${data.date.replace(
          /-/g,
          '/',
        )}، ساعت ${converted_time} یک نوبت رزرو شده دارید. آیا این نوبت هم ثبت شود؟`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'بله',
        cancelButtonText: 'خیر',
      }).then((result) => {
        if (result.isConfirmed) {
          upsertAppointment({
            ...data,
            time: converted_time,
          });
        }
      });
    } else {
      upsertAppointment({
        ...data,
        time: converted_time,
      });
    }
  });
  // ============================================
  // ================= EDIT =====================
  // ============================================
  const {
    data: currentAppointmentData,
    isLoading: currentAppointmentDataLoading,
  } = useGetAppointmentById(id);
  useEffect(() => {
    if (currentAppointmentData) {
      reset({
        ...currentAppointmentData,
        repair_reminder_days: currentAppointmentData.repair_reminder_days
          ? +currentAppointmentData.repair_reminder_days
          : null,
        // Default data in edit mode
        send_sms: initialAppointment.send_sms,
        send_sms_after_edit: initialAppointment.send_sms_after_edit,
        pattern_after_edit: initialAppointment.pattern_after_edit,
        // If the patterns was not selected put the defaults
        send_reminder_sms_pattern:
          currentAppointmentData.send_reminder_sms_pattern ??
          initialAppointment.send_reminder_sms_pattern,
        repair_sms_pattern:
          currentAppointmentData.repair_sms_pattern ??
          initialAppointment.repair_sms_pattern,
      });
      if (currentAppointmentData.repair_reminder_days) {
        setShowRepairDetail(true);
      }
    }
  }, [currentAppointmentData, reset, setValue]);
  // ============================================
  // =============== RESERVE ====================
  // ============================================
  const {
    data: reserveAppointmentData,
    isLoading: reserveAppointmentDataLoading,
  } = useGetReservedAppointmentById(reserveId);
  useEffect(() => {
    if (reserveAppointmentData) {
      reset({
        ...initialAppointment,
        name: reserveAppointmentData.name,
        phone_number: reserveAppointmentData.phone_number,
      });
    }
  }, [reserveAppointmentData, reset]);
  // ============================================
  const onCustomerSelect = (customer: ICustomer) => {
    setValue('name', customer.name);
    setValue('phone_number', customer.phone_number);
  };
  const showSMSWarn = (
    variant: 'send_sms_after_edit' | 'send_reminder_sms' | 'send_sms',
  ) => {
    const storedItem = localStorage.getItem('sms_warning');
    if (!storedItem) {
      Alert.fire({
        imageUrl: smsSwalVector,
        imageHeight: 200,
        text: `فعال کردن پیامک ${
          variant === 'send_sms'
            ? 'ثبت نوبت'
            : variant === 'send_sms_after_edit'
            ? 'ویرایش نوبت'
            : 'یادآوری'
        } برای شما هزینه پیام کوتاه در برخواهد داشت. آیا با ادامه فرآیند موافق هستید؟`,
        confirmButtonText: 'بله',
        showCancelButton: true,
        cancelButtonText: 'خیر',
        footer: `<label for="dontShowSmsWarning" class="flex items-center justify-center gap-2 select-none"><input class="size-4" type="checkbox" id="dontShowSmsWarning"/><p>این پیام را نمایش نده</p></label>`,
        willClose: () => {
          const checkbox = document.getElementById(
            'dontShowSmsWarning',
          ) as HTMLInputElement;
          if (checkbox?.checked) {
            localStorage.setItem('sms_warning', 'true');
          }
        },
      }).then((result) => {
        if (result.isDismissed) {
          const prevValues = getValues();
          prevValues[variant] = false;
          reset(prevValues);
        }
      });
    }
  };
  const showRepairWarn = () => {
    Alert.fire({
      icon: 'warning',
      text: 'فعالسازی یادآوری ترمیم تنها با انتخاب خدمات امکان پذیر است!',
    });
  };
  const resetRepairHandler = () => {
    setValue('repair_sms_pattern', initialAppointment.repair_sms_pattern);
    setValue('send_repair_sms', initialAppointment.send_repair_sms);
    setValue('repair_reminder_days', initialAppointment.repair_reminder_days);
    clearErrors('repair_reminder_days');
    setShowRepairDetail(false);
  };
  // ============================================
  return (
    <div className="min-h-screen flex flex-col p-5 md:p-10 !pb-16">
      <PageLoading
        show={
          (Boolean(id) && currentAppointmentDataLoading) ||
          (Boolean(reserveId) && reserveAppointmentDataLoading) ||
          userInfoLoading ||
          SMSPatternsLoading
        }
      />
      <SMSPatternSelector
        data={SMSPatternsData}
        showModal={!!selectedSMSPatternModal}
        value={selectedSMSPatternId}
        onChange={(newPattern) => {
          if (selectedSMSPatternModal)
            onSMSPatternsChange(selectedSMSPatternModal, newPattern.id);
        }}
        onClose={() => setSelectedSMSPatternModal(undefined)}
        replaceData={{
          artistName: userInfo?.current_user.name,
          phoneNumber: userInfo?.current_user.phone_number,
          date: watch('date'),
          time: watch('time'),
          service: watch('service'),
          smsCardLink: watch('sms_card_link'),
        }}
      />
      <div className="w-full max-w-3xl mx-auto grid grid-cols-4 md:grid-cols-6 gap-6 mb-8 mt-4">
        <div className="col-span-full flex items-center gap-8 border-b-2 pb-8">
          <div className="flex-1 flex flex-col gap-6">
            <Input
              label="نام مشترک"
              required
              {...register('name', {
                required: true,
                maxLength: {
                  value: 30,
                  message: 'حداکثر تعداد کاراکتر مجاز 30 حرف میباشد',
                },
              })}
              error={errors.name}
            />
            <Input
              label="شماره همراه مشترک"
              required
              // type="number"
              inputMode="tel"
              disabled={Boolean(id)}
              {...register('phone_number', {
                required: true,
                validate: (v) =>
                  MOBILE_REGEX_PATTERN.test(v) || PHONE_REGEX_PATTERN.test(v),
              })}
              error={errors.phone_number}
              onInput={numberOnInputHandler}
            />
          </div>
          <CustomerSelectorModal onCustomerSelect={onCustomerSelect} />
        </div>
        <div className="col-span-2">
          <DateTimeInput
            label="تاریخ"
            required
            name="date"
            type="date"
            output="persianDate"
            minDate={startOfToday}
            control={control}
            rules={{ required: true }}
            mobileMode
          />
        </div>
        <div className="col-span-2">
          <MobileTimePicker
            label="زمان"
            required
            value={watch('time')}
            onChange={(newValue) => setValue('time', newValue)}
          />
        </div>
        <div className="col-span-4 md:col-span-2">
          <ServiceSelector
            control={control}
            onAddNewService={(newServiceTitle) =>
              setValue('service', newServiceTitle)
            }
            afterOnchange={(value) => {
              // If the value of the service is empty
              // Reset Repair values
              if (!value) resetRepairHandler();
              // Only in Add mode
              // Reset SMS pattern value
              if (!id) setValue('pattern', initialAppointment.pattern);
            }}
          />
        </div>
        {/* <div className="col-span-full mb-5">
          <SMSLinkSelector
            useFormObject={useFormObject}
            description="پیامک‌های ثبت نوبت حاوی یک لینک بوده که به انتخاب شما میتواند لینک کارت ویزیت اختصاصی (که در سامانه کارت ویزیت ساخته‌اید) یا شماره موبایل شما باشد."
            otherOptionText="شماره موبایل"
            afterOnchange={() => {
              // Reset Reminder SMS pattern value
              setValue(
                'send_reminder_sms_pattern',
                initialAppointment.send_reminder_sms_pattern,
              );
              // Reset Repair SMS pattern value
              setValue(
                'repair_sms_pattern',
                initialAppointment.repair_sms_pattern,
              );
              // Only in Add mode
              // Reset SMS pattern value
              if (!id) setValue('pattern', initialAppointment.pattern);
            }}
          />
        </div> */}
        {id && currentAppointmentData ? (
          currentAppointmentData.date === watch('date') &&
          currentAppointmentData.time === watch('time') ? (
            <div className="cursor-not-allowed col-span-4 min-h-16 flex items-center justify-between bg-gray-200/80 rounded-md px-2 py-5 gap-7">
              <div className="flex flex-col justify-center gap-1 h-full">
                <label>ارسال پیامک ویرایش نوبت</label>
                <p className="text-xs md:text-sm">
                  فقط در صورت تغییر تاریخ یا زمان نوبت، میتوانید پیامک ویرایش
                  ارسال نمایید.
                </p>
              </div>
              <Switch checked={false} disabled />
            </div>
          ) : (
            <div className="col-span-4 md:col-span-3 min-h-16 h-fit flex flex-col items-center justify-center border bg-primary/15 rounded-md p-2 gap-2 cursor-pointer">
              <div className="w-full flex items-center justify-between">
                <div className="flex flex-row items-center justify-center">
                  <label htmlFor="send_sms_after_edit">
                    ارسال پیامک ویرایش نوبت
                  </label>
                  <HoverTooltip label="فعال کردن پیامک ویرایش نوبت برای شما هزینه پیام کوتاه در برخواهد داشت.">
                    <div className="p-2 rounded-full">
                      <CircleHelpIcon className="size-5 text-gray-500" />
                    </div>
                  </HoverTooltip>
                </div>
                <Switch
                  id="send_sms_after_edit"
                  name="send_sms_after_edit"
                  checked={watch('send_sms_after_edit')}
                  onCheckedChange={(c) => {
                    if (c) showSMSWarn('send_sms_after_edit');
                    setValue('send_sms_after_edit', c);
                  }}
                />
              </div>
            </div>
          )
        ) : (
          <div className="col-span-4 md:col-span-3 min-h-16 h-fit flex flex-col items-center justify-center border bg-primary/15 rounded-md p-2 gap-2 cursor-pointer">
            <div className="w-full flex items-center justify-between">
              <div className="flex flex-row items-center justify-center">
                <label htmlFor="send_sms">ارسال پیامک ثبت نوبت</label>
                <HoverTooltip label="فعال کردن پیامک ثبت نوبت برای شما هزینه پیام کوتاه در برخواهد داشت.">
                  <div className="p-2 rounded-full">
                    <CircleHelpIcon className="size-5 text-gray-500" />
                  </div>
                </HoverTooltip>
              </div>
              <Switch
                id="send_sms"
                name="send_sms"
                checked={watch('send_sms')}
                onCheckedChange={(c) => {
                  if (c) showSMSWarn('send_sms');
                  setValue('send_sms', c);
                }}
              />
            </div>
            {watch('send_sms') && (
              <Button
                className="w-full"
                variant="outline"
                onClick={() =>
                  setSelectedSMSPatternModal(
                    watch('service')
                      ? watch('sms_card_link')
                        ? SMSPatternGroupKeyEnum.AppointmentWithServiceWithVisitCard
                        : SMSPatternGroupKeyEnum.AppointmentWithService
                      : watch('sms_card_link')
                      ? SMSPatternGroupKeyEnum.AppointmentWithoutServiceWithVisitCard
                      : SMSPatternGroupKeyEnum.AppointmentWithoutService,
                  )
                }
              >
                انتخاب محتوای پیام
              </Button>
            )}
          </div>
        )}
        <div className="col-span-4 md:col-span-3 min-h-16 h-fit flex flex-col items-center justify-center border bg-primary/15 rounded-md p-2 gap-2 cursor-pointer">
          <div className="w-full flex items-center justify-between">
            <div className="flex flex-row items-center justify-center">
              <label htmlFor="send_reminder_sms">ارسال پیامک یادآوری</label>
              <HoverTooltip label="فعال کردن پیامک یادآوری برای شما هزینه پیام کوتاه در برخواهد داشت.">
                <div className="p-2 rounded-full">
                  <CircleHelpIcon className="size-5 text-gray-500" />
                </div>
              </HoverTooltip>
            </div>
            <Switch
              id="send_reminder_sms"
              name="send_reminder_sms"
              checked={watch('send_reminder_sms')}
              onCheckedChange={(c) => {
                if (c) showSMSWarn('send_reminder_sms');
                setValue('send_reminder_sms', c);
              }}
            />
          </div>
          {watch('send_reminder_sms') && (
            <Button
              className="w-full"
              variant="outline"
              onClick={() =>
                setSelectedSMSPatternModal(
                  watch('sms_card_link')
                    ? SMSPatternGroupKeyEnum.ReminderWithVisitCard
                    : SMSPatternGroupKeyEnum.Reminder,
                )
              }
            >
              انتخاب محتوای پیام
            </Button>
          )}
        </div>
        {userInfo?.userAccesses[AbilityActionEnum.REPAIR_REMINDER] ? (
          <div
            className={cn(
              'col-span-4 md:col-span-3 min-h-16 h-fit flex flex-col items-center justify-center border bg-primary/15 rounded-md p-2 gap-2 cursor-pointer',
              errors.repair_reminder_days && 'border border-red-500 bg-red-50',
            )}
          >
            <div className="w-full flex items-center justify-between">
              <label htmlFor="send_repair_sms_show_detail">یادآوری ترمیم</label>
              <Switch
                id="send_repair_sms_show_detail"
                name="send_repair_sms_show_detail"
                checked={showRepairDetail}
                onCheckedChange={(c) => {
                  if (c && !watch('service')) return showRepairWarn();
                  if (c) setShowRepairDetail(true);
                  // If the user turning off the repair module
                  // Reset Repair values
                  else resetRepairHandler();
                }}
              />
            </div>
            {errors.repair_reminder_days && (
              <p className="text-red-500 text-sm mt-1">
                {errors.repair_reminder_days?.message}
              </p>
            )}
            {showRepairDetail && (
              <div className="w-full relative bg-white border shadow-sm px-3 py-5 rounded-sm flex flex-col gap-3">
                <p className="font-bold lg:text-lg">دوره ترمیم</p>
                <div className="flex items-center gap-3">
                  {repairItemsStructure.days.map((d, index) => {
                    const isActive = d.value === watch('repair_reminder_days');
                    return (
                      <Button
                        key={index}
                        className="min-w-12"
                        variant={isActive ? 'default' : 'outline'}
                        onClick={() => {
                          setValue('repair_reminder_days', d.value);
                          clearErrors('repair_reminder_days');
                        }}
                      >
                        {d.label}
                      </Button>
                    );
                  })}
                  <span className="md:text-lg">روز</span>
                </div>
                <div className="flex items-center gap-3">
                  {repairItemsStructure.months.map((m, index) => {
                    const isActive = m.value === watch('repair_reminder_days');
                    return (
                      <Button
                        key={index}
                        className="min-w-12"
                        variant={isActive ? 'default' : 'outline'}
                        onClick={() => {
                          setValue('repair_reminder_days', m.value);
                          clearErrors('repair_reminder_days');
                        }}
                      >
                        {m.label}
                      </Button>
                    );
                  })}
                  <span className="md:text-lg">ماه</span>
                </div>
                <hr className="my-2" />
                <div className="w-full flex items-center justify-between gap-2 cursor-pointer">
                  <div className="flex flex-row items-center justify-center h-full">
                    <label htmlFor="send_repair_sms">
                      ارسال پیامک یادآوری ترمیم
                    </label>
                    <HoverTooltip label="فعال کردن پیامک یادآوری ترمیم برای شما هزینه پیام کوتاه در برخواهد داشت.">
                      <div className="p-2 rounded-full">
                        <CircleHelpIcon className="size-5 text-gray-500" />
                      </div>
                    </HoverTooltip>
                  </div>
                  <Switch
                    id="send_repair_sms"
                    name="send_repair_sms"
                    checked={watch('send_repair_sms')}
                    onCheckedChange={(c) => {
                      setValue('send_repair_sms', c);
                    }}
                  />
                </div>
                {watch('send_repair_sms') && (
                  <Button
                    variant="outline"
                    onClick={() =>
                      setSelectedSMSPatternModal(
                        watch('sms_card_link')
                          ? SMSPatternGroupKeyEnum.RepairWithVisitCard
                          : SMSPatternGroupKeyEnum.Repair,
                      )
                    }
                  >
                    انتخاب محتوای پیام
                  </Button>
                )}
              </div>
            )}
          </div>
        ) : (
          <div className="cursor-not-allowed col-span-4 min-h-16 flex items-center justify-between bg-gray-200/80 rounded-md px-2 py-5 gap-7">
            <div className="flex flex-col justify-center gap-1 h-full">
              <label>یادآوری ترمیم</label>
              <p className="text-xs md:text-sm">
                استفاده از این بخش برای حساب کاربری شما{' '}
                <b className="text-rose-500">غیرفعال</b> است.
              </p>
              <Link
                to={`${appointmentRoutes.smsSubscription}/6`}
                className="text-sm text-primary hover:underline font-bold mt-2"
              >
                خرید اشتراک سالیانه یادآوری ترمیم
              </Link>
            </div>
            <Switch checked={false} disabled />
          </div>
        )}
        <Textarea
          label="توضیحات (اختیاری)"
          className="col-span-4"
          {...register('description', {
            maxLength: {
              value: 150,
              message: 'حداکثر تعداد کاراکتر مجاز 150 حرف میباشد',
            },
          })}
          rows={6}
          error={errors.description}
        />
      </div>
      <div className="w-full fixed bottom-0 right-0 flex items-center justify-center p-3 z-10">
        <div className="max-w-3xl flex items-center justify-end gap-5 w-full bg-white p-3 rounded-md shadow-md border-t">
          <Link
            to={
              reserveId
                ? appointmentRoutes.reservedAppointments
                : appointmentRoutes.explore
            }
          >
            <Button variant="outline" size="lg">
              بازگشت
            </Button>
          </Link>
          <Button
            className="flex-1 max-w-40"
            size="lg"
            onClick={preUpsertAppointmentHandler}
            isLoading={isPending}
          >
            {id ? 'بروزرسانی نوبت' : 'ثبت نوبت'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AppointmentConfig;
