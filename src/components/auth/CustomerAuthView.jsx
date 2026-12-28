'use client'

import { Suspense, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import {
  forgotPasswordApi,
  loginUser,
  registerUser,
  resetPasswordApi,
  verifyResetCodeApi,
} from '../../services/authApi'
import { useStore } from '../../context/StoreContext'
import { useLanguage } from '../../context/LanguageContext'
import { AuthCardSkeleton } from '../common/SkeletonLoaders'
import { compressAvatarFile } from '../../utils/imageCompression'

function EyeToggleIcon({ visible }) {
  return visible ? (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  )
}

function getSafeNextPath(rawNext) {
  if (!rawNext || typeof rawNext !== 'string') return '/profile'
  if (rawNext.startsWith('/') && !rawNext.startsWith('//')) return rawNext
  return '/profile'
}

function AuthFormInner({ mode = 'login' }) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { currentUser, setCurrentUser } = useStore()
  const { isArabic, isRtl } = useLanguage()

  const nextPath = getSafeNextPath(searchParams?.get('next'))

  // Login / Register state
  const avatarInputRef = useRef(null)
  const [name, setName] = useState('')
  const [identifier, setIdentifier] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('+974 ')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [avatarFile, setAvatarFile] = useState(null)
  const [avatarPreview, setAvatarPreview] = useState('')

  // Forgot-password state
  const [forgotStep, setForgotStep] = useState(1) // 1 = email, 2 = code, 3 = new password
  const [resetCode, setResetCode] = useState('')
  const [newPassword, setNewPassword] = useState('')

  const [submitting, setSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [infoMsg, setInfoMsg] = useState('')

  useEffect(() => {
    if (currentUser && (mode === 'login' || mode === 'register')) {
      router.replace(nextPath)
    }
  }, [currentUser, mode, nextPath, router])

  const handleLoginSubmit = async (e) => {
    e.preventDefault()
    setErrorMsg('')
    setInfoMsg('')

    if (!identifier.trim() || !password) {
      setErrorMsg(isArabic ? 'يرجى إدخال البريد الإلكتروني أو رقم الجوال وكلمة المرور.' : 'Please enter your email or mobile number and password.')
      return
    }

    try {
      setSubmitting(true)
      const { user } = await loginUser({ identifier: identifier.trim(), password })
      if (user) setCurrentUser(user)
      router.push(nextPath)
    } catch (err) {
      setErrorMsg(err?.message || (isArabic ? 'فشل تسجيل الدخول.' : 'Login failed. Please check your credentials.'))
    } finally {
      setSubmitting(false)
    }
  }

  const handleAvatarSelected = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (!file.type?.startsWith('image/')) {
      setErrorMsg(isArabic ? 'يرجى اختيار ملف صورة صالح (JPG / PNG / WebP).' : 'Please select a valid image file (JPG, PNG, or WebP).')
      e.target.value = ''
      return
    }
    if (file.size > 10 * 1024 * 1024) {
      setErrorMsg(isArabic ? 'حجم الصورة يجب أن يكون أقل من 10 ميجابايت.' : 'Image must be smaller than 10MB.')
      e.target.value = ''
      return
    }
    setErrorMsg('')
    const { file: compressedFile, previewUrl } = await compressAvatarFile(file)
    setAvatarFile(compressedFile)
    setAvatarPreview(previewUrl)
  }

  const handleRegisterSubmit = async (e) => {
    e.preventDefault()
    setErrorMsg('')
    setInfoMsg('')

    if (!name.trim() || !email.trim() || !password) {
      setErrorMsg(isArabic ? 'يرجى تعبئة الاسم والبريد الإلكتروني وكلمة المرور.' : 'Please fill in your name, email address, and password.')
      return
    }
    if (password.length < 6) {
      setErrorMsg(isArabic ? 'يجب أن تتكون كلمة المرور من 6 أحرف على الأقل.' : 'Password must be at least 6 characters long.')
      return
    }

    try {
      setSubmitting(true)
      const { user } = await registerUser({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        password,
        avatar: avatarFile || avatarPreview || '',
      })
      if (user) setCurrentUser(user)
      router.push(nextPath)
    } catch (err) {
      setErrorMsg(err?.message || (isArabic ? 'تعذر إنشاء الحساب.' : 'Could not complete registration.'))
    } finally {
      setSubmitting(false)
    }
  }

  const handleForgotSubmit = async (e) => {
    e.preventDefault()
    setErrorMsg('')
    setInfoMsg('')

    try {
      setSubmitting(true)
      if (forgotStep === 1) {
        if (!email.trim()) {
          setErrorMsg(isArabic ? 'يرجى إدخال بريدك الإلكتروني.' : 'Please enter your registered email address.')
          return
        }
        const res = await forgotPasswordApi(email.trim())
        setInfoMsg(res?.message || (isArabic ? 'تم إرسال رمز التحقق إلى بريدك الإلكتروني.' : 'Verification code sent. Check your inbox.'))
        setForgotStep(2)
      } else if (forgotStep === 2) {
        if (!resetCode.trim()) {
          setErrorMsg(isArabic ? 'يرجى إدخال رمز التحقق.' : 'Please enter the verification code.')
          return
        }
        await verifyResetCodeApi({ email: email.trim(), code: resetCode.trim() })
        setInfoMsg(isArabic ? 'تم التحقق من الرمز. أدخل كلمة المرور الجديدة.' : 'Code verified. Enter your new password below.')
        setForgotStep(3)
      } else {
        if (newPassword.length < 6) {
          setErrorMsg(isArabic ? 'يجب أن تتكون كلمة المرور من 6 أحرف على الأقل.' : 'New password must be at least 6 characters.')
          return
        }
        await resetPasswordApi({ email: email.trim(), code: resetCode.trim(), newPassword })
        setInfoMsg(isArabic ? 'تم تحديث كلمة المرور بنجاح. جاري التحويل لتسجيل الدخول...' : 'Password updated! Redirecting to Sign In...')
        window.setTimeout(() => router.push('/login'), 1200)
      }
    } catch (err) {
      setErrorMsg(err?.message || (isArabic ? 'تعذر إتمام الطلب.' : 'Could not process your request.'))
    } finally {
      setSubmitting(false)
    }
  }

  const isLogin = mode === 'login'
  const isRegister = mode === 'register'

  return (
    <div className={`w-full min-h-[calc(100vh-180px)] bg-[#F5F6F8] py-10 sm:py-14 px-4 ${isRtl ? 'rtl' : 'ltr'}`}>
      <div className="max-w-[1040px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        {/* Left Brand Panel */}
        <div
          className="hidden lg:flex lg:col-span-5 rounded-2xl bg-[#0D0609] text-white pt-7 px-7 pb-44 flex-col justify-start relative overflow-hidden shadow-[0_14px_36px_rgba(16,19,24,0.14)]"
        >
          <img
            src="/banner/reg.png"
            alt="Prestige Computers Laptop & Tech Setup"
            className="absolute inset-0 w-full h-full object-cover object-bottom pointer-events-none select-none"
          />
          <div
            aria-hidden="true"
            style={{
              background:
                'linear-gradient(180deg, rgba(13,6,9,0.90) 0%, rgba(13,6,9,0.62) 48%, rgba(13,6,9,0.08) 78%, transparent 100%)',
            }}
            className="absolute inset-0 pointer-events-none"
          />
          <div className="relative z-10">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-action-red text-white text-[11px] font-bold uppercase tracking-wider shadow-xs">
              {isArabic ? 'حساب عملاء بريستيج' : 'Prestige Customer Account'}
            </span>
            <h2 className="mt-4 text-[26px] font-black leading-tight tracking-tight">
              {isLogin
                ? (isArabic ? 'مرحباً بعودتك إلى بريستيج كمبيوترز' : 'Welcome back to Prestige Computers')
                : isRegister
                  ? (isArabic ? 'أنشئ حسابك في دقائق' : 'Create your account in Doha')
                  : (isArabic ? 'استعادة الوصول إلى حسابك' : 'Recover access to your account')}
            </h2>
            <p className="mt-2.5 text-[13px] text-slate-200 leading-relaxed">
              {isArabic
                ? 'تابع طلباتك بسهولة، احفظ عناوين التوصيل في قطر، واحتفظ بقائمة أجهزتك المفضلة عبر جميع الأجهزة.'
                : 'Track your orders, save delivery addresses in Qatar, and keep your wishlist synced across devices.'}
            </p>

            <div className="mt-5 pt-4 border-t border-white/15 space-y-2 text-[12px] text-slate-100">
              <div className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-action-red shrink-0" />
                <span>{isArabic ? 'سجل الطلبات والفواتير في مكان واحد' : 'Live order history & showroom pickup updates'}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-action-red shrink-0" />
                <span>{isArabic ? 'إتمام طلب أسرع في المرات القادمة' : 'Faster checkout with saved Qatar addresses'}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-action-red shrink-0" />
                <span>{isArabic ? 'المرقاب مول، الدوحة • +974 4145 3868' : 'Al-Mirqab Mall, Doha • +974 4145 3868'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Form Card */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/85 p-6 sm:p-8 lg:p-10 shadow-[0_8px_28px_rgba(16,19,24,0.06)] flex flex-col justify-center">
          {/* Switch Tabs (Login / Register) */}
          {mode !== 'forgot' && (
            <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[#F4F5F7] mb-6">
              <Link
                href={nextPath !== '/profile' ? `/login?next=${encodeURIComponent(nextPath)}` : '/login'}
                className={`min-h-10 rounded-lg text-[13px] font-bold flex items-center justify-center transition-all ${
                  isLogin ? 'bg-white text-charcoal shadow-xs' : 'text-muted-text hover:text-charcoal'
                }`}
              >
                {isArabic ? 'تسجيل الدخول' : 'Sign In'}
              </Link>
              <Link
                href={nextPath !== '/profile' ? `/register?next=${encodeURIComponent(nextPath)}` : '/register'}
                className={`min-h-10 rounded-lg text-[13px] font-bold flex items-center justify-center transition-all ${
                  isRegister ? 'bg-white text-charcoal shadow-xs' : 'text-muted-text hover:text-charcoal'
                }`}
              >
                {isArabic ? 'إنشاء حساب' : 'Create Account'}
              </Link>
            </div>
          )}

          <div className="mb-5">
            <h1 className="text-[22px] sm:text-[26px] font-semibold text-charcoal tracking-tight">
              {isLogin
                ? (isArabic ? 'تسجيل الدخول إلى حسابك' : 'Sign in to your account')
                : isRegister
                  ? (isArabic ? 'تسجيل حساب عميل جديد' : 'Create your customer account')
                  : (isArabic ? 'إعادة تعيين كلمة المرور' : 'Reset your password')}
            </h1>
            <p className="mt-1 text-[13px] text-muted-text">
              {isLogin
                ? (isArabic ? 'أدخل البريد الإلكتروني أو رقم الجوال وكلمة المرور.' : 'Enter your registered email or mobile number and password.')
                : isRegister
                  ? (isArabic ? 'انضم إلى بريستيج كمبيوترز لإدارة الطلبات والمفضلة.' : 'Join Prestige Computers to manage orders, addresses, and wishlist.')
                  : (isArabic ? 'اتبع الخطوات لاستعادة كلمة المرور.' : 'Follow the steps below to recover your account password.')}
            </p>
          </div>

          {errorMsg && (
            <div className="mb-4 rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-[12.5px] font-semibold text-red-700">
              {errorMsg}
            </div>
          )}

          {infoMsg && (
            <div className="mb-4 rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 text-[12.5px] font-semibold text-emerald-700">
              {infoMsg}
            </div>
          )}

          {isLogin && (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label htmlFor="auth-identifier" className="block text-[12px] font-bold text-charcoal mb-1.5">
                  {isArabic ? 'البريد الإلكتروني أو رقم الجوال *' : 'Email Address or Mobile Number *'}
                </label>
                <input
                  id="auth-identifier"
                  type="text"
                  required
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="name@example.com or +974 ..."
                  className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-[13.5px] text-charcoal focus:bg-white focus:border-action-red focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label htmlFor="auth-password" className="block text-[12px] font-bold text-charcoal mb-1.5">
                  {isArabic ? 'كلمة المرور *' : 'Password *'}
                </label>
                <div className="relative">
                  <input
                    id="auth-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 pr-11 text-[13.5px] text-charcoal focus:bg-white focus:border-action-red focus:outline-none transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    style={{ minWidth: '36px', minHeight: '36px' }}
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-lg text-muted-text hover:text-charcoal flex items-center justify-center cursor-pointer"
                  >
                    <EyeToggleIcon visible={showPassword} />
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full min-h-11 rounded-xl bg-action-red hover:bg-[#a81228] text-white text-[14px] font-bold shadow-xs transition-all cursor-pointer disabled:opacity-60"
              >
                {submitting
                  ? (isArabic ? 'جاري تسجيل الدخول...' : 'Signing In...')
                  : (isArabic ? 'تسجيل الدخول' : 'Sign In')}
              </button>
            </form>
          )}

          {isRegister && (
            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              {/* Profile Photo Uploader (Optional) */}
              <div className="flex items-center gap-4 p-3.5 rounded-xl bg-[#F8FAFC] border border-slate-200/80">
                <div className="relative w-14 h-14 rounded-full bg-white border border-slate-200 shadow-2xs overflow-hidden flex items-center justify-center shrink-0">
                  {avatarPreview ? (
                    <img
                      src={avatarPreview}
                      alt="Profile preview"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-6 h-6 text-slate-400" aria-hidden="true">
                      <path d="M20 21a8 8 0 1 0-16 0" strokeLinecap="round" />
                      <circle cx="12" cy="8" r="4" />
                    </svg>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="text-[12.5px] font-bold text-charcoal">
                    {isArabic ? 'صورة الملف الشخصي (اختياري)' : 'Profile Photo (Optional)'}
                  </div>
                  <p className="text-[11px] text-muted-text mt-0.5">
                    {isArabic ? 'JPG أو PNG أو WebP' : 'JPG, PNG or WebP · shown on your profile'}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => avatarInputRef.current?.click()}
                      style={{ minHeight: '30px', minWidth: 'auto' }}
                      className="px-3 py-1 rounded-lg bg-white hover:bg-slate-50 border border-slate-200 hover:border-action-red text-[11.5px] font-bold text-charcoal hover:text-action-red transition-colors cursor-pointer"
                    >
                      {avatarPreview
                        ? (isArabic ? 'تغيير الصورة' : 'Change Photo')
                        : (isArabic ? 'رفع صورة' : 'Upload Photo')}
                    </button>
                    {avatarPreview && (
                      <button
                        type="button"
                        onClick={() => {
                          setAvatarFile(null)
                          setAvatarPreview('')
                          if (avatarInputRef.current) avatarInputRef.current.value = ''
                        }}
                        style={{ minHeight: '30px', minWidth: 'auto' }}
                        className="px-2.5 py-1 rounded-lg text-[11.5px] font-semibold text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                      >
                        {isArabic ? 'إزالة' : 'Remove'}
                      </button>
                    )}
                    <input
                      ref={avatarInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleAvatarSelected}
                      className="hidden"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="reg-name" className="block text-[12px] font-bold text-charcoal mb-1.5">
                  {isArabic ? 'الاسم الكامل *' : 'Full Name *'}
                </label>
                <input
                  id="reg-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-[13.5px] text-charcoal focus:bg-white focus:border-action-red focus:outline-none transition-colors"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="reg-email" className="block text-[12px] font-bold text-charcoal mb-1.5">
                    {isArabic ? 'البريد الإلكتروني *' : 'Email Address *'}
                  </label>
                  <input
                    id="reg-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-[13.5px] text-charcoal focus:bg-white focus:border-action-red focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="reg-phone" className="block text-[12px] font-bold text-charcoal mb-1.5">
                    {isArabic ? 'رقم الجوال' : 'Mobile Number'}
                  </label>
                  <input
                    id="reg-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+974 5555 1234"
                    className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-[13.5px] text-charcoal focus:bg-white focus:border-action-red focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="reg-password" className="block text-[12px] font-bold text-charcoal mb-1.5">
                  {isArabic ? 'كلمة المرور (6 أحرف على الأقل) *' : 'Password (min 6 characters) *'}
                </label>
                <div className="relative">
                  <input
                    id="reg-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Create a strong password"
                    className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 pr-11 text-[13.5px] text-charcoal focus:bg-white focus:border-action-red focus:outline-none transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    style={{ minWidth: '36px', minHeight: '36px' }}
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-lg text-muted-text hover:text-charcoal flex items-center justify-center cursor-pointer"
                  >
                    <EyeToggleIcon visible={showPassword} />
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full min-h-11 rounded-xl bg-action-red hover:bg-[#a81228] text-white text-[14px] font-bold shadow-xs transition-all cursor-pointer disabled:opacity-60"
              >
                {submitting
                  ? (isArabic ? 'جاري إنشاء الحساب...' : 'Creating Account...')
                  : (isArabic ? 'إنشاء الحساب' : 'Create Account')}
              </button>
            </form>
          )}

          {mode === 'forgot' && (
            <form onSubmit={handleForgotSubmit} className="space-y-4">
              {forgotStep === 1 && (
                <div>
                  <label htmlFor="forgot-email" className="block text-[12px] font-bold text-charcoal mb-1.5">
                    {isArabic ? 'البريد الإلكتروني المسجل *' : 'Registered Email Address *'}
                  </label>
                  <input
                    id="forgot-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-[13.5px] text-charcoal focus:bg-white focus:border-action-red focus:outline-none"
                  />
                </div>
              )}

              {forgotStep === 2 && (
                <div>
                  <label htmlFor="forgot-code" className="block text-[12px] font-bold text-charcoal mb-1.5">
                    {isArabic ? 'رمز التحقق *' : 'Verification Code *'}
                  </label>
                  <input
                    id="forgot-code"
                    type="text"
                    required
                    value={resetCode}
                    onChange={(e) => setResetCode(e.target.value)}
                    placeholder="Enter 6-digit code"
                    className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-[13.5px] text-charcoal focus:bg-white focus:border-action-red focus:outline-none"
                  />
                </div>
              )}

              {forgotStep === 3 && (
                <div>
                  <label htmlFor="forgot-newpass" className="block text-[12px] font-bold text-charcoal mb-1.5">
                    {isArabic ? 'كلمة المرور الجديدة *' : 'New Password (min 6 characters) *'}
                  </label>
                  <input
                    id="forgot-newpass"
                    type="password"
                    required
                    minLength={6}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Enter new password"
                    className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-[13.5px] text-charcoal focus:bg-white focus:border-action-red focus:outline-none"
                  />
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full min-h-11 rounded-xl bg-action-red hover:bg-[#a81228] text-white text-[14px] font-bold shadow-xs transition-all cursor-pointer disabled:opacity-60"
              >
                {submitting
                  ? (isArabic ? 'جاري المعالجة...' : 'Please wait...')
                  : forgotStep === 1
                    ? (isArabic ? 'إرسال رمز التحقق' : 'Send Reset Code')
                    : forgotStep === 2
                      ? (isArabic ? 'تحقق من الرمز' : 'Verify Code')
                      : (isArabic ? 'تحديث كلمة المرور' : 'Update Password')}
              </button>

              <div className="text-center pt-1">
                <Link href="/login" className="text-[12.5px] font-semibold text-muted-text hover:text-action-red">
                  ← {isArabic ? 'العودة لتسجيل الدخول' : 'Back to Sign In'}
                </Link>
              </div>
            </form>
          )}

          {/* Account Required Notice */}
          <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-[12px] text-muted-text">
            <span>{isArabic ? 'يتطلب الحجز وإضافة المنتجات تسجيل الدخول أولاً' : 'Sign in or register to add to cart, wishlist, and order'}</span>
            <Link href={isRegister ? '/login' : '/register'} className="font-bold text-charcoal hover:text-action-red transition-colors">
              {isRegister
                ? (isArabic ? 'لديك حساب بالفعل؟ تسجيل الدخول ←' : 'Already registered? Sign In →')
                : (isArabic ? 'مستخدم جديد؟ أنشئ حسابك ←' : 'New customer? Register →')}
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function CustomerAuthView({ mode = 'login' }) {
  return (
    <Suspense fallback={<AuthCardSkeleton />}>
      <AuthFormInner mode={mode} />
    </Suspense>
  )
}
