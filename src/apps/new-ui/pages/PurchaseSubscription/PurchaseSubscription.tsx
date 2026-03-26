import { useGetAllProducts } from "../../services/PurchaseSubscription";
import microphoneIcon from "../../assets/PurchaseSubscription/microphone.svg";
import searchIcon from "../../assets/PurchaseSubscription/Search.svg";
import { useNavigate } from "react-router-dom";
import { MoveLeft } from "lucide-react";
import { useEffect, useState } from "react";
import {
  loyaltyColors,
  opinionColors,
  accountingColors,
  messageColors,
  repairColors,
  visitColors,
} from "./+components/Colors";

const PurchaseSubscription = () => {
  const [searchTerm, setSearchTerm] = useState("");
  useEffect(() => {
    return () => {
      // if (!window.location.pathname.includes("/purchase-subscription")) {
      //   localStorage.removeItem("selectedProductId");
      // }
      if (!window.location.pathname.includes("/purchase-summary")) {
        localStorage.removeItem("selectedProductId");
      }
    };
  }, []);
  const { data: products, isLoading, isError } = useGetAllProducts();
  const [enableBtn, setEnableBtn] = useState(false);
  const navigate = useNavigate();

  if (isLoading) {
    return <p>در حال بارگذاری...</p>;
  }

  if (isError || !products) {
    return <p>خطا در دریافت محصولات</p>;
  }

  const foundProduct = products.filter((product) => {
    if (!searchTerm.trim()) return true;
    const term = searchTerm.trim().toLowerCase();
    return product.name.toLowerCase().includes(term);
  });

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

  const handleClick = (productId: number) => {
    localStorage.setItem("selectedProductId", productId.toString());
    setEnableBtn(true);
    console.log("ذخیره شد:", productId);
  };

  return (
    <div className="mt-16 flex items-center justify-center mb-36">
      <div className="w-full max-w-2xl px-4">
        <div className="fixed left-0 px-4 bg-white z-50 top-0 pt-16 right-0 max-w-2xl items-center justify-center mb-14 flex flex-col mx-auto ">
          <p className="text-[#AA00FF] text-xl mb-4 font-bold">خرید اشتراک</p>
          <div className="relative w-full">
            <img
              src={searchIcon}
              alt="search icon"
              className="w-[22px] h-[22px] absolute right-2 top-2"
            />
            <img
              src={microphoneIcon}
              alt="microphone icon"
              className="w-[22px] h-[22px] absolute left-2 top-2 "
            />
            <input
              type="text"
              placeholder="جستجو"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#7878801F] py-2 rounded-full px-10"
            />
          </div>
        </div>
        <div className="w-full fixed left-0 right-0 items-center justify-center mx-auto z-40 mt-20 bg-gradient-to-b from-white to-white/10 h-12" />
        <div className="mt-40 grid grid-cols-1 s:grid-cols-2 gap-4">
          {foundProduct?.map((product) => {
            const colors = getProductColors(product.name);
            return (
              <div
                key={product.id}
                className="rounded-lg h-[350px] shadow-sm flex items-center mb-12 justify-center gap-4 w-full "
                style={{
                  background: `linear-gradient(to bottom, ${colors.bgColorBack1}, ${colors.bgColorBack2})`,
                }}
                onClick={() => handleClick(product.id)}
              >
                <div
                  className="w-[calc(100%-4px)] h-[calc(100%-4px)] my-0.5 rounded-lg flex flex-col items-center justify-center "
                  style={{
                    background: `linear-gradient(to bottom, ${colors.bgColorFront1}, ${colors.bgColorFront2})`,
                  }}
                >
                  <img
                    src={import.meta.env.VITE_APP_API_URL + product.banner}
                    alt={product.name}
                    className="w-36 h-36 object-contain"
                  />
                  {/* <div
                    className="rounded-full p-8 border-4 -mt-24 z-10"
                    style={{
                      borderColor: colors.borderColor,
                      background: `linear-gradient(to top, ${colors.bgColorFront1}, ${colors.bgColorFront2})`,
                    }}
                  >
                    <img
                      src={import.meta.env.VITE_APP_API_URL + product.banner}
                      alt={product.name}
                      className="w-36 h-36 object-contain"
                    />
                  </div> */}
                  <div className="flex flex-col w-full rounded-t-2xl bg-white pt-4 pb-8 mt-8 items-center justify-center">
                    <h4 className="font-semibold text-lg text-[#000000E5]">
                      {product.name}
                    </h4>
                    <div className="flex w-full items-center justify-between px-4 gap-4 mt-4">
                      <div className="w-full">
                        <button
                          onClick={() => navigate("/purchase-summary")}
                          className="w-full flex items-center justify-center text-center gap-2 bg-gradient-to-t from-[#AA00FF] to-[#D37AFF] text-white text-base font-semibold h-11 rounded-full"
                        >
                          خرید <MoveLeft color="white" width={20} height={16} />
                        </button>
                      </div>
                      <div className="w-full">
                        {product.price_after_discount !== null ? (
                          <div className="flex flex-col items-center justify-center">
                            <div className="flex gap-2 items-center justify-center">
                              <p className="text-[#067A57] text-base">
                                {product.price_after_discount.toLocaleString()}
                              </p>
                              <p className="text-[#067A57] text-sm">تومان</p>
                            </div>
                            <p className="text-sm text-[#999999] line-through">
                              {product.price.toLocaleString()}
                            </p>
                          </div>
                        ) : (
                          <div className="flex flex-row gap-2 items-center justify-center">
                            <p className="text-[#067A57] text-base">
                              {product.price.toLocaleString()}
                            </p>
                            <p className="text-[#067A57] text-sm">تومان</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="w-full max-w-2xl z-20 left-0 right-0 fixed bottom-28 mx-auto items-center justify-center px-4">
          {enableBtn ? (
            <button
              className="w-full py-4 text-white font-bold text-lg bg-gradient-to-t from-[#067A57] to-[#0BDA9C] rounded-full"
              onClick={() => navigate("/purchase-summary")}
            >
              خرید
            </button>
          ) : (
            <button
              disabled={true}
              className="w-full py-4 text-white font-bold text-lg bg-gradient-to-t from-[#626f6b] to-[#dbf2eb] rounded-full"
              onClick={() => navigate("/purchase-summary")}
            >
              خرید
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default PurchaseSubscription;
