import React from 'react'
import AcademicsHero from './AcademicsHero'
import ClassesOffered from './ClassesOffered'
import CurriculumSection from './CurriculumSection'
import StreamsOffered from './StreamsOffered'
import ExamSystem from './ExamSystem'
import ContactCTA from '../../components/ContactCTA'

const AcademicsMain = () => {
    return (
        <div>
            <AcademicsHero />
            <ClassesOffered />
            <CurriculumSection />
            <StreamsOffered />
            <ExamSystem />
            <ContactCTA />
        </div>
    )
}

export default AcademicsMain
