import { useState } from "react";
import { QRCodeSVG } from "qrcode.react"; // Import the QRCodeSVG component for QR generation
// import qrIcon from "../../assets/qr-scanner-icon.png"; // Path to your QR icon (you can replace this with your custom icon)
import icon2 from "../../../new-ui/assets/QnGnN.svg";
import QrUltimate from "./QrCodeScanner";
import { ScanLine } from "lucide-react";
type QRCodeDisplayProps = {
    url: string; // URL or data you want to encode in the QR code
};

const QRCodeDisplay = ({ url }: QRCodeDisplayProps) => {
    const [isQrVisible, setIsQrVisible] = useState(false); // Controls whether the QR code is shown
    const [isQrScannerVisible, setIsQrScannerVisible] = useState(false); // Controls whether the QR code is shown
    const handleResult = (text: string) => {
        // console.log("QR result:", text);
        // alert(text)
        setIsQrScannerVisible(false);
        // نمونه: اگر URL است می‌تونی navigate کنی
        if (/^https?:\/\//.test(text)) window.location.href = text;
    };

    return (
        <div className="qr-code-container">
            {/* QR Code Section Icons */}
            <div className="flex gap-3">
                <div onClick={() => setIsQrScannerVisible(true)} className="rounded-full cursor-pointer border border-black p-[6px]">
                    {/* <img src={icon2} alt="QR Scanner Icon" width={40} height={40} /> */}
                    <ScanLine />
                </div>

                <div onClick={() => setIsQrVisible(true)} className="rounded-full cursor-pointer">
                    <img src={icon2} alt="QR Code Icon" width={40} height={40} />
                </div>
            </div>

            {/* Show QR Code Modal */}
            {isQrVisible && (
                <div
                    className="fixed top-0 left-0 right-0 bottom-0 z-[200] bg-white p-7 flex flex-col items-center justify-center gap-3"
                    style={{
                        transition: "all 0.3s ease",
                        height: "100vh",
                        overflow: "auto",
                    }}
                >
                    <h2 className="text-center text-xl">Scan This QR Code</h2>
                    <QRCodeSVG value={url} size={256} /> {/* Generate QR code for the URL */}
                    <p className="mt-4">Scan the QR code with your phone</p>
                    <button
                        className="mt-4 p-2 bg-red-500 text-white rounded"
                        onClick={() => setIsQrVisible(false)} // Close the QR code modal
                    >
                        Close
                    </button>
                </div>
            )}
            {isQrScannerVisible && (
                <div
                    className="fixed top-0 left-0 right-0 bottom-0 z-[200] bg-white p-7 flex flex-col items-center justify-center gap-3"
                    style={{
                        transition: "all 0.3s ease",
                        height: "100vh",
                        overflow: "auto",
                    }}
                >
                    <h2 className="text-center text-xl">Scan Any QR Code</h2>
                    <QrUltimate onResult={handleResult} />
                    <p className="mt-4">You Can Scan the QR code with your phone</p>
                    <button
                        className="mt-4 p-2 bg-red-500 text-white rounded"
                        onClick={() => setIsQrScannerVisible(false)} // Close the QR code modal
                    >
                        Close Scanner
                    </button>
                </div>
            )}
        </div>
    );
};

export default QRCodeDisplay;
