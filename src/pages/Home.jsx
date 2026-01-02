import React from 'react'
import FeatureSection from '../components/FeatureSection'
import HeroSection from '../components/HeroSection'
import OurSeller from '../components/OurSeller'
import Promotion from '../components/Promotion'
import Testimonials from '../components/Testimonials'
import CTA from '../components/CTA'

const Home = () => {
  return (
    <>
    <HeroSection/>
    <OurSeller/>
    <FeatureSection/>
    <Promotion/>
    <Testimonials/>
    <CTA/>
    </>
  )
}

export default Home
