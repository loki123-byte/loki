import React, {useState} from 'react'
import Product from "./product";

function App() {
  const [first, setfirst] = useState(13);
  return (
    <>
    <h1>{first}</h1>
      <button onClick={()=>setfirst(first+1)} className='px-3 py-1 bg-green-500 rounded-md  text-xs'>click</button>
    </> 
  );
}

export default App;