import React from 'react'
import Title from '../components/Title'
import { motion } from 'motion/react'
import SeoHead from '../components/SeoHead'

const Coupons = () => {
  return (
    <motion.div 
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
    className='px-6 md:px-16 lg:px-24 xl:px-32 2xl:px-48 mt-20 mb-50 text-sm max-w-7xl'>
      <SeoHead
        title="Coupons & Offers on Car Rental in Jabalpur | Paras Rentals"
        description="Check the latest coupons, discounts, and special self-drive car rental offers in Jabalpur at Paras Rentals."
        path="/coupons"
      />
      <Title title="Coming soon" subTitle="We’re crafting exciting coupons and special offers just for you. Coming very soon!" align={"left"} />
    </motion.div>
  )
}

export default Coupons
