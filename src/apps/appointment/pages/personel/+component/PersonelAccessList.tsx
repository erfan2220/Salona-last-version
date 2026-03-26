import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import {
  useGetPersonelAccessList,
  useSetPersonelAccess,
} from '@appointment/services/Personel';
import { cn } from '@/utils/cn';
import { personelAccessTranslate } from '@appointment/utils/types';
import { useForm } from 'react-hook-form';
import { CheckCircleIcon, XCircleIcon } from 'lucide-react';

const PersonelAccessList = ({
  defaultValues,
  personelId,
  readonly,
}: {
  defaultValues: number[];
  personelId: number;
  readonly?: boolean;
}) => {
  const { data, isLoading } = useGetPersonelAccessList();
  const {
    reset,
    watch,
    setValue,
    handleSubmit,
    formState: { isDirty },
  } = useForm<{ accessList: number[] }>({
    defaultValues: {
      accessList: [],
    },
  });
  // ============================================
  // ================= READ =====================
  // ============================================
  const { mutate: setPersonelAccess, isPending: setPersonelAccessLoading } =
    useSetPersonelAccess();
  const setPersonelAccessHandler = handleSubmit((data) => {
    setPersonelAccess(
      { personel_id: personelId, accessibility: data.accessList },
      {
        onSuccess: (response) => {
          if (response.status >= 200 && response.status < 300) {
            reset(data, { keepDirty: false });
          }
        },
      },
    );
  });
  // ============================================
  const selectedValues = watch('accessList');
  useEffect(() => {
    reset({
      accessList: defaultValues,
    });
  }, [defaultValues]);
  // ============================================
  return (
    <div className="grid grid-cols-2 gap-2 my-3">
      {isLoading ? (
        new Array(12)
          .fill('')
          .map((_, index) => <Skeleton className="h-10" key={index} />)
      ) : data ? (
        Object.keys(data).map((key, index) => {
          const isChecked = selectedValues.includes(+key);
          return (
            <label
              key={index}
              className={cn(
                'flex items-center gap-2 border p-1 rounded-md',
                isChecked ? 'bg-primary/10' : 'bg-gray-50',
              )}
            >
              {readonly ? (
                isChecked ? (
                  <CheckCircleIcon className="text-green-500 size-5" />
                ) : (
                  <XCircleIcon className="text-red-500 size-5" />
                )
              ) : (
                <input
                  type="checkbox"
                  className="size-4 accent-primary"
                  checked={isChecked}
                  onChange={() => {
                    if (isChecked) {
                      const newList = [...selectedValues].filter(
                        (item) => item !== +key,
                      );
                      setValue('accessList', newList, {
                        shouldDirty: true,
                      });
                    } else {
                      setValue('accessList', [...selectedValues, +key], {
                        shouldDirty: true,
                      });
                    }
                  }}
                />
              )}
              <p className="flex-1 text-sm leading-5">
                {
                  personelAccessTranslate[
                    +key as keyof typeof personelAccessTranslate
                  ]
                }
              </p>
            </label>
          );
        })
      ) : (
        <></>
      )}
      {isDirty && (
        <>
          <Button
            onClick={setPersonelAccessHandler}
            isLoading={setPersonelAccessLoading}
            className="mt-5"
          >
            بروزرسانی دسترسی‌ها
          </Button>
          <Button
            variant="outline"
            className="mt-5"
            onClick={() => {
              reset(
                {
                  accessList: defaultValues,
                },
                {
                  keepDirty: false,
                },
              );
            }}
          >
            لغو
          </Button>
        </>
      )}
    </div>
  );
};

export default PersonelAccessList;
