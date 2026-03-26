// import { useState } from "react";
// import icon2 from "../../../assets/QnGnN.svg"; // QR Code Icon
// import { QrReader } from 'react-qr-reader'; // Import QR Reader

// type QRCodeSearchProps = {
//     value: string;
//     onChange: (newValue: string) => void;
// };

// const QRCodeSearch = ({ value, onChange }: QRCodeSearchProps) => {
//     const [isQrOpen, setIsQrOpen] = useState(false); // To control the QR scanner visibility
//     // const [scannedData, setScannedData] = useState(value); // Store scanned QR data
//     const [scannedData, setScannedData] = useState<string>(value);

//     const handleScan = (result: any, error: any) => {
//         console.log("Scanned Result:", result); // Debugging log for scan result
//         if (result) {
//             setScannedData(result?.text); // Update state with scanned data
//             onChange(result?.text); // Pass the result back to parent
//             setIsQrOpen(false); // Close the scanner after successful scan
//         }

//         if (error) {
//             console.error("Error during scanning:", error); // Log any errors
//         }
//     };

//     return (
//         <>
//             {/* QR Code Icon Button */}
//             <div onClick={() => setIsQrOpen(true)} className="rounded-full cursor-pointer">
//                 <img src={icon2} alt="QR code icon" />
//             </div>

//             {/* QR Code Scanner Modal */}
//             {isQrOpen && (
//                 <div
//                     className="fixed top-0 right-0 z-[200] w-full p-7 rounded-b-2xl shadow-2xl mx-auto flex flex-col items-center justify-center gap-3"
//                     style={{ transition: "all 0.3s ease", height: "100vh" }} // Ensure it takes full screen height
//                 >
//                     <h2 className="text-center text-xl">Scan QR Code</h2>
//                     <QrReader
//                         onResult={handleScan}
//                         style={{ width: "100%", height: "auto" }} // Ensure the QR reader is visible
//                         facingMode="environment" // Use rear camera if available
//                     />
//                     <button
//                         className="mt-4 p-2 bg-red-500 text-white rounded"
//                         onClick={() => setIsQrOpen(false)}
//                     >
//                         Close Scanner
//                     </button>
//                 </div>
//             )}
//         </>
//     );
// };

// export default QRCodeSearch;
