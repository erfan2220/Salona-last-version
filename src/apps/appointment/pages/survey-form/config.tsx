import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useParams } from 'react-router-dom';
import { Input } from '@/components/ui/input';
import type { ICustomer } from '@appointment/utils/types';
import { Button } from '@/components/ui/button';
import { appointmentRoutes } from '@appointment/routes';
import CustomerSelectorModal from '@appointment/components/CustomerSelectorModal';
import { numberOnInputHandler } from '@/utils/fa-to-en-numbers';
import { MOBILE_REGEX_PATTERN, PHONE_REGEX_PATTERN } from '@/utils/constants';
import {
  useGetAllQuestionForms,
  useGetQuestionFormById,
  useMakeSurveyForm,
} from '@appointment/services/SurveyForm';
import { ErrorComponentFallback } from '@/components/ErrorComponentFallback';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/utils/cn';
import { CheckIcon, ShieldQuestionIcon } from 'lucide-react';
import { Modal } from '@/components/ui/modal';

const initialSurveyForm = {
  customer_name: '',
  customer_phone_number: '',
  question_form: 1,
};

const SurveyFormConfig = () => {
  const { id = '' } = useParams();
  const {
    data: questionForms,
    isLoading: questionFormsLoading,
    error: questionFormsError,
    isError: questionFormsIsError,
    refetch: questionFormsRefetch,
  } = useGetAllQuestionForms();
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm({ defaultValues: initialSurveyForm });
  // ============================================
  // =========== CREATE OR UPDATE ===============
  // ============================================
  const { mutate: makeSurveyForm, isPending } = useMakeSurveyForm();
  const makeSurveyFormHandler = handleSubmit((data) => {
    makeSurveyForm(data);
  });
  // ============================================
  const onCustomerSelect = (customer: ICustomer) => {
    setValue('customer_name', customer.name);
    setValue('customer_phone_number', customer.phone_number);
  };
  // ============================================
  // =========== CREATE OR UPDATE ===============
  // ============================================
  const [selectedQuestionFormModal, setSelectedQuestionFormModal] = useState<
    number | undefined
  >();
  const {
    data: questions,
    isLoading: questionsLoading,
    error: questionsError,
    isError: questionsIsError,
    refetch: questionsRefetch,
  } = useGetQuestionFormById(selectedQuestionFormModal);
  // ============================================

  return (
    <div className="min-h-screen flex flex-col p-5 md:p-10 !pb-16">
      <div className="w-full max-w-3xl mx-auto flex flex-col gap-6 mb-8 mt-4">
        <div className="flex items-center gap-8 border-b-2 pb-8">
          <div className="flex-1 flex flex-col gap-6">
            <Input
              label="نام مشترک"
              required
              {...register('customer_name', {
                required: true,
                maxLength: {
                  value: 30,
                  message: 'حداکثر تعداد کاراکتر مجاز 30 حرف میباشد',
                },
              })}
              error={errors.customer_name}
            />
            <Input
              label="شماره همراه مشترک"
              required
              // type="number"
              inputMode="tel"
              disabled={Boolean(id)}
              {...register('customer_phone_number', {
                required: true,
                validate: (v) =>
                  MOBILE_REGEX_PATTERN.test(v) || PHONE_REGEX_PATTERN.test(v),
              })}
              error={errors.customer_phone_number}
              onInput={numberOnInputHandler}
            />
          </div>
          <CustomerSelectorModal onCustomerSelect={onCustomerSelect} />
        </div>
        <fieldset className="w-full relative border shadow-sm px-3 py-5 rounded-sm">
          <legend className="text-lg font-bold bg-white px-10">
            انتخاب فرم سوالات
          </legend>
          <div className="flex flex-col gap-3">
            {questionFormsIsError ? (
              <ErrorComponentFallback
                error={questionFormsError}
                refetch={questionFormsRefetch}
              />
            ) : questionFormsLoading ? (
              <div className="flex flex-col gap-2">
                {new Array(10).fill('').map((_, index) => (
                  <Skeleton key={index} className="w-full h-20" />
                ))}
              </div>
            ) : questionForms?.forms && questionForms.forms.length > 0 ? (
              <div className="w-full max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-5">
                {questionForms.forms.map((qForm, index) => {
                  const isChecked = qForm.id === watch('question_form');
                  return (
                    <div
                      key={index}
                      className={cn(
                        'relative bg-white shadow shadow-primary/50 border rounded-l-2xl rounded-r-sm w-full flex flex-col py-3 pr-6 cursor-pointer',
                        isChecked && 'bg-primary/5 border-primary',
                      )}
                      onClick={() => setValue('question_form', qForm.id)}
                    >
                      <div className="absolute -top-2 -right-2 size-6 text-sm rounded-full bg-white text-primary border-2 border-primary flex items-center justify-center me-10">
                        {index + 1}
                      </div>
                      <div className="w-full flex items-center">
                        <div className="flex gap-2 items-center justify-center">
                          <p className="text-sm whitespace-nowrap text-gray-800 mb-0.5">
                            {qForm.title}
                          </p>
                        </div>
                        <div className="flex items-center justify-center gap-3 flex-1 mr-auto z-[3]">
                          <Button
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedQuestionFormModal(qForm.id);
                            }}
                          >
                            مشاهده سوالات
                          </Button>
                          {isChecked ? (
                            <div className="size-6 flex items-center justify-center bg-gray-100 shadow-sm border border-primary rounded-full">
                              <CheckIcon className="text-primary" />
                            </div>
                          ) : (
                            <div className="size-6 bg-gray-100 shadow-sm border border-primary rounded-full"></div>
                          )}
                        </div>
                      </div>
                      {isChecked && (
                        <div className="parallelogram w-1/2 h-8 bg-primary/10 mr-auto z-[1] absolute bottom-2 left-2"></div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center flex items-center justify-center flex-col py-20 gap-5">
                <p>لیست سوالات خالی میباشد.</p>
              </div>
            )}
          </div>
        </fieldset>
        <Modal
          isOpen={selectedQuestionFormModal !== undefined}
          onClose={() => setSelectedQuestionFormModal(undefined)}
          size="sm"
          title={`سوالات فرم شماره ${selectedQuestionFormModal}`}
          footer={
            <Button onClick={() => setSelectedQuestionFormModal(undefined)}>
              بستن
            </Button>
          }
        >
          <div className="p-5 overflow-auto max-h-[50vh]">
            {questionsIsError ? (
              <ErrorComponentFallback
                error={questionsError}
                refetch={questionsRefetch}
              />
            ) : questionsLoading ? (
              <div className="flex flex-col gap-2">
                {new Array(10).fill('').map((_, index) => (
                  <Skeleton key={index} className="w-full h-20" />
                ))}
              </div>
            ) : questions && questions.length > 0 ? (
              <div className="flex flex-col gap-5">
                {questions.map((question, index) => (
                  <div
                    key={index}
                    className="relative bg-white shadow shadow-primary/50 border rounded-l-2xl rounded-r-sm w-full flex flex-col p-2 pr-6 cursor-pointer"
                  >
                    <div className="absolute -top-2 -right-2 size-6 text-sm rounded-full bg-white text-primary border-2 border-primary flex items-center justify-center me-10">
                      {index + 1}
                    </div>
                    <div className="w-full flex items-center">
                      <div className="flex gap-2 items-center justify-center">
                        <p className="text-sm text-gray-800 mb-0.5">
                          {question}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center flex items-center justify-center flex-col py-5 gap-2">
                <ShieldQuestionIcon className="size-24 text-gray-300" />
                <p className="text-gray-500">
                  لیست سوالات برای این فرم نظرسنجی خالی میباشد.
                </p>
              </div>
            )}
          </div>
        </Modal>
      </div>
      <div className="w-full fixed bottom-0 right-0 flex items-center justify-center p-3 z-10">
        <div className="max-w-3xl flex items-center justify-end gap-5 w-full bg-white p-3 rounded-md shadow-md border-t">
          <Link to={appointmentRoutes.surveyForms}>
            <Button variant="outline" size="lg">
              بازگشت
            </Button>
          </Link>
          <Button
            className="flex-1 max-w-40"
            size="lg"
            onClick={makeSurveyFormHandler}
            isLoading={isPending}
          >
            {id ? 'بروزرسانی فرم نظرسنجی' : 'ثبت فرم نظرسنجی'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SurveyFormConfig;
