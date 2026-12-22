import { AlertTriangle, X } from "lucide-react";

export default function ConfirmDialog({
    isOpen,
    title = "Are you sure?",
    message = "This action cannot be undone.",
    confirmText = "Confirm",
    cancelText = "Cancel",
    onConfirm,
    onCancel,
    isLoading = false,
}) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">

            <div className="w-full max-w-md rounded-xl border border-[#383838] bg-[#202020] p-6 shadow-2xl">

                {/* Header */}
                <div className="mb-4 flex items-start justify-between">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-500/10">
                            <AlertTriangle
                                size={20}
                                className="text-red-400"
                            />
                        </div>

                        <h2 className="text-lg font-semibold text-white">
                            {title}
                        </h2>
                    </div>

                    <button
                        type="button"
                        onClick={onCancel}
                        disabled={isLoading}
                        className="text-gray-400 transition hover:text-white disabled:opacity-50"
                    >
                        <X size={19} />
                    </button>
                </div>

                {/* Message */}
                <p className="mb-6 text-sm leading-6 text-gray-400">
                    {message}
                </p>

                {/* Actions */}
                <div className="flex justify-end gap-3">

                    <button
                        type="button"
                        onClick={onCancel}
                        disabled={isLoading}
                        className="rounded-lg border border-[#383838] px-4 py-2.5 text-sm text-gray-300 transition hover:bg-[#303030] disabled:opacity-50"
                    >
                        {cancelText}
                    </button>

                    <button
                        type="button"
                        onClick={onConfirm}
                        disabled={isLoading}
                        className="rounded-lg bg-red-500 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {isLoading ? "Deleting..." : confirmText}
                    </button>

                </div>
            </div>
        </div>
    );
}