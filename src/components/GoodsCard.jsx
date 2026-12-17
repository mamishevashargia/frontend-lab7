import React from 'react';
export default function GoodsCard({ photo, name, price }) {
  return <article className="goods-card">
    <img src={photo} alt={name} onError={event => { if (event.currentTarget.src.endsWith("placeholder.svg")) return; event.currentTarget.src = `${import.meta.env.BASE_URL}placeholder.svg`; }} />
    <h3>{name}</h3>
    <p>Ціна: {price} грн</p>
  </article>;
}
