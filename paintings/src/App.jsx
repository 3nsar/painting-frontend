import React, { useEffect, useState } from 'react'
import axios from 'axios';
import Painting from './Painting';

const App = () => {

const [painting, setPainting] = useState([]);
const URL= "http://localhost:8080/api/paintings";

const [name, setName]=useState(''); 
const [painter, setPainter] = useState('');
const [img, setImg] = useState('');
const [year, setYear] = useState('');


  /*useEffect(() => {
    axios.get(url).then((response) => {
      setPainting(response.data);
    });
  }, []);*/

  useEffect(() => {
    const fetchPaintings = async () => {
      try {
        const res = await axios.get(URL);
        setPainting(res.data);
      } catch (err) {
        console.error("Fehler beim Laden:", err);
        setError("Konnte die Daten nicht laden");
      }
    };

    fetchPaintings();
  }, []);


  const handleSubmit = async (e)=>{
    e.preventDefault();
    try {
      const resp = await axios.post(URL, {name,painter,year,img});
      console.log(resp.data);
    } catch (error) {
      console.log(error.response);
    }
  };



  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Name</label>
        <input 
        type="text"
        id='name'
        value={name}
        onChange={(e) => setName(e.target.value)} 
        />

        <label htmlFor="painter">Painter</label>
                
        <input 
        type="text"
        id='painter'
        value={painter}
        onChange={(e) => setPainter(e.target.value)} 
        />
        <label htmlFor="year">Year</label>
        <input 
        type="text"
        id='year'
        value={year}
        onChange={(e) => setYear(e.target.value)} 
        />

        <label htmlFor="img">Img</label>
        <input 
        type="text"
        id='img'
        value={img}
        onChange={(e) => setImg(e.target.value)} 
        />
  <button type="submit">Speichern</button>

      </form>
      {painting.map((item =>{
        return(
          <>
          <Painting img={item.img} name={item.name} painter={item.painter} year={item.year} />
          </>
        )
      }))}
    </div>
  )
}

export default App