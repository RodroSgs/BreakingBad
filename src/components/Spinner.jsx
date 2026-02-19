import React from 'react'
import spinnner from '../assets/spinner.gif'

const Spinner = () => {
  return (
    <img
        src = {spinnner}
        alt = 'Loading'
        style = {{ width: '200px', margin: 'auto', display: 'block'}}
    />
  )
}

export default Spinner