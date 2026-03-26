import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { allCards } from "../CardsDesign";

const SubmitCard = () => {
  const navigate = useNavigate();

  const [salonName, setSalonName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardID, setCardID] = useState("");
  const [introduceText, setIntroduceText] = useState("");
  const [isProvinceSelected, setIsProvinceSelected] = useState(false);
  const [isCitySelected, setIsCitySelected] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchTermCity, setSearchTermCity] = useState("");
  const [telegram, setTelegram] = useState("");
  const [instagram, setInstagram] = useState("");
  const [address, setAddress] = useState("");
  const [whatsUp, setWhatsUp] = useState("");
  const [selectedPhysicalCardID, setSelectedPhysicalCardID] = useState(0);
  const [isChecked, setIsChecked] = useState(false);
  const [isPhysicalCardOpen, setIsPhysicalCardOpen] = useState(false);
  const [selectedProvince, setSelectedProvince] = useState("استان");
  const [selectedCity, setSelectedCity] = useState("شهر");

  useEffect(() => {
    setSalonName(localStorage.getItem("salonNameDesignCard") || "");
    setCardID(localStorage.getItem("selectedCardID") || "");
    setPhoneNumber(localStorage.getItem("phoneNumberDesignCard") || "");
    setCardNumber(localStorage.getItem("cardNumberDesignCard") || "");
    setIntroduceText(localStorage.getItem("introduceTextDesignCard") || "");
    setIsProvinceSelected(
      localStorage.getItem("isProvinceSelectedDesignCard") === "true"
    );
    setIsCitySelected(
      localStorage.getItem("isCitySelectedDesignCard") === "true"
    );
    setSearchTerm(localStorage.getItem("searchTermDesignCard") || "");
    setSearchTermCity(localStorage.getItem("searchTermCityDesignCard") || "");
    setTelegram(localStorage.getItem("telegramDesignCard") || "");
    setInstagram(localStorage.getItem("instagramDesignCard") || "");
    setAddress(localStorage.getItem("addressDesignCard") || "");
    setWhatsUp(localStorage.getItem("whatsUpDesignCard") || "");
    setSelectedPhysicalCardID(
      Number(localStorage.getItem("selectedPhysicalCardIDDesignCard") || 0)
    );
    setIsChecked(localStorage.getItem("isCheckedDesignCard") === "true");
    setIsPhysicalCardOpen(
      localStorage.getItem("isPhysicalCardOpenDesignCard") === "true"
    );
    setSelectedProvince(
      localStorage.getItem("selectedProvinceDesignCard") || "استان"
    );
    setSelectedCity(localStorage.getItem("selectedCityDesignCard") || "شهر");
  }, []);

  const findCard = allCards.find((card) => card.id === Number(cardID));

  console.log(salonName);
  console.log(phoneNumber);
  console.log(cardNumber);
  console.log(introduceText);
  console.log(isProvinceSelected);
  console.log(isCitySelected);
  console.log(searchTerm);
  console.log(searchTermCity);
  console.log(telegram);
  console.log(instagram);
  console.log(address);
  console.log(whatsUp);
  console.log(selectedPhysicalCardID);
  console.log(isChecked);
  console.log(isPhysicalCardOpen);
  console.log(selectedProvince);
  console.log(selectedCity);
  return (
    <div className="px-2">
      <p className="text-[#2D0A48] text-center font-semibold">
        کارت شما در نهایت به این صورت نمایش داده خواهد شد. در صورت تایید، دکمه
        تایید نهایی را بزنید
      </p>
      <div>
        <img src={findCard?.banner} alt="banner" />
      </div>

      <div className="fixed bottom-4 right-2 left-2 w-full flex items-center justify-center gap-4 px-4">
        <button
          onClick={() => navigate("/visit-card")}
          className="w-1/3 py-3 bg-white border-2 border-[#C73A3A] text-lg text-[#C73A3A] rounded-full font-semibold"
        >
          انصراف
        </button>
        <button className="w-2/3 py-3 text-white flex gap-2 items-center justify-center text-lg rounded-full font-semibold bg-gradient-to-t from-[#AA00FF] to-[#E6B4FF]">
          تایید نهایی
        </button>
      </div>
    </div>
  );
};

export default SubmitCard;
