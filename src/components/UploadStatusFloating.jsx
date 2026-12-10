import { Loader2, ShieldAlert, ShieldCheck, ShieldX, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useUpload } from "../context/UploadContext";

/**
 * Floating status pill shown when an upload/VirusTotal scan is running
 * or has finished while the user is browsing other pages.
 */
export default function UploadStatusFloating() {
  const location = useLocation();
  const {
    status,
    isUploading,
    scanProgress,
    scanResult,
    uploadError,
    activeFileInfo,
    uploadedResourceId,
    widgetDismissed,
    dismissWidget,
  } = useUpload();

  // The /upload page already displays the full inline status/result UI.
  if (location.pathname === "/upload") return null;
  if (status === "idle" || widgetDismissed) return null;

  const isMalicious =
    scanResult?.reason === "malicious" ||
    Number(scanResult?.malicious) > 0;

  const targetHref =
    status === "success" && uploadedResourceId
      ? `/resource/${uploadedResourceId}`
      : "/upload";

  const statusConfig = isUploading
    ? {
        border: "border-blue-200",
        iconBg: "bg-blue-50 text-primary",
        Icon: Loader2,
        iconSpin: true,
        title: "Scanning & uploading...",
        subtitle: scanProgress || "Checking file with VirusTotal...",
        actionLabel: "View",
      }
    : status === "success"
      ? {
          border: "border-emerald-200",
          iconBg: "bg-emerald-50 text-emerald-700",
          Icon: ShieldCheck,
          iconSpin: false,
          title: "Upload complete",
          subtitle: activeFileInfo?.name || "Security scan passed",
          actionLabel: uploadedResourceId ? "Open" : "View",
        }
      : status === "blocked"
        ? {
            border: isMalicious ? "border-red-200" : "border-amber-200",
            iconBg: isMalicious
              ? "bg-red-50 text-red-700"
              : "bg-amber-50 text-amber-700",
            Icon: isMalicious ? ShieldX : ShieldAlert,
            iconSpin: false,
            title: isMalicious
              ? "Malicious file blocked"
              : "Security scan blocked",
            subtitle: activeFileInfo?.name || "File was not uploaded",
            actionLabel: "Details",
          }
        : {
            border: "border-red-200",
            iconBg: "bg-red-50 text-red-700",
            Icon: ShieldAlert,
            iconSpin: false,
            title: "Upload failed",
            subtitle: uploadError || activeFileInfo?.name || "Please try again",
            actionLabel: "Retry",
          };

  const { border, iconBg, Icon, iconSpin, title, subtitle, actionLabel } =
    statusConfig;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-3 left-3 right-3 z-40 flex items-center gap-3 rounded-xl border bg-white/95 p-3 shadow-lg backdrop-blur-md sm:bottom-5 sm:left-auto sm:right-5 sm:w-full sm:max-w-sm sm:p-3.5 ${border}`}
    >
      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${iconBg}`}
      >
        <Icon className={`h-5 w-5 ${iconSpin ? "animate-spin" : ""}`} />
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-slate-900">
          {title}
        </p>
        <p className="truncate text-xs text-slate-500">{subtitle}</p>
      </div>

      <Link
        to={targetHref}
        className="shrink-0 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-primary/90"
      >
        {actionLabel}
      </Link>

      {!isUploading && (
        <button
          type="button"
          onClick={dismissWidget}
          aria-label="Dismiss upload status"
          className="shrink-0 rounded-md p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
