import { Dispatch, SetStateAction } from 'react';
import { ISurvey } from '@/apps/appointment/utils/types';
import { Button } from '@/components/ui/button';
import { Modal } from '@/components/ui/modal';
import {
  useGetQuestionFormById,
  useGetSurveyChoicesById,
} from '@/apps/appointment/services/SurveyForm';
import { ErrorComponentFallback } from '@/components/ErrorComponentFallback';
import { Skeleton } from '@/components/ui/skeleton';
import { ShieldQuestionIcon } from 'lucide-react';

type Props = {
  selectedSurvey?: ISurvey;
  setSelectedSurvey: Dispatch<SetStateAction<ISurvey | undefined>>;
};

const SurveyFormResponsesModal = ({
  selectedSurvey,
  setSelectedSurvey,
}: Props) => {
  const {
    data: questions,
    isLoading: questionsLoading,
    error: questionsError,
    isError: questionsIsError,
    refetch: questionsRefetch,
  } = useGetQuestionFormById(selectedSurvey?.question_form);
  const {
    data: choices,
    isLoading: choicesLoading,
    // error: choicesError,
    // isError: choicesIsError,
    // refetch: choicesRefetch,
  } = useGetSurveyChoicesById(selectedSurvey?.question_form);
  return (
    <Modal
      isOpen={!!selectedSurvey}
      onClose={() => setSelectedSurvey(undefined)}
      size="md"
      title={`پاسخ های ${selectedSurvey?.customer_name}`}
      footer={
        <Button onClick={() => setSelectedSurvey(undefined)}>بستن</Button>
      }
    >
      <div className="p-5 overflow-auto max-h-[50vh]">
        {selectedSurvey ? (
          <div>
            {questionsIsError ? (
              <ErrorComponentFallback
                error={questionsError}
                refetch={questionsRefetch}
              />
            ) : questionsLoading || choicesLoading ? (
              <div className="flex flex-col gap-2">
                {new Array(10).fill('').map((_, index) => (
                  <Skeleton key={index} className="w-full h-20" />
                ))}
              </div>
            ) : questions && questions.length > 0 ? (
              <div className="flex flex-col gap-5">
                {questions.map((question, index) => {
                  const answerIndex = selectedSurvey[
                    `question_${index + 1}` as keyof ISurvey
                  ] as number;
                  const answer =
                    choices && answerIndex ? choices[answerIndex - 1] : '--';
                  return (
                    <div
                      key={index}
                      className="relative bg-white shadow shadow-primary/50 border rounded-l-2xl rounded-r-sm w-full flex flex-col p-2 pr-6 cursor-pointer"
                    >
                      <div className="absolute -top-2 -right-2 size-6 text-sm rounded-full bg-white text-primary border-2 border-primary flex items-center justify-center me-10">
                        {index + 1}
                      </div>
                      <div className="w-full flex items-center">
                        <div className="flex flex-col gap-2">
                          <p className="text-sm text-gray-800 mb-0.5">
                            {question}
                          </p>
                          <hr />
                          <p className="font-bold">
                            <span className="text-primary">پاسخ: </span>
                            {answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
                <div className="relative bg-primary/10 shadow shadow-primary/50 border rounded-md w-full flex flex-col p-4 cursor-pointer">
                  <p className="font-bold break-word text-lg">
                    <span className="text-primary">نظر پایانی: </span>
                    {selectedSurvey.final_comment || '--'}
                  </p>
                </div>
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
        ) : (
          <></>
        )}
      </div>
    </Modal>
  );
};

export default SurveyFormResponsesModal;
