import { IProduct } from "@/apps/appointment/utils/types";
import {
  useBuySubscription,
  useCheckDiscountCode,
  useGetAllProducts,
} from "@/apps/new-ui/services/PurchaseSubscription";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { XIcon } from "lucide-react";
import { numberOnInputHandler } from "@/utils/fa-to-en-numbers";
import {
  accountingColors,
  loyaltyColors,
  messageColors,
  opinionColors,
  repairColors,
  visitColors,
} from "./Colors";

const PurchaseCard = ({ product }: { product: IProduct }) => {
  const { data: products } = useGetAllProducts();
  const foundProduct =
    products?.find((foundProduct) => foundProduct.id === product.id) || product;

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<{ discountCode: string }>({
    defaultValues: { discountCode: "" },
  });

  // payment
  const { mutate: buySubscription, isPending: buySubscriptionPending } =
    useBuySubscription();
  const buySubscriptionHandler = handleSubmit((data) => {
    buySubscription({
      discount_code: data.discountCode,
      product_id: +product.id,
    });
  });

  // discount
  const {
    data: checkDiscountCodeData,
    mutate: checkDiscountCode,
    isPending: checkDiscountCodePending,
    reset: resetCheckDiscountCode,
  } = useCheckDiscountCode();
  const checkDiscountCodeHandler = handleSubmit((data) => {
    checkDiscountCode({
      product_id: +product.id,
      discount_code: data.discountCode,
    });
  });

  // price
  const productPrice = useMemo(
    () =>
      foundProduct
        ? foundProduct.price_after_discount ?? foundProduct.price
        : 0,
    [foundProduct]
  );

  const taxAmount = useMemo(
    () => (foundProduct ? productPrice * (foundProduct.tax / 100) : 0),
    [foundProduct, productPrice]
  );

  const finalPrice = useMemo(() => {
    return checkDiscountCodeData
      ? checkDiscountCodeData.final_price_with_tax
      : productPrice + taxAmount;
  }, [checkDiscountCodeData, productPrice, taxAmount]);

  const getProductColors = (productName: string) => {
    if (productName.includes("وفاداری")) {
      return loyaltyColors;
    } else if (productName.includes("نظر")) {
      return opinionColors;
    } else if (productName.includes("حسابداری")) {
      return accountingColors;
    } else if (productName.includes("پیام")) {
      return messageColors;
    } else if (productName.includes("ترمیم")) {
      return repairColors;
    } else if (productName.includes("ویزیت")) {
      return visitColors;
    }
    // default color
    return {
      bgColorBack1: "#AB5CAC",
      bgColorBack2: "#EEDDEE",
      bgColorFront1: "#EEDDEA",
      bgColorFront2: "#FFFFFF",
      borderColor: "#A05CAC",
    };
  };
  const colors = getProductColors(product.name);

  return (
    <div
      key={foundProduct.id}
      className="rounded-[16px] shadow-sm flex items-center justify-center mx-auto mb-24 gap-4 w-full max-w-xl"
      style={{
        background: `linear-gradient(to bottom, ${colors.bgColorBack1}, ${colors.bgColorBack2})`,
      }}
    >
      <div
        className="w-[calc(100%-4px)] h-[calc(100%-4px)] my-0.5 rounded-[16px] flex flex-col items-center justify-center"
        style={{
          background: `linear-gradient(to bottom, ${colors.bgColorFront1}, ${colors.bgColorFront2})`,
        }}
      >
        {/* image */}
        <img
          src={import.meta.env.VITE_APP_API_URL + foundProduct.banner}
          alt={foundProduct.name}
          className="w-[230px] h-[230px] object-contain"
        />
        {/* <div className="rounded-full p-8 border-4 border-[#4B81C080] -mt-20 z-10 bg-gradient-to-t from-[#D9E5F2] to-[#FFFFFF]">
          <img
            src={import.meta.env.VITE_APP_API_URL + foundProduct.banner}
            alt={foundProduct.name}
            className="w-36 h-36 object-contain"
          />
        </div> */}

        {/* information */}
        <div className="w-full px-4 flex flex-col bg-white rounded-t-2xl mt-8 items-center justify-center">
          <h4 className="font-semibold text-lg text-[#000000E5]">
            {foundProduct.name}
          </h4>

          {/* cost part */}
          {foundProduct.price_after_discount !== null ? (
            <div className="flex flex-col items-center justify-center">
              <div className="flex gap-2 items-center justify-center">
                <p className="text-[#067A57] text-base">
                  {foundProduct.price_after_discount.toLocaleString("fa-IR")}
                </p>
                <p className="text-[#067A57] text-sm">تومان</p>
              </div>
              <p className="text-sm text-[#999999] line-through">
                {foundProduct.price.toLocaleString("fa-IR")}
              </p>
            </div>
          ) : (
            <div className="flex flex-row gap-2 items-center justify-center">
              <p className="text-[#067A57] text-base">
                {foundProduct.price.toLocaleString("fa-IR")}
              </p>
              <p className="text-[#067A57] text-sm">تومان</p>
            </div>
          )}

          {/* discount part */}
          <div className="relative w-full border-2 mt-10 border-[#0000001A] rounded-2xl p-2">
            <span className="text-[#000000E5] font-semibold absolute right-4 -top-3.5 bg-white z-10 px-2">
              کد تخفیف
            </span>
            <p className="mt-4 text-[#00000099] text-sm">
              در صورت داشتن کد تخفیف، آن را وارد نمایید.
            </p>

            <div className=" relative flex w-full items-start gap-2 mt-4">
              <div className="flex flex-col flex-1">
                <Input
                  className={
                    checkDiscountCodeData?.discounted_amount > 0
                      ? "bg-green-50 border-green-500 text-green-700 !opacity-95"
                      : ""
                  }
                  placeholder="کد تخفیف"
                  {...register("discountCode", {
                    maxLength: {
                      value: 8,
                      message: "حداکثر تعداد کاراکتر مجاز 8 حرف میباشد",
                    },
                  })}
                  disabled={!!checkDiscountCodeData?.discounted_amount}
                  error={errors.discountCode}
                  onInput={numberOnInputHandler}
                />
                {checkDiscountCodeData?.discounted_amount > 0 && (
                  <p className="text-green-500 text-sm mt-2 px-2">
                    کد تخفیف اعمال شد.
                  </p>
                )}
              </div>

              {checkDiscountCodeData?.discounted_amount > 0 ? (
                <Button
                  onClick={() => {
                    setValue("discountCode", "");
                    resetCheckDiscountCode();
                  }}
                  variant="destructive"
                  className="h-10 "
                >
                  حذف کد
                  <XIcon className="mr-2 h-4 w-4" />
                </Button>
              ) : (
                <Button
                  onClick={checkDiscountCodeHandler}
                  isLoading={checkDiscountCodePending}
                  className="h-[35px] bg-gradient-to-t items-center justify-center top-1 from-[#AA00FF] to-[#E6B4FF] px-8 rounded-full absolute left-1"
                >
                  ثبت
                </Button>
              )}
            </div>
          </div>

          <div className="relative w-full border-2 mt-8 mb-4 border-[#0000001A] rounded-2xl p-2">
            <span className="text-[#000000E5] font-semibold absolute right-4 -top-3.5 bg-white z-10 px-2">
              قابل پرداخت
            </span>

            <div className="flex justify-between items-center mt-4">
              <p className="text-[#00000099]">هزینه محصول</p>
              <div className="flex gap-2 items-center">
                <p className="text-[#00000099] text-sm">
                  {productPrice.toLocaleString("fa-IR")}
                </p>
                <p className="text-[#00000099] text-sm">تومان</p>
              </div>
            </div>

            <div className="flex justify-between items-center mt-4">
              <p className="text-[#00000099]">مالیات بر ارزش افزوده</p>
              <div className="flex gap-2 items-center">
                <p className="text-[#00000099] text-sm">
                  {taxAmount.toLocaleString("fa-IR")}
                </p>
                <p className="text-[#00000099] text-sm">تومان</p>
              </div>
            </div>

            <div className="flex justify-between items-center mt-4">
              <p className="text-[#00000099]">تخفیف</p>
              <div className="flex gap-2 items-center">
                <p className="text-[#00000099] text-sm">
                  {checkDiscountCodeData?.discounted_amount?.toLocaleString(
                    "fa-IR"
                  ) || "۰"}
                </p>
                <p className="text-[#00000099] text-sm">تومان</p>
              </div>
            </div>

            <div className="flex justify-between items-center mt-4 pt-4 border-t border-[#0000001A]">
              <p className="font-semibold text-[#000000E5]">جمع کل</p>
              <div className="flex gap-2 items-center">
                <p className="font-semibold text-[#000000E5]">
                  {finalPrice.toLocaleString("fa-IR")}
                </p>
                <p className="font-semibold text-[#000000E5]">تومان</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full max-w-2xl z-20 left-0 right-0 fixed bottom-20 mx-auto items-center justify-center px-4">
        <Button
          className="w-full rounded-full py-6 text-lg font-bold bg-gradient-to-t from-[#067A57] to-[#0BDA9C] hover:from-[#056a4a] hover:to-[#0acd93]"
          onClick={buySubscriptionHandler}
          isLoading={buySubscriptionPending}
        >
          پرداخت
        </Button>
      </div>
    </div>
  );
};

export default PurchaseCard;
