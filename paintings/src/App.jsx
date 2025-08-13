import React, { useEffect, useState } from 'react'
import axios from 'axios';
import Painting from './Painting';

const App = () => {

const [painting, setPainting] = useState([]);
const url = "http://localhost:8080/api/paintings";


  useEffect(() => {
    axios.get(url).then((response) => {
      setPainting(response.data);
    });
  }, []);


  return (
    <div>
      {painting.map((item =>{
        return(
          <>
          <Painting img={item.img} name={item.name} />
          </>
        )
      }))}
    </div>
  )
}

export default App