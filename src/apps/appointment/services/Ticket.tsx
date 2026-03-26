import { toast } from 'react-hot-toast';
import { appointmentClient } from '@/utils/axios-interceptor';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { appointmentRoutes } from '@appointment/routes';
import type { ITicket, ISingleTicket } from '@appointment/utils/types';
import { appointmentQueryKeys } from '../utils/queryKeys';

export const useGetUserTickets = () => {
  const [searchParams] = useSearchParams();
  const page = searchParams.get('page') ?? '1';
  return useQuery({
    queryKey: [appointmentQueryKeys.TICKETS, page],
    queryFn: async (): Promise<
      | {
          current_page: number;
          has_next: boolean;
          has_prev: boolean;
          pages: number;
          per_page: number;
          total: number;
          tickets: ITicket[];
        }
      | undefined
    > => {
      const { data } = await appointmentClient.get(
        `/get_tickets_for_user/${page}`,
      );
      return data;
    },
  });
};
export const useGetTicketById = (ticketId?: string) => {
  return useQuery({
    queryKey: [appointmentQueryKeys.TICKETS, 'single', ticketId],
    queryFn: async (): Promise<ISingleTicket | undefined> => {
      const { data } = await appointmentClient.get(
        `/get_a_ticket_for_user/${ticketId}`,
      );
      return data.ticket;
    },
    enabled: !!ticketId,
  });
};
export const useSetTicket = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (requestBody: { subject: string; content: string }) =>
      await appointmentClient.post('/set_ticket_for_user', requestBody),
    onSuccess: (response) => {
      if (response.status >= 200 && response.status < 300) {
        toast.success(response.data.message ?? 'تیکت با موفقیت ثبت گردید');
        queryClient.invalidateQueries({
          queryKey: [appointmentQueryKeys.TICKETS],
        });
        navigate(appointmentRoutes.support_tickets);
      }
    },
  });
};
export const useReplyTicket = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (requestBody: { ticket_id: string; content: string }) =>
      await appointmentClient.post(
        '/reply_to_an_spesific_ticket_for_user',
        requestBody,
      ),
    onSuccess: (response, { ticket_id }) => {
      if (response.status >= 200 && response.status < 300) {
        toast.success(response.data.message ?? 'پاسخ با موفقیت ثبت گردید');
        queryClient.invalidateQueries({
          queryKey: [appointmentQueryKeys.TICKETS, 'single', ticket_id],
        });
      }
    },
  });
};
