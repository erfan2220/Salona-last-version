// import profileIconSmall from "../assets/profileIconSmall.svg";
// import profileIconBig from "../assets/profileIconBig.svg";
// import shareIconSmall from "../assets/shareIconSmall.svg";
// import shareIconBig from "../assets/shareIconBig.svg";
// import salonaIconSmall from "../assets/salonaIconSmall.svg";
// import salonaIconBig from "../assets/salonaIconBig.svg";
// import reportIconSmall from "../assets/reportIconSmall.svg";
// import reportIconBig from "../assets/reportIconBig.svg";
// import appointmentIconSmall from "../assets/appointmentIconSmall.svg";
// import appointmentIconBig from "../assets/appointmentIconBig.svg";
// import "./NavigationBar.css";

// import { useState } from "react";
// import { Link } from "react-router-dom";

// const NavigationBar = () => {
//   const menu = [
//     {
//       title: "نمایه",
//       smallIcon: profileIconSmall,
//       bigIcon: profileIconBig,
//       link: "/profile",
//       dist: "translate-x-64",
//     },
//     {
//       title: "اشتراک",
//       smallIcon: shareIconSmall,
//       bigIcon: shareIconBig,
//       link: "/share",
//       dist: "translate-x-32",
//     },
//     {
//       title: "سالونا",
//       smallIcon: salonaIconSmall,
//       bigIcon: salonaIconBig,
//       link: "/explore",
//       dist: "translate-x-0",
//     },
//     {
//       title: "گزارش",
//       smallIcon: reportIconSmall,
//       bigIcon: reportIconBig,
//       link: "/report",
//       dist: "-translate-x-32",
//     },
//     {
//       title: "نوبت",
//       smallIcon: appointmentIconSmall,
//       bigIcon: appointmentIconBig,
//       link: "/appointments",
//       dist: "-translate-x-64",
//     },
//   ];

//   const [active, setActive] = useState(0);

//   return (
//     <div className="max-w-2xl box-border mx-auto fixed bottom-2 left-1/2 -translate-x-1/2 w-full z-50">
//       <div className="w-full bg-gradient-to-t from-[#FFFFFF] to-[#F7F7F7] h-[4.2rem] px-6 rounded-full  shadow-container">
//         <ul className="flex relative items-center justify-around">
//           {/* <span
//               className={`${menu[active].dist} nav-indicator border-2 duration-500 border-gray-200 bg-red-200 h-16 w-16 absolute -top-6 rounded-full`}
//             ></span> */}
//           {menu.map((item, index) => (
//             <i key={index}>
//               <Link
//                 to={item.link}
//                 className="flex flex-col items-center text-center pt-4"
//                 onClick={() => setActive(index)}
//               >
//                 {active === index ? (
//                   <span className="relative -mt-14 duration-300 rounded-full p-3 border-2 bg-red-300">
//                     <span className="w-3.5 h-3.5 bg-transparent shadow-navShadow absolute top-5 -left-[20px] rounded-tr-[11px]"></span>
//                     {/* <span className="-mt-12 duration-500 z-10"> */}
//                     <img src={item.bigIcon} alt="icon" />
//                     <span className="w-3.5 h-3.5 bg-red-700 absolute top-4 -right-[15px] rounded-tl-[11px]"></span>
//                   </span>
//                 ) : (
//                   <span>
//                     <img src={item.smallIcon} alt="icon" />
//                   </span>
//                 )}

//                 <span
//                   className={` ${
//                     active === index ? "hidden" : "text-[] text-sm not-italic"
//                   }`}
//                 >
//                   {item.title}
//                 </span>
//               </Link>
//             </i>
//           ))}
//         </ul>
//       </div>
//     </div>
//   );
// };

// export default NavigationBar;

import { useEffect, useState } from "react";

import profileIconSmall from "../assets/profileIconSmall.svg";
import profileIconBig from "../assets/profileIconBig.svg";
import shareIconSmall from "../assets/shareIconSmall.svg";
import shareIconBig from "../assets/shareIconBig.svg";
import salonaIconSmall from "../assets/salonaIconSmall.svg";
import salonaIconBig from "../assets/salonaIconBig.svg";
import reportIconSmall from "../assets/reportIconSmall.svg";
import reportIconBig from "../assets/reportIconBig.svg";
import appointmentIconSmall from "../assets/appointmentIconSmall.svg";
import appointmentIconBig from "../assets/appointmentIconBig.svg";

