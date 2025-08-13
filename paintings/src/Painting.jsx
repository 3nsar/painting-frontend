import React from 'react'

const Painting = (props) => {
  return (
    <div>
        <img src={props.img} alt="pic" height="200px" />
        <p>Name: {props.name}</p>
        <p>Painter: {props.painter}</p>
        <p>Year: {props.year}</p>

    </div>
  )
}

export default Painting