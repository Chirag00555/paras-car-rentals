import React from 'react'
import Hero from '../components/Hero'
import FeaturedSection from '../components/FeaturedSection'
// import Banner from '../components/Banner'
import Testimonial from '../components/Testimonial'
// import Newsletter from '../components/Newsletter'
import SeoHead from '../components/SeoHead'


const Home = () => {
  return (
    <>
      <SeoHead
        title="Car Rental in Jabalpur | Self Drive Cars | Paras Rentals"
        description="Rent self-drive cars in Jabalpur with transparent daily pricing. Hatchbacks, sedans & SUVs near Railway Station & Dumna Airport. Book online in 2 minutes."
        path="/"
      />
      <Hero/>
      <FeaturedSection/>
      {/* <Banner/> */}
      <Testimonial/>
      {/* <Newsletter/> */}
      
    </>
  )
}

export default Home