import "./NavigationBar.css";
import { Link, useLocation } from "react-router-dom";

const NavigationBar = () => {
  const [isbtn1, setIsBTN1] = useState(false);
  const [isbtn2, setIsBTN2] = useState(false);
  const [isbtn3, setIsBTN3] = useState(true);
  const [isbtn4, setIsBTN4] = useState(false);
  const [isbtn5, setIsBTN5] = useState(false);

  const location = useLocation();

  useEffect(() => {
    if (location.pathname === "/profile") {
      setIsBTN5(false);
      setIsBTN4(false);
      setIsBTN3(false);
      setIsBTN2(false);
      setIsBTN1(true);
    }
  }, [location.pathname]);

  useEffect(() => {
    if (location.pathname === "/report") {
      setIsBTN5(false);
      setIsBTN4(true);
      setIsBTN3(false);
      setIsBTN2(false);
      setIsBTN1(false);
    }
  }, [location.pathname]);

  useEffect(() => {
    if (location.pathname === "/explore") {
      setIsBTN5(false);
      setIsBTN4(false);
      setIsBTN3(true);
      setIsBTN2(false);
      setIsBTN1(false);
    }
  }, [location.pathname]);

  useEffect(() => {
    if (location.pathname === "/purchase-subscription") {
      setIsBTN5(false);
      setIsBTN4(false);
      setIsBTN3(false);
      setIsBTN2(true);
      setIsBTN1(false);
    }
  }, [location.pathname]);

  useEffect(() => {
    if (location.pathname === "/appointments/advance") {
      setIsBTN5(true);
      setIsBTN4(false);
      setIsBTN3(false);
      setIsBTN2(false);
      setIsBTN1(false);
    }
  }, [location.pathname]);

  return (
    <div className="w-full flex justify-center items-center fixed bottom-2 mt-[3rem] z-50">
      <div className="shadow-container h-fit w-fit relative">
        <div
          className={`inner_cerve ${
            isbtn1
              ? "forth"
              : isbtn2
              ? "third"
              : isbtn3
              ? ""
              : isbtn4
              ? "second"
              : "first"
          }  w-[350px] h-[70px] mx-auto`}
        ></div>
        <ul className=" absolute right-[6.5%] top-[15%] flex">
          <li className="relative list-none w-[50px] h-[50px] z-[1] ">
            <Link
              to={"/profile"}
              className="w-full text-center font-[500] relative flex flex-col justify-center items-center"
            >
              <span
                className={`relative block leading-[75px] text-[1.5em] text-center transition-[0.5s] text-[#76558F]   ${
                  isbtn1 ? "translate-y-[-90%] translate-x-[-8px]" : ""
                }`}
                onClick={() => {
                  setIsBTN5(false);
                  setIsBTN4(false);
                  setIsBTN3(false);
                  setIsBTN2(false);
                  setIsBTN1(true);
                }}
              >
                {isbtn1 ? (
                  <span className="">
                    <img src={profileIconBig} alt="icon" />
                  </span>
                ) : (
                  <span>
                    <img src={profileIconSmall} alt="icon" />
                  </span>
                )}
              </span>
              {!isbtn1 && (
                <span className="text-sm text-[#76558F]" id="title">
                  نمایه
                </span>
              )}
            </Link>
          </li>
          <li className="relative list-none w-[70px] h-[70px] z-[1]">
            <Link
              to={"/purchase-subscription"}
              // onClick={handleButtonClick}
              className="w-full text-center font-[500] relative flex flex-col justify-center items-center"
            >
              <span
                className={`relative block leading-[75px] text-sm text-center transition-[0.5s] text-[#76558F]   ${
                  isbtn2 ? "translate-y-[-85%] translate-x-[-8px]" : ""
                }`}
                onClick={() => {
                  setIsBTN5(false);
                  setIsBTN4(false);
                  setIsBTN3(false);
                  setIsBTN2(true);
                  setIsBTN1(false);
                }}
              >
                {isbtn2 ? (
                  <span>
                    <img src={shareIconBig} alt="icon" />
                  </span>
                ) : (
                  <span>
                    <img src={shareIconSmall} alt="icon" />
                  </span>
                )}
              </span>
              {!isbtn2 && (
                <span className="text-sm text-[#76558F]" id="title">
                  اشتراک
                </span>
              )}
            </Link>
          </li>
          <li className="relative list-none w-[70px] h-[70px] z-[1]">
            <Link
              to={"/explore"}
              className="w-full text-center font-[500] relative flex flex-col justify-center items-center"
            >
              <span
                className={`relative block leading-[75px] text-[1.5em] text-center transition-[0.7s] text-[#76558F]   ${
                  isbtn3 ? "translate-y-[-87%] translate-x-0" : ""
                }`}
                onClick={() => {
                  setIsBTN5(false);
                  setIsBTN4(false);
                  setIsBTN3(true);
                  setIsBTN2(false);
                  setIsBTN1(false);
                }}
              >
                {isbtn3 ? (
                  <span>
                    <img src={salonaIconBig} alt="icon" />
                  </span>
                ) : (
                  <span>
                    <img src={salonaIconSmall} alt="icon" />
                  </span>
                )}
              </span>
              {!isbtn3 && (
                <span className="text-sm text-[#76558F]" id="title">
                  سالونا
                </span>
              )}
            </Link>
          </li>
          <li className="relative list-none w-[70px] h-[70px] z-[1]">
            <Link
              to={"/report"}
              className="w-full text-center font-[500] relative flex flex-col justify-center items-center"
            >
              <span
                className={`relative block leading-[95px] text-[1.5em] text-center transition-[0.5s] text-[#76558F]   ${
                  isbtn4 ? "translate-y-[-80%] translate-x-[10px]" : ""
                }`}
                onClick={() => {
                  setIsBTN5(false);
                  setIsBTN4(true);
                  setIsBTN3(false);
                  setIsBTN2(false);
                  setIsBTN1(false);
                }}
              >
                {isbtn4 ? (
                  <span>
                    <img src={reportIconBig} alt="icon" />
                  </span>
                ) : (
                  <span>
                    <img src={reportIconSmall} alt="icon" />
                  </span>
                )}
              </span>
              {!isbtn4 && (
                <span className="text-sm text-[#76558F]" id="title">
                  گزارش
                </span>
              )}
            </Link>
          </li>
          <li className="relative list-none w-[50px] h-[70px] z-[1]">
            <Link
              to={"/appointments/advance"}
              className="w-full text-center font-[500] relative flex flex-col justify-center items-center"
            >
              <span
                className={`relative block leading-[75px] text-[1.5em] text-center transition-[0.5s] text-[#76558F]   ${
                  isbtn5 ? "translate-y-[-85%] translate-x-[12px]" : ""
                }`}
                onClick={() => {
                  setIsBTN5(true);
                  setIsBTN4(false);
                  setIsBTN3(false);
                  setIsBTN2(false);
                  setIsBTN1(false);
                }}
              >
                {isbtn5 ? (
                  <span>
                    <img src={appointmentIconBig} alt="icon" />
                  </span>
                ) : (
                  <span>
                    <img src={appointmentIconSmall} alt="icon" />
                  </span>
                )}
              </span>
              {!isbtn5 && (
                <span className=" text-sm text-[#76558F]" id="title">
                  نوبت
                </span>
              )}
            </Link>
          </li>
          <div
            id="indivator"
            className={`absolute top-[-50%] w-[55px] h-[55px] bg-white  rounded-full transition-[0.5s] ${
              isbtn1
                ? "translate-x-[-5px]"
                : isbtn2
                ? "translate-x-[-65px]"
                : isbtn3
                ? "translate-x-[-125px]"
                : isbtn4
                ? "translate-x-[-187px]"
                : isbtn5
                ? "translate-x-[-245px]"
                : ""
            }`}
          ></div>
        </ul>
      </div>

      {/* {showPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-20">
          <div className="relative bg-white p-6 rounded-lg max-w-3xl w-full max-h-[87vh] overflow-y-auto">
            <PurchaseSubscription onClose={closePopup} />
          </div>
        </div>
      )} */}
    </div>
  );
};

export default NavigationBar;
