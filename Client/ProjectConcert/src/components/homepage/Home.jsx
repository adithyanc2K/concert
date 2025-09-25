import React, { useEffect } from 'react'
import Image4 from "../../images/front4.png"


import SectionFourth from '../HomepageSections/fourthSection/sectionFourth'
import SectionFourth2 from '../HomepageSections/fourthSection/sectionFourth2'
import FirstSection from '../HomepageSections/firstsection/firstSection'
import SecondSection from '../HomepageSections/secondsection/secondSection'
import ThirdSection from '../HomepageSections/thirdsection/thirdSection'
import { useSelector } from 'react-redux'


function Home() {
  const user = useSelector((state)=> state.auth.user)
  return (
    
    <div>
        <div style={{height:"fit-content"}} id="mainbody" className="container-fluid">
            
                <FirstSection />
                <SecondSection />
                <ThirdSection />

            {
              user?(<SectionFourth2 />):(<SectionFourth />)
            }
            
        </div>

    </div>
  )
}

export default Home