import React from 'react'

const Painting = (props) => {
  return (
    <div>
        <img src={props.img} alt="pic" />
        <p>Name: {props.name}</p>

    </div>
  )
}

export default Painting