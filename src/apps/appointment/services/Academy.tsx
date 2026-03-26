import { appointmentClient } from '@/utils/axios-interceptor';
import { useQuery } from '@tanstack/react-query';
import { appointmentQueryKeys } from '@appointment/utils/queryKeys';
import { IAcademyCategory } from '../utils/types';

export const useGetAcademyMovies = () =>
{

  return useQuery({
    queryKey: [appointmentQueryKeys.ACADEMY_MOVIES],
    queryFn: async (): Promise<IAcademyCategory | undefined> => {
      const { data } = await appointmentClient.get('/get_salona_academy_list');
     return data
    },
  });
};
