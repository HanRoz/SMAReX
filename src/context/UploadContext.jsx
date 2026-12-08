import { createContext, useCallback, useContext, useRef, useState } from "react";
import { toast } from "sonner";
import { uploadResource } from "../services/resourceService";

const UploadContext = createContext(null);

const INITIAL_STATE = {
  status: "idle", // "idle" | "uploading" | "success" | "blocked" | "error"
  isUploading: false,
  scanProgress: "",
  scanResult: null,
  uploadError: "",
  activeFileInfo: null,
  uploadedResourceId: null,
  widgetDismissed: false,
};

/**
 * Provides persistent background upload and VirusTotal scan state across routes.
 */
export function UploadContextProvider({ children }) {
  const [state, setState] = useState(INITIAL_STATE);
  const uploadingRef = useRef(false);

  const startUpload = useCallback(async (payload) => {
    if (uploadingRef.current) return null;

    uploadingRef.current = true;
    const file = payload.file;

    setState({
      status: "uploading",
      isUploading: true,
      scanProgress: "Uploading file for security scanning...",
      scanResult: null,
      uploadError: "",
      activeFileInfo: file
        ? { name: file.name, size: file.size }
        : null,
      uploadedResourceId: null,
      widgetDismissed: false,
    });

    try {
      const resource = await uploadResource({
        ...payload,
        onScanProgress: (message) => {
          setState((prev) => ({
            ...prev,
            scanProgress: message,
          }));
        },
      });

      setState((prev) => ({
        ...prev,
        status: "success",
        isUploading: false,
        scanProgress: "",
        scanResult: resource.virusTotal,
        uploadedResourceId: resource.id || null,
        widgetDismissed: false,
      }));

      toast.success("Resource uploaded successfully!");
      return resource;
    } catch (error) {
      console.error("Upload failed:", error);

      if (error.details) {
        setState((prev) => ({
          ...prev,
          status: "blocked",
          isUploading: false,
          scanProgress: "",
          scanResult: error.details,
          uploadError: "",
          widgetDismissed: false,
        }));
        toast.error(
          error.details.summary || "Upload blocked by security scan."
        );
      } else {
        const message = error.message || "Upload failed.";
        setState((prev) => ({
          ...prev,
          status: "error",
          isUploading: false,
          scanProgress: "",
          uploadError: message,
          widgetDismissed: false,
        }));
        toast.error(message);
      }

      return null;
    } finally {
      uploadingRef.current = false;
    }
  }, []);

  const resetUploadState = useCallback(() => {
    if (uploadingRef.current) return;
    setState(INITIAL_STATE);
  }, []);

  const dismissWidget = useCallback(() => {
    setState((prev) => ({
      ...prev,
      widgetDismissed: true,
    }));
  }, []);

  return (
    <UploadContext.Provider
      value={{
        ...state,
        startUpload,
        resetUploadState,
        dismissWidget,
      }}
    >
      {children}
    </UploadContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useUpload() {
  const ctx = useContext(UploadContext);
  if (!ctx) {
    throw new Error("useUpload must be used within UploadContextProvider");
  }
  return ctx;
}
