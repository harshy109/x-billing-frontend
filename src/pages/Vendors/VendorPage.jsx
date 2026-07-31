import React from 'react'
import VendorOnboarding from './VendorOnboarding'

const VendorPage = () => {
    const {id} = req.params.id;
  return (
    <div>
        <VendorOnboarding id ={id}/>
    </div>
  )
}

export default VendorPage