import React from 'react'
import FacilitiesHero from './FacilitiesHero'
import AcademicFacilities from './AcademicFacilities'
import SportsAndActivity from './SportsAndActivity'
import ContactCTA from '../../components/ContactCTA'

const FacilitiesMain = () => {
    return (
        <div>
            <FacilitiesHero />
            <AcademicFacilities />
            <SportsAndActivity />
            <ContactCTA />
        </div>
    )
}

export default FacilitiesMain
