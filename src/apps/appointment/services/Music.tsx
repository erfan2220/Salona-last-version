import { appointmentClient } from '@/utils/axios-interceptor';
import { useQuery } from '@tanstack/react-query';
import { appointmentQueryKeys } from '@appointment/utils/queryKeys';
import { IPlayList } from '../utils/types';

export const useGetMusicList = () => {
  return useQuery({
    queryKey: [appointmentQueryKeys.MUSIC_LIST],
    queryFn: async (): Promise<Array<IPlayList> | undefined> => {
      const { data } = await appointmentClient.get<
        Record<string, Array<string>>
      >('/get_music_list');
      const result = Object.entries(data).map(([key, value], index) => ({
        id: `p${index}`,
        title: key,
        musics: value.map((m, mIndex) => ({
          id: `m${mIndex}`,
          addrress: m,
        })),
      }));
      return result;
    },
  });
};
