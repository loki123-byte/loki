import React from 'react';

const Card = (props) => {
  return (
    <>
    <div className="w-64 p-4 border rounded-lg shadow">
      <h2>ID: {props.id}</h2>
      <h2>Name: {props.name}</h2>
      <p>Age: {props.age}</p>
      <p>Country: {props.country}</p>

      <button className='border rounded bg-blue-500 px-3 py-2 items-center'>Add Friend</button>
      </div>
    </>
  );
};

export default Card;