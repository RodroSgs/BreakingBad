import React from 'react'
import PersonajeItem from './PersonajeItem'
import Spinner from './Spinner'

const PersonajesGrid = ({items, isLoading}) => {
  return isLoading ? (
    <Spinner />
  ):(
    <section className = "cards">
        {items.map((item) => (
            <PersonajeItem key = {item.char_id} item = {item} />
        ))}
    </section>
  )
}

export default PersonajesGrid