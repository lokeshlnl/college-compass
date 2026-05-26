import React from "react";
import { FolderOpen } from "lucide-react";

interface EmptyStateProps {
  title?: string;
  message?: string;
  onAction?: () => void;
  actionText?: string;
}

export default function EmptyState({
  title = "No results found",
  message = "We couldn't find anything matching your search.",
  onAction,
  actionText,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center bg-white border border-gray-100 rounded-2xl shadow-sm">
      <div className="p-4 bg-blue-50 text-blue-600 rounded-full mb-4">
        <FolderOpen className="w-8 h-8" />
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-500 max-w-sm mb-6 text-sm">{message}</p>
      {onAction && actionText && (
        <button
          onClick={onAction}
          className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm rounded-xl transition duration-150"
        >
          {actionText}
        </button>
      )}
    </div>
  );
}
