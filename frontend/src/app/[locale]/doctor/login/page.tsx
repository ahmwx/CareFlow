"use client"

import { useState, useEffect } from "react"
import { useForm } from "react-hook-form"
import { useRouter, Link } from "@/i18n/routing"
import { Eye, EyeOff, Loader2, AlertCircle, ShieldCheck, ChevronRight, Activity, Stethoscope, RefreshCw } from "lucide-react"
import { notifyError, notifyServiceIssue, notifySuccess } from "@/lib/notifications"
import api, { parseApiError } from "@/lib/api"
import { warmupBackend } from "@/lib/warmup"
import { useAuthStore } from "@/store/authStore"
import Image from "next/image"

export default function ProviderLogin() {
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [loadingSeconds, setLoadingSeconds] = useState(0)
  const [loginError, setLoginError] = useState<{ message: string; isServerWaking: boolean } | null>(null)
  const [error, setError] = useState("")
  const router = useRouter()
  const setAuth = useAuthStore((state) => state.setAuth)

  // Pre-warm the free-tier backend as soon as provider opens login screen
  useEffect(() => {
    warmupBackend()
  }, [])

  // Progressive timer to provide reassurance during free-tier cold starts
  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isLoading) {
      setLoadingSeconds(0)
      interval = setInterval(() => {
        setLoadingSeconds((prev) => prev + 1)
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isLoading])

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()

  const onSubmit = async (data: any) => {
    try {
      setIsLoading(true)
      setError("")
      setLoginError(null)

      const response = await api.post("/api/auth/login", {
        email: data.email,
        password: data.password
      })

      const { access_token, user } = response.data

      // Verify role is provider or doctor
      if (user.role !== "provider" && user.role !== "doctor") {
        const unauthMsg = "This portal is restricted to registered healthcare providers."
        setError(unauthMsg)
        notifyError("Access Denied", unauthMsg, {
          id: "careflow-role-mismatch",
          duration: 5000,
        })
        setIsLoading(false)
        return
      }

      setAuth(user, access_token, response.data.refresh_token)
      notifySuccess(
        "Signed In",
        `Welcome back, Dr. ${user.name.split(" ")[0]}. Loading the provider portal.`,
        { duration: 3000 }
      )

      // Load this doctor's saved notifications, then add login event
      const store = (await import('@/store/notificationStore')).useNotificationStore.getState()
      store.loadForUser(user.id)
      store.addNotification({
        title: "New Login Detected",
        message: `You successfully logged in to CareFlow Provider Portal on a new device/session.`,
        type: "security"
      })

      router.push("/doctor/dashboard")
    } catch (err: any) {
      console.error("Login error:", err)
      const parsed = parseApiError(err)
      setError(parsed.message)
      setLoginError({ message: parsed.message, isServerWaking: parsed.isServerWaking })

      notifyServiceIssue({
        title: parsed.title,
        message: parsed.message,
        category: parsed.category,
        retryable: parsed.retryable,
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-[100dvh] bg-neutral-50 dark:bg-black flex flex-col md:flex-row relative overflow-x-clip font-sans">
      {/* LEFT SIDE - CLEAN BRAND PANEL */}
      <div className="hidden md:flex w-full md:w-5/12 lg:w-1/2 relative flex-col justify-between p-10 lg:p-14 bg-white dark:bg-zinc-950 text-foreground overflow-hidden z-10 border-r border-neutral-200 dark:border-zinc-900">
        {/* Subtle static radial sheen */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 15% 15%, rgba(5,151,241,0.09) 0%, transparent 45%), radial-gradient(circle at 85% 85%, rgba(7,172,134,0.08) 0%, transparent 45%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(currentColor 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />

        <div className="relative z-20">
          <Link href="/" className="inline-flex items-center gap-2.5 hover:opacity-85 transition-opacity cursor-pointer">
            <Image src="/favicon.svg" alt="CareFlow Logo" width={34} height={34} />
            <span className="font-brand font-bold text-2xl tracking-tight text-foreground">CareFlow <span className="text-sky-500">AI</span></span>
          </Link>
        </div>

        <div className="relative z-20 max-w-md space-y-4 my-auto py-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-100 dark:bg-zinc-900 border border-neutral-200 dark:border-zinc-800">
            <Stethoscope className="h-3.5 w-3.5 text-[#07AC86]" />
            <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-700 dark:text-zinc-300">Provider Portal</span>
          </div>
          <h1 className="text-3xl lg:text-5xl font-heading font-extrabold leading-[1.1] tracking-tight text-foreground">
            Connected Care, <br />
            <span className="text-sky-600 dark:text-sky-400">Built for Clinicians.</span>
          </h1>
          <p className="text-neutral-600 dark:text-zinc-400 text-sm lg:text-base leading-relaxed max-w-sm">
            Review patient records, manage appointment requests, and update prescriptions synced directly to the patient portal.
          </p>
        </div>

        <div className="relative z-20 flex items-center gap-2.5 text-xs font-medium text-neutral-600 dark:text-zinc-400">
          <ShieldCheck className="w-4 h-4 text-[#07AC86] shrink-0" />
          <span>Role-isolated clinical portal · Encrypted sessions</span>
        </div>
      </div>

      {/* RIGHT SIDE - VERTICALLY & HORIZONTALLY CENTERED FORM */}
      <div className="flex-1 min-h-[100dvh] md:min-h-0 w-full md:w-7/12 lg:w-1/2 flex flex-col items-center justify-center p-4 sm:p-8 lg:p-10 relative bg-neutral-50 dark:bg-black">
        {/* Mobile brand lockup */}
        <Link href="/" className="md:hidden inline-flex items-center gap-2 mb-6 hover:opacity-85 transition-opacity">
          <Image src="/favicon.svg" alt="CareFlow Logo" width={30} height={30} />
          <span className="font-brand font-bold text-xl tracking-tight text-foreground">CareFlow <span className="text-sky-500">AI</span></span>
        </Link>

        <div className="w-full max-w-[420px] relative z-10">
          <div className="bg-white dark:bg-zinc-950 border border-neutral-200 dark:border-zinc-800 p-6 sm:p-8 rounded-2xl shadow-sm dark:shadow-none">

            <div className="mb-6">
              <h2 className="text-2xl font-heading font-bold text-slate-900 dark:text-white tracking-tight">Doctor Portal</h2>
              <p className="text-slate-500 dark:text-zinc-400 text-xs mt-1">Authenticate to access clinical tools</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
              {error && (
                <div className="p-3 rounded-lg bg-red-50/80 dark:bg-red-950/40 border border-red-200/60 dark:border-red-900/60 flex items-start gap-2.5 mb-2">
                  <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                  <p className="text-xs font-medium text-red-800 dark:text-red-300">
                    {error}
                  </p>
                </div>
              )}

              {/* Email */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 dark:text-zinc-300">
                  Clinical Email
                </label>
                <input
                  type="email"
                  placeholder="dr.sharma@hospital.org"
                  className={`w-full h-10.5 px-3.5 rounded-lg border text-sm text-slate-900 dark:text-zinc-100 placeholder:text-slate-400 dark:placeholder:text-zinc-600 outline-none transition duration-150 focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 ${
                    errors.email 
                      ? "border-red-400 focus:border-red-500 focus:ring-red-500/20 bg-red-50/40 dark:bg-red-950/20" 
                      : "border-slate-200 dark:border-zinc-800 bg-white dark:bg-black hover:border-slate-300 dark:hover:border-zinc-700"
                  }`}
                  {...register("email", {
                    required: "Email is required",
                    pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: "Invalid email format" }
                  })}
                />
                {errors.email && (
                  <p className="flex items-center gap-1.5 text-xs text-red-500 font-medium mt-1">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    {(errors as any).email.message}
                  </p>
                )}
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-slate-700 dark:text-zinc-300">
                    Password
                  </label>
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    className={`w-full h-10.5 pl-3.5 pr-10 rounded-lg border text-sm text-slate-900 dark:text-zinc-100 placeholder:text-slate-400 dark:placeholder:text-zinc-600 outline-none transition duration-150 focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 ${
                      errors.password 
                        ? "border-red-400 focus:border-red-500 focus:ring-red-500/20 bg-red-50/40 dark:bg-red-950/20" 
                        : "border-slate-200 dark:border-zinc-800 bg-white dark:bg-black hover:border-slate-300 dark:hover:border-zinc-700"
                    }`}
                    {...register("password", { required: "Password is required" })}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 dark:hover:text-zinc-200 transition-colors rounded"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full h-10.5 mt-5 bg-sky-600 hover:bg-sky-500 active:bg-sky-700 text-white font-medium rounded-lg flex items-center justify-center gap-2 transition duration-150 disabled:opacity-60 disabled:cursor-not-allowed shadow-sm text-sm"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin shrink-0" />
                    <span>
                      {loadingSeconds < 4 ? "Verifying Credentials..." : "Securing Portal..."}
                    </span>
                  </>
                ) : (
                  <>
                    Access Dashboard <ChevronRight className="h-4 w-4" />
                  </>
                )}
              </button>

              {/* Discreet Progressive Reassurance */}
              {isLoading && loadingSeconds >= 5 && (
                <div className="mt-3 p-2.5 rounded-xl bg-slate-100/90 dark:bg-zinc-900/80 border border-slate-200 dark:border-zinc-800 text-xs text-slate-700 dark:text-zinc-300 flex items-center gap-2.5 shadow-sm animate-in fade-in duration-300">
                  <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0 text-sky-500" />
                  <p className="text-[12px] text-slate-600 dark:text-zinc-400">
                    Establishing encrypted clinical session. Please hold on...
                  </p>
                </div>
              )}

              {/* Discreet Retry Card on Connection Timeout */}
              {loginError && loginError.isServerWaking && !isLoading && (
                <div className="mt-3 p-3 rounded-xl bg-slate-100/90 dark:bg-zinc-900/80 border border-slate-200 dark:border-zinc-800 text-xs text-slate-700 dark:text-zinc-300 flex items-start gap-2.5 shadow-sm">
                  <AlertCircle className="w-4 h-4 shrink-0 text-sky-500 mt-0.5" />
                  <div className="space-y-1.5 flex-1">
                    <p className="font-semibold text-slate-800 dark:text-slate-100">Connection Timed Out</p>
                    <p className="text-[11px] text-slate-600 dark:text-zinc-400">
                      The secure connection took longer than expected to complete.
                    </p>
                    <button
                      type="button"
                      onClick={handleSubmit(onSubmit)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-medium text-xs transition shadow-sm cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      Try Again
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>

          {/* Cross Navigation & Sign Up */}
          <div className="mt-6 pt-5 border-t border-slate-200/80 dark:border-zinc-800/80 space-y-3">
            <Link
              href="/register?role=doctor"
              className="w-full h-10 flex items-center justify-center gap-2 border border-slate-200 dark:border-zinc-800 hover:border-slate-300 dark:hover:border-zinc-700 bg-slate-50/60 dark:bg-zinc-900/40 text-slate-700 dark:text-zinc-200 font-medium rounded-lg text-xs transition duration-150 hover:bg-slate-100 dark:hover:bg-zinc-900"
            >
              Register new provider
            </Link>

            <div className="text-center pt-1">
              <p className="text-xs text-slate-500 dark:text-zinc-400 font-normal flex items-center justify-center gap-1.5">
                <Activity className="w-3.5 h-3.5 text-sky-500" />
                Are you a patient?
                <Link href="/login" className="text-sky-600 dark:text-sky-400 font-medium hover:underline ml-1">
                  Patient Portal &rarr;
                </Link>
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 pt-2 text-[11px] text-slate-500 dark:text-zinc-500">
              <Link href="/privacy" className="hover:text-foreground hover:underline">Privacy Policy</Link>
              <span aria-hidden="true">·</span>
              <Link href="/terms" className="hover:text-foreground hover:underline">Terms of Service</Link>
              <span aria-hidden="true">·</span>
              <Link href="/medical-disclaimer" className="hover:text-foreground hover:underline">Disclaimer</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
