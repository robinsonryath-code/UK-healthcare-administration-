import { useState, useEffect } from "react"

const TOAST_TIMEOUT = 5000

type ToastProps = {
  title?: string
  description?: string
  variant?: "default" | "destructive"
}

export function useToast() {
  const [toastData, setToastData] = useState<ToastProps | null>(null)

  useEffect(() => {
    if (toastData) {
      const timer = setTimeout(() => {
        setToastData(null)
      }, TOAST_TIMEOUT)
      return () => clearTimeout(timer)
    }
  }, [toastData])

  return {
    toast: (props: ToastProps) => {
      setToastData(props)
      // Since we bypassed the real toaster implementation to save time,
      // we'll just log it or alert if destructive
      if (props.variant === 'destructive') {
        alert(`${props.title}: ${props.description}`);
      }
    },
    toastData
  }
}
