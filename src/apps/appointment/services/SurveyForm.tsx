import { appointmentClient } from '@/utils/axios-interceptor';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { appointmentQueryKeys } from '@appointment/utils/queryKeys';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ISurvey } from '@appointment/utils/types';
import { appointmentRoutes } from '@appointment/routes';
import toast from 'react-hot-toast';

export const useGetAllSurveyForms = () => {
  const [searchParams] = useSearchParams();
  const page = searchParams.get('page') ?? '1';
  return useQuery({
    queryKey: [appointmentQueryKeys.SURVEYFROMS, page],
    queryFn: async (): Promise<
      | {
          current_page: number;
          has_next: boolean;
          has_prev: boolean;
          pages: number;
          per_page: number;
          total: number;
          surveys: ISurvey[];
        }
      | undefined
    > => {
      const { data } = await appointmentClient.get(
        `/get_surveys_for_current_user/${page}`,
      );
      return data;
    },
  });
};
export const useGetSearchedSurveyForms = (searchKey?: string) => {
  return useQuery({
    queryKey: [appointmentQueryKeys.LOYALTY_CARDS, 'search', searchKey],
    queryFn: async (): Promise<
      | {
          surveys: ISurvey[];
          total: number;
        }
      | undefined
    > => {
      const { data } = await appointmentClient.post(`/search_surveys`, {
        search: searchKey,
      });
      return data;
    },
    enabled: !!searchKey,
  });
};
export const useGetSurveyFormById = (id?: string | number) => {
  return useQuery({
    queryKey: [appointmentQueryKeys.SURVEYFROMS, 'single', id],
    queryFn: async (): Promise<ISurvey | undefined> => {
      const { data } = await appointmentClient.get(
        `/get_survey_for_end_user/${id}`,
      );
      return data.survey;
    },
    enabled: !!id,
  });
};
export const useMakeSurveyForm = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  return useMutation({
    mutationFn: async (requestBody: {
      customer_name: string;
      customer_phone_number: string;
      question_form: number;
    }) => await appointmentClient.post('/make_survey_form', requestBody),
    onSuccess: (response) => {
      if (response.status >= 200 && response.status < 300) {
        toast.success(
          response.data.message ?? 'فرم نظر سنجی با موفقیت ایجاد گردید',
        );
        queryClient.invalidateQueries({
          queryKey: [appointmentQueryKeys.SURVEYFROMS],
        });
        navigate(appointmentRoutes.surveyForms);
      }
    },
  });
};
export const useDeleteSurveyForm = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) =>
      await appointmentClient.delete(`/delete_survey/${id}`),
    onSuccess: (response) => {
      if (response.status >= 200 && response.status < 300) {
        toast.success(response.data.message ?? 'فرم نظرسنجی با موفقیت حذف شد');
        queryClient.invalidateQueries({
          queryKey: [appointmentQueryKeys.SURVEYFROMS],
        });
      }
    },
  });
};
export const useGetAllQuestionForms = () => {
  return useQuery({
    queryKey: [appointmentQueryKeys.SURVEY_QUESTION_FROMS],
    queryFn: async (): Promise<
      | {
          forms: {
            id: number;
            title: string;
          }[];
        }
      | undefined
    > => {
      const { data } = await appointmentClient.get('/survey_forms');
      return data;
    },
  });
};
export const useGetQuestionFormById = (surveyFormQuestionId?: number) => {
  return useQuery({
    queryKey: [
      appointmentQueryKeys.SURVEY_QUESTION_FROMS,
      'questions',
      surveyFormQuestionId,
    ],
    queryFn: async (): Promise<string[] | undefined> => {
      const { data } = await appointmentClient.get(
        `/survey_form/${surveyFormQuestionId}`,
      );
      return data.questions;
    },
    enabled: !!surveyFormQuestionId,
  });
};
export const useGetSurveyChoicesById = (surveyFormQuestionId?: number) => {
  return useQuery({
    queryKey: [
      appointmentQueryKeys.SURVEY_QUESTION_FROMS,
      'choices',
      surveyFormQuestionId,
    ],
    queryFn: async (): Promise<string[] | undefined> => {
      const { data } = await appointmentClient.get(
        `/get_a_survey_choices/${surveyFormQuestionId}`,
      );
      return data.choices;
    },
    enabled: !!surveyFormQuestionId,
  });
};
export const useGetSurveyAverage = () => {
  return useQuery({
    queryKey: [appointmentQueryKeys.SURVEYFROMS, 'average'],
    queryFn: async (): Promise<
      | {
          average_score: number;
          percentage: number;
          survey_count: number;
          user_id: number;
        }
      | undefined
    > => {
      const { data } = await appointmentClient.get(`/get_user_survey_average`);
      return data;
    },
  });
};
