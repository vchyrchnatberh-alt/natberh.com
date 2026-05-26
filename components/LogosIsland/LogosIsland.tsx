import { techs } from 'components/Canvases/TechnologyCanvas/TechCanvas'
import Image from 'next/image'
import React from 'react'
import s from './style.module.scss'

const LogosIsland = () => {
  const logos = techs


  return (
    <div className={s.container}>
      {logos.map((el, idx) => idx < 15 && <div key={idx} className={s.circle}>
        <Image src={el} fill object-fit='cover' alt='' />
      </div>
      )}
      <div className={s.centerCircle}>
        {logos.map((el, idx) => idx > 14 && <div key={idx} className={s.centerLogos}>
          <Image src={el} fill object-fit='cover' alt='' />
        </div>
        )}
      </div>
    </div>
  )
}

export default LogosIsland