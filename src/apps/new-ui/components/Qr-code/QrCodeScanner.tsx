import React, { useEffect, useRef, useState } from "react";
import QrScanner from "qr-scanner";
import { BrowserQRCodeReader, IScannerControls } from "@zxing/browser";
import { FilePlus } from "lucide-react";

// Make sure the worker file is available at /qr-scanner-worker.min.js (copy from node_modules/qr-scanner)
QrScanner.WORKER_PATH = "/qr-scanner-worker.min.js";

export default function QrUltimateStyled({ onResult }: { onResult?: (text: string) => void }) {
    const videoRef = useRef<HTMLVideoElement | null>(null);
    const qrScannerRef = useRef<QrScanner | null>(null);
    const zxingReaderRef = useRef<BrowserQRCodeReader | null>(null);
    const zxingControlsRef = useRef<IScannerControls | null>(null);

    const [scanning, setScanning] = useState(false);
    const [result, setResult] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [devices, setDevices] = useState<MediaDeviceInfo[]>([]);
    const [selectedDeviceId, setSelectedDeviceId] = useState<string | undefined>(undefined);

    // Helper: enumerate video devices
    async function enumerateDevices() {
        try {
            const all = await navigator.mediaDevices.enumerateDevices();
            const vids = all.filter((d) => d.kind === "videoinput");
            setDevices(vids);
            return vids;
        } catch (e) {
            return [] as MediaDeviceInfo[];
        }
    }

    // Get permission to populate labels
    async function ensurePermission(pref: "environment" | "user" = "environment") {
        const facing = pref === "user" ? "user" : "environment";
        const stream = await navigator.mediaDevices.getUserMedia({
            video: {
                facingMode: { ideal: facing },
                width: { ideal: 1280 },
                height: { ideal: 720 },
            } as MediaTrackConstraints,
        });
        stream.getTracks().forEach((t) => t.stop());
        await enumerateDevices();
    }

    function stopAll() {
        setScanning(false);
        try {
            qrScannerRef.current?.stop();
            qrScannerRef.current?.destroy();
        } catch (e) {
            /* ignore */
        }
        qrScannerRef.current = null;

        try {
            zxingControlsRef.current?.stop();
        } catch {}
        zxingControlsRef.current = null;

        try {
            //@ts-ignore
            zxingReaderRef.current?.reset();
        } catch {}
        zxingReaderRef.current = null;

        try {
            const v = videoRef.current;
            if (v && v.srcObject) {
                const s = v.srcObject as MediaStream;
                s.getTracks().forEach((t) => {
                    try {
                        t.stop();
                    } catch {}
                });
                v.srcObject = null;
            }
            v?.pause();
        } catch (e) {
            /* ignore */
        }
    }

    async function tryQrScanner(deviceId?: string) {
        if (!videoRef.current) throw new Error("video element missing");
        qrScannerRef.current = new QrScanner(
            videoRef.current,
            (res) => {
                setResult(res?.data || null);
                onResult?.(res?.data || "");
                // stop after first successful read
                try {
                    qrScannerRef.current?.stop();
                } catch {}
                stopAll();
            },
            {
                preferredCamera: deviceId ? undefined : "environment",
                highlightScanRegion: true,
                highlightCodeOutline: true,
            }
        );
        //@ts-ignore
        if (deviceId) await qrScannerRef.current.start(deviceId);
        else await qrScannerRef.current.start();
        setScanning(true);
    }

    async function tryZxing(deviceId?: string) {
        if (!videoRef.current) throw new Error("video element missing");
        zxingReaderRef.current = new BrowserQRCodeReader();
        zxingControlsRef.current = await zxingReaderRef.current.decodeFromVideoDevice(
            deviceId || undefined,
            videoRef.current,
            (result, _err, controls) => {
                if (result) {
                    const text = (result.getText && result.getText()) || (result as any).text || "";
                    setResult(text);
                    onResult?.(text);
                    try {
                        controls.stop();
                    } catch {}
                    stopAll();
                }
            }
        );
        setScanning(true);
    }

    async function startFlow() {
        setError(null);
        setResult(null);
        stopAll();

        if (!window.isSecureContext) {
            setError("Page must be served over HTTPS or localhost.");
            return;
        }
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
            setError("getUserMedia is not supported by this browser.");
            return;
        }

        try {
            await ensurePermission("environment");
        } catch (e) {
            setError("Camera permission not granted.");
            return;
        }

        const vids = await enumerateDevices();
        const deviceToTry = selectedDeviceId || vids[0]?.deviceId;

        // 1) try qr-scanner
        try {
            await tryQrScanner(deviceToTry);
            return;
        } catch (e) {
            // fallback to zxing
        }

        try {
            await tryZxing(deviceToTry);
            return;
        } catch (e) {
            // final fallback: attach stream then zxing
        }

        try {
            const s = await navigator.mediaDevices.getUserMedia({
                video: { facingMode: { ideal: "environment" } } as MediaTrackConstraints,
            });
            if (videoRef.current) {
                videoRef.current.srcObject = s;
                try {
                    await videoRef.current.play();
                } catch {}
            }
            zxingReaderRef.current = new BrowserQRCodeReader();
            zxingControlsRef.current = await zxingReaderRef.current.decodeFromVideoDevice(
                undefined,
                videoRef.current!,
                (result, _err, _controls) => {
                    if (result) {
                        const text = (result.getText && result.getText()) || (result as any).text || "";
                        setResult(text);
                        onResult?.(text);
                        stopAll();
                    }
                }
            );
            setScanning(true);
            return;
        } catch (e) {
            setError("All attempts failed to start camera. Try Chrome for Android or a native solution.");
        }
    }

    // file fallback
    async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
        const f = e.target.files?.[0];
        if (!f) return;
        try {
            //@ts-ignore
            const scanRes = await QrScanner.scanImage(f, { returnDetailedScanResult: false });
            setResult(scanRes || null);
            onResult?.(scanRes || "");
        } catch (err) {
            setError("Failed to read image.");
        } finally {
            e.currentTarget.value = "";
        }
    }

    useEffect(() => {
        // auto-start on mount
        startFlow();
        return () => {
            stopAll();
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const galleryButton = (
        <label style={{ display: "inline-flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
            <input type="file" accept="image/*,video/*" capture style={{ display: "none" }} onChange={handleFile} />
            <FilePlus color="#ffffff" />
        </label>
    );

    return (
        <div style={{ width: "100%", maxWidth: "100%", fontFamily: "system-ui, Roboto, sans-serif" }}>
            <div
                style={{
                    position: "relative",
                    width: "100%",
                    paddingTop: "85%",
                    background: "#000",
                    borderRadius: 8,
                    overflow: "hidden",
                }}
            >
                <video
                    ref={videoRef}
                    playsInline
                    muted
                    style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
                />
                <div
                    style={{
                        position: "absolute",
                        left: "50%",
                        top: "50%",
                        transform: "translate(-50%,-50%)",
                        width: 220,
                        height: 220,
                        border: "2px dashed rgba(255,255,255,0.6)",
                        borderRadius: 8,
                        pointerEvents: "none",
                    }}
                />
                <div
                    style={{ position: "absolute", right: 12, top: 12, display: "flex", gap: 8, alignItems: "center" }}
                >
                    {galleryButton}
                </div>
            </div>

            <div
                style={{
                    marginTop: 12,
                    display: "flex",
                    gap: 12,
                    alignItems: "center",
                    justifyContent: "space-between",
                }}
            >
                <div style={{ flex: 1,direction:'ltr' }}>
                    {result ? (
                        <div style={{ wordBreak: "break-word" }}>
                            <strong>Result:</strong> {result}
                        </div>
                    ) : (
                        <div style={{ color: "#666" }}>{scanning ? "Scanning..." : "Ready"}</div>
                    )}
                    {error && <div style={{ color: "crimson", marginTop: 8 }}>{error}</div>}
                </div>

                {devices.length > 0 && (
                    <div>
                        <select
                            value={selectedDeviceId || ""}
                            onChange={(e) => setSelectedDeviceId(e.target.value || undefined)}
                        >
                            <option value="">Auto (recommended)</option>
                            {devices.map((d) => (
                                <option key={d.deviceId} value={d.deviceId}>
                                    {d.label || d.deviceId}
                                </option>
                            ))}
                        </select>
                    </div>
                )}
            </div>
        </div>
    );
}
