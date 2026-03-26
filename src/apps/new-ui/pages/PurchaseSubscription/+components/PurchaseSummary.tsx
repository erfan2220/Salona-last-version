import { IProduct } from "@/apps/appointment/utils/types";
import { useGetAllProducts } from "@/apps/new-ui/services/PurchaseSubscription";
import { useEffect, useState } from "react";
import PurchaseCard from "./PurchaseCard";

const PurchaseSummary = () => {
  const { data: products, isLoading, isError } = useGetAllProducts();
  const [selectedProduct, setSelectedProduct] = useState<IProduct | null>(null);

  useEffect(() => {
    if (products && products.length > 0) {
      //  ===get from localstorage
      const storedProductId = Number(localStorage.getItem("selectedProductId"));

      //  ====find product
      const found = products.find((product) => product.id === storedProductId);

      if (found) {
        setSelectedProduct(found);
      }
    }
  }, [products]);

  if (isLoading) {
    return <p>در حال بارگذاری...</p>;
  }

  if (isError || !products) {
    return <p>خطا در دریافت محصول</p>;
  }

  if (!selectedProduct) {
    return <p>محصولی انتخاب نشده است</p>;
  }
  return (
    <div className=" mt-16 flex  items-center justify-center mb-16">
      <div className="w-full max-w-2xl px-4">
        <div className="fixed left-0 px-4 bg-white z-50 top-0 pt-16 right-0 max-w-2xl items-center justify-center mb-14 flex flex-col mx-auto ">
          <p className="text-[#AA00FF] text-xl mb-4 font-bold">خلاصه سفارش</p>
        </div>
        <div className="w-full fixed left-0 right-0 items-center justify-center mx-auto z-40 mt-10 bg-gradient-to-b from-white to-white/10 h-12" />

        <div className="mt-32">
          <PurchaseCard product={selectedProduct} />
        </div>
      </div>
    </div>
  );
};

export default PurchaseSummary;
