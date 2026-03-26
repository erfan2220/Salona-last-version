import { useQuery } from '@tanstack/react-query';
import { appointmentQueryKeys } from '../utils/queryKeys';
import { ISMSPattern } from '../utils/types';
import { appointmentClient } from '@/utils/axios-interceptor';
import { SMSPatternGroupKeyEnum } from '../utils/enums';

export const useGetSMSPatterns = () => {
  return useQuery({
    queryKey: [appointmentQueryKeys.SMS_PATTERNS],
    queryFn: async (): Promise<
      Record<SMSPatternGroupKeyEnum, Array<ISMSPattern>> | undefined
    > => {
      const { data: smsPatternsCountObject } = await appointmentClient.get(
        '/get_sms_patterns_count',
      );
      const { data } = await appointmentClient.get<
        Record<SMSPatternGroupKeyEnum, Record<string, string>> | undefined
      >('/get_sms_patterns');
      const result: Record<SMSPatternGroupKeyEnum, Array<ISMSPattern>> = {
        appointment_with_service_sms_pattern: [],
        appointment_with_service_sms_pattern_visit_card: [],
        appointment_without_service_sms_pattern: [],
        appointment_without_service_sms_pattern_visit_card: [],
        change_appointment_sms_pattern: [],
        change_appointment_sms_pattern_visit_card: [],
        group_discount_sms_pattern_amount: [],
        group_discount_sms_pattern_percentage: [],
        loyalty_sms_pattern: [],
        reminder_sms_pattern: [],
        reminder_sms_pattern_visit_card: [],
        repair_discount_sms_pattern_amount: [],
        repair_discount_sms_pattern_percentage: [],
        repair_sms_pattern: [],
        repair_sms_pattern_visit_card: [],
        reserved_sms_pattern: [],
        welcome_sms_pattern: [],
      };
      if (data) {
        Object.entries(data).map(([groupKey, patterns]) => {
          const array: Array<ISMSPattern> = [];
          Object.entries(patterns).map(([id, text]) => {
            array.push({
              id,
              text,
              smsCount: smsPatternsCountObject?.[id] ?? 1, // Default value for sms counts is 1 to prevent possible errors
            });
          });
          result[groupKey as SMSPatternGroupKeyEnum] = array;
        });
      }
      return result;
    },
  });
};
