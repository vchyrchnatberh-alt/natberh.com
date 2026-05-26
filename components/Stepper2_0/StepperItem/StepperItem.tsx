import React from 'react'
import { itemProps } from '../Stepper2_0'
import s from './style.module.scss'

const StepperItem = ({item}:{item: itemProps}) => {
  const {id, title, description} = item
    
  return (
    <div className={id % 2 === 0 ? s.item + ' ' + s.rightItem : s.item + ' ' + s.leftItem}>
      <div className={s.circle}>{id}</div>
      <div className={s.info}>
        <p>{title}</p>
        <p>{description}</p>
      </div>
    </div>
  )
}

export default StepperItem