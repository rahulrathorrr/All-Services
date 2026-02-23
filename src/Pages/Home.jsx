import React from 'react'
import Hero from '../Components/Hero'
import WhatMakesUsDifferent from '../Components/WhatMakesUsDifferent'
import ServiceSnapshot from '../Components/ServiceSnapshot'
import LocalContext from '../Components/LocalContext'
import EarlyStageCTA from '../Components/EarlyStageCTA'

const Home = () => {
  return (
    <div>
        <Hero/>
        <WhatMakesUsDifferent/> 
        <ServiceSnapshot/>
        <LocalContext/>
        <EarlyStageCTA/>
    </div>
  )
}

export default Home