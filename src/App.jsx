import React, { useState } from 'react'
import P from './P.jsx'
import Nav from './components/Nav.jsx';
import Header from './components/Header.jsx';
import Card from './components/Card.jsx';
 const App = () => {
    const [a, seta] = useState(1);
    const handlesubmit= (e) => {
e.preventDefault();
console.log("you are selected"); 
};
const user=
[
  {
    "id": 1,
    "name": "John Smith",
    "age": 28,
    "country": "USA",
    "photo": "https://randomuser.me/api/portraits/men/1.jpg"
  },
  {
    "id": 2,
    "name": "Emma Johnson",
    "age": 24,
    "country": "Canada",
    "photo": "https://randomuser.me/api/portraits/women/2.jpg"
  },
  {
    "id": 3,
    "name": "Rahul Sharma",
    "age": 30,
    "country": "India",
    "photo": "https://randomuser.me/api/portraits/men/3.jpg"
  },
  {
    "id": 4,
    "name": "Sophia Brown",
    "age": 26,
    "country": "Australia",
    "photo": "https://randomuser.me/api/portraits/women/4.jpg"
  },
  {
    "id": 5,
    "name": "Liam Wilson",
    "age": 32,
    "country": "United Kingdom",
    "photo": "https://randomuser.me/api/portraits/men/5.jpg"
  }
]
  return (
    <div className="bg-black text-white min-h-screen">
        <h1 className="text-4xl font-bold text-red-500">{a}</h1>
      
        <button className="mx-2 px-3 py-2 bg-green-400" onClick={()=>seta(a=>a+1)}>Suscriber</button>
         <button className="mx-2 px-3 py-2 bg-blue-400" onClick={()=>seta(a=>a-1)}>unsuscriber</button>
<P/>
<form onSubmit= {handlesubmit} className="flex gap-2 mt-4" >
  <input 
    type="text"
    placeholder="Enter name"
    className="border border-gray-500 px-3 py-2 rounded text-white  "
  />
  <button
    type="submit"
    className="bg-green-500 px-4 py-2 rounded text-white"
  >
    Submit
  </button>
</form>
<Header/>
<Nav/>
<div className="p-10 flex gap-10 mt-5 mb-8 flex-wrap">
  {user.map ((elem)=>{
return <Card key={elem.id} 
  id={elem.id}
name={elem.name}    
age={elem.age}  
country= {elem.country } />
    })
}
</div>
</div>
)
  
}
export default App
