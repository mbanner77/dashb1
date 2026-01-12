"use client";

import { ReactNode, useEffect } from "react";
import { X } from "lucide-react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

export function Modal({ isOpen, onClose, title, children }: ModalProps): JSX.Element | null {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 50,
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }}
      className="fixed inset-0 z-50 flex items-center justify-center"
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "rgba(0,0,0,0.6)",
          backdropFilter: "blur(6px)"
        }}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <div
        style={{
          position: "relative",
          backgroundColor: "#18181b",
          borderRadius: "16px",
          border: "1px solid #27272a",
          padding: "24px",
          maxWidth: "480px",
          width: "100%",
          margin: "0 16px",
          boxShadow: "0 20px 40px rgba(0,0,0,0.5)"
        }}
        className="relative bg-zinc-900 border border-zinc-800 rounded-2xl p-6 max-w-md w-full mx-4 shadow-2xl"
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "16px"
          }}
          className="flex justify-between items-center mb-4"
        >
          <h2
            style={{ fontSize: "20px", fontWeight: 600 }}
            className="text-xl font-semibold"
          >
            {title}
          </h2>
          <button
            onClick={onClose}
            style={{
              padding: "4px",
              borderRadius: "8px",
              border: "none",
              backgroundColor: "transparent",
              cursor: "pointer"
            }}
            className="p-1 hover:bg-zinc-800 rounded-lg transition-colors"
          >
            <X
              style={{ width: "20px", height: "20px", color: "#a1a1aa" }}
              className="w-5 h-5 text-zinc-400"
            />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}