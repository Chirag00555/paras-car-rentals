import React from 'react'
import { Outlet } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AnimatePresence, MotionConfig } from 'motion/react'
import { AppProvider, useAppContext } from '../context/AppContext'
import Navbar from './Navbar'
import Footer from './Footer'
import Login from './Login'
import ForgotPassword from './ForgotPassword'
import ResetPassword from './ResetPassword'
import VerifyOtp from './VerifyOtp'

const AuthModals = () => {
  const { showLogin, showOtp, showForgotPassword, showResetPassword, otpEmail } =
    useAppContext()

  return (
    <AnimatePresence>
      {showLogin && <Login />}
      {showForgotPassword && <ForgotPassword />}
      {showResetPassword && <ResetPassword />}
      {showOtp && <VerifyOtp email={otpEmail} />}
    </AnimatePresence>
  )
}

export const RootProviders = () => {
  return (
    <AppProvider>
      <MotionConfig viewport={{ once: true }}>
        <Toaster />
        <AuthModals />
        <Outlet />
      </MotionConfig>
    </AppProvider>
  )
}

const Layout = () => {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  )
}

export default Layout
