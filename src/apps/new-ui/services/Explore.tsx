import { appointmentClient } from "@/utils/axios-interceptor";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  IGetFarsiQuotes,
  ISubmitFeeling,
} from "@/apps/appointment/utils/types";

export const useGetBannerEvents = () =>
  useQuery({
    queryKey: ["EVENTS_BANNER"],
    queryFn: async () => {
      try {
        const response = await appointmentClient.get("/get_banner");
        return response.data?.banners || [];
      } catch (error) {
        console.error("Error fetching banners:", error);
        return [];
      }
    },
  });

export const useGetBannerStore = () =>
  useQuery({
    queryKey: ["STORE_BANNER"],
    queryFn: async () => {
      try {
        const response = await appointmentClient.get("/get_advertising_banner");
        return response.data?.banners || [];
      } catch (error) {
        console.error("Error fetching banners:", error);
        return [];
      }
    },
  });

export const useSubmitFeeling = () => {
  return useMutation({
    mutationFn: async (requestBody: ISubmitFeeling) =>
      await appointmentClient.post("/submit_feeling", requestBody),
  });
};

// Swal.fire({
//       icon: "success",
//       title: "خطا",
//       text: "ممنونم که از حالت بهم گفتی",
//     });

export const useGetFarsiQuotes = () =>
  useQuery({
    queryKey: ["FARSI_QUOTES"],
    queryFn: async (): Promise<IGetFarsiQuotes> => {
      const response = await appointmentClient.get("/get_farsi_quotes");
      return response.data;
    },
  });
