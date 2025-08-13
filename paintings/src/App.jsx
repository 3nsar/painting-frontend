import React, { useEffect, useState } from 'react'
import axios from 'axios';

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
          <img src={item.img} alt="pic" />
          <p key={item.id}>{item.name}</p>
          </>
        )
      }))}
    </div>
  )
}

export default App