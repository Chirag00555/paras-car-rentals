import React from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'

const NotFound = () => {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-6 py-24 text-center bg-light">
      <Helmet>
        <title>Page Not Found | Paras Rentals</title>
        <meta name="robots" content="noindex, nofollow" />
        <meta name="description" content="The page you are looking for could not be found on Paras Rentals." />
      </Helmet>

      <p className="text-primary font-semibold text-lg mb-2">404</p>
      <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
        Page Not Found
      </h1>
      <p className="text-gray-500 max-w-md mb-8">
        Sorry, the page you are looking for does not exist or may have been moved.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-4">
        <Link
          to="/"
          className="px-6 py-2.5 bg-primary hover:bg-primary-dull text-white rounded-lg transition-all"
        >
          Back to Home
        </Link>
        <Link
          to="/cars"
          className="px-6 py-2.5 border border-borderColor bg-white hover:bg-gray-50 text-gray-700 rounded-lg transition-all"
        >
          Browse Cars
        </Link>
      </div>
    </div>
  )
}

export default NotFound
