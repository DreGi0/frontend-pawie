"use client";
import { useEffect, useState } from 'react';

export default function Home() {
  const [data, setData] = useState('');

  useEffect(() => {
    fetch('http://localhost:3000')
      .then(res => res.json())
      .then(data => setData(data.mensaje));
  }, []);

  return <h1>Mensaje del Backend: {data}</h1>;
}