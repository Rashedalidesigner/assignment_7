
"use client";

import * as React from "react";
import { Toast as ToastPrimitive } from "@base-ui/react/toast";
import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";
import {
  XIcon,
  CircleCheckIcon,
  InfoIcon,
  TriangleAlertIcon,
  OctagonXIcon,
  Loader2Icon,
} from "lucide-react";

const toast = ToastPrimitive.createToastManager();

function ToastProvider({ ...props }: ToastPrimitive.Provider.Props) {
  return <ToastPrimitive.Provider {...props} />;
}

function ToastPortal({ ...props }: ToastPrimitive.Portal.Props) {
  return <ToastPrimitive.Portal {...props} />;
}

function ToastViewport({
  className,
  ...props
}: ToastPrimitive.Viewport.Props) {
  return (
    <ToastPrimitive.Viewport
      data-slot="toast-viewport"
      className={cn(
        "pointer-events-none fixed inset-x-4 bottom-5 z-100 mx-auto w-auto max-w-md outline-none sm:right-5 sm:left-auto sm:mx-0 sm:w-full",
        className
      )}
      {...props}
    />
  );
}

const toastStyles: Record<string, string> = {
  success:
    "border-emerald-200 bg-gradient-to-r from-emerald-50 via-white to-green-50 dark:border-emerald-900 dark:from-emerald-950 dark:via-slate-950 dark:to-green-950",

  error:
    "border-rose-200 bg-gradient-to-r from-rose-50 via-white to-red-50 dark:border-rose-900 dark:from-rose-950 dark:via-slate-950 dark:to-red-950",

  warning:
    "border-amber-200 bg-gradient-to-r from-amber-50 via-white to-yellow-50 dark:border-amber-900 dark:from-amber-950 dark:via-slate-950 dark:to-yellow-950",

  info:
    "border-blue-200 bg-gradient-to-r from-blue-50 via-white to-cyan-50 dark:border-blue-900 dark:from-blue-950 dark:via-slate-950 dark:to-cyan-950",

  loading:
    "border-violet-200 bg-gradient-to-r from-violet-50 via-white to-purple-50 dark:border-violet-900 dark:from-violet-950 dark:via-slate-950 dark:to-purple-950",
};

function Toast({
  className,
  ...props
}: ToastPrimitive.Root.Props) {
  const type = String(props.toast?.type ?? "info");

  return (
    <ToastPrimitive.Root
      data-slot="toast"
      className={cn(
        "group/toast pointer-events-auto absolute right-0 bottom-0 z-[calc(1000-var(--toast-index))] w-full overflow-hidden rounded-2xl border shadow-xl shadow-slate-900/10 backdrop-blur-xl outline-none",
        "origin-bottom transform-[translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)-(var(--toast-index)*0.75rem)))]",
        "transition-[transform,opacity,height] duration-300 ease-out",
        "data-starting-style:translate-y-10 data-starting-style:opacity-0",
        "data-ending-style:translate-y-10 data-ending-style:opacity-0",
        "data-expanded:translate-y-0",
        toastStyles[type] ?? toastStyles.info,
        className
      )}
      {...props}
    />
  );
}

function ToastContent({
  className,
  ...props
}: ToastPrimitive.Content.Props) {
  return (
    <ToastPrimitive.Content
      data-slot="toast-content"
      className={cn(
        "flex min-h-22.5 items-center gap-3 p-4 sm:p-5",
        className
      )}
      {...props}
    />
  );
}

function ToastTitle({
  className,
  ...props
}: ToastPrimitive.Title.Props) {
  return (
    <ToastPrimitive.Title
      data-slot="toast-title"
      className={cn(
        "text-sm font-bold tracking-tight text-slate-900 dark:text-white",
        className
      )}
      {...props}
    />
  );
}

function ToastDescription({
  className,
  ...props
}: ToastPrimitive.Description.Props) {
  return (
    <ToastPrimitive.Description
      data-slot="toast-description"
      className={cn(
        "text-xs leading-relaxed text-slate-600 dark:text-slate-300",
        className
      )}
      {...props}
    />
  );
}

function ToastAction({
  className,
  render = <Button variant="outline" size="sm" />,
  ...props
}: ToastPrimitive.Action.Props) {
  return (
    <ToastPrimitive.Action
      data-slot="toast-action"
      render={render}
      className={cn("shrink-0", className)}
      {...props}
    />
  );
}

function ToastClose({
  className,
  children,
  render = <Button variant="ghost" size="icon-sm" />,
  ...props
}: ToastPrimitive.Close.Props) {
  return (
    <ToastPrimitive.Close
      data-slot="toast-close"
      aria-label="Close notification"
      render={render}
      className={cn(
        "relative shrink-0 rounded-full text-slate-500 transition hover:bg-black/5 hover:text-slate-900 dark:hover:bg-white/10 dark:hover:text-white",
        className
      )}
      {...props}
    >
      {children ?? <XIcon size={16} />}
    </ToastPrimitive.Close>
  );
}

const iconStyles: Record<string, string> = {
  success: "bg-emerald-500 text-white shadow-emerald-500/30",
  error: "bg-rose-500 text-white shadow-rose-500/30",
  warning: "bg-amber-500 text-white shadow-amber-500/30",
  info: "bg-blue-500 text-white shadow-blue-500/30",
  loading: "bg-violet-500 text-white shadow-violet-500/30",
};

function ToastIcon({ type }: { type: string | undefined }) {
  const icons: Record<string, React.ReactNode> = {
    success: <CircleCheckIcon size={21} />,
    error: <OctagonXIcon size={21} />,
    warning: <TriangleAlertIcon size={21} />,
    info: <InfoIcon size={21} />,
    loading: <Loader2Icon size={21} className="animate-spin" />,
  };

  if (!type || !icons[type]) return null;

  return (
    <div
      data-slot="toast-icon"
      className={cn(
        "flex size-11 shrink-0 items-center justify-center rounded-xl shadow-lg",
        iconStyles[type]
      )}
    >
      {icons[type]}
    </div>
  );
}

function ToastList() {
  const { toasts } = ToastPrimitive.useToastManager();

  return (
    <>
      {toasts.map((toastItem) => (
        <Toast key={toastItem.id} toast={toastItem}>
          <ToastContent>
            <ToastIcon type={toastItem.type} />

            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <ToastTitle />
              <ToastDescription />
            </div>

            <ToastAction />
            <ToastClose />
          </ToastContent>
        </Toast>
      ))}
    </>
  );
}

function Toaster({
  children,
  toastManager = toast,
  ...props
}: ToastPrimitive.Provider.Props) {
  return (
    <ToastProvider toastManager={toastManager} {...props}>
      {children}

      <ToastPortal>
        <ToastViewport>
          <ToastList />
        </ToastViewport>
      </ToastPortal>
    </ToastProvider>
  );
}

const createToastManager = ToastPrimitive.createToastManager;
const useToastManager = ToastPrimitive.useToastManager;

export {
  Toaster,
  Toast,
  ToastAction,
  ToastClose,
  ToastContent,
  ToastDescription,
  ToastPortal,
  ToastProvider,
  ToastTitle,
  ToastViewport,
  createToastManager,
  toast,
  useToastManager,
};
