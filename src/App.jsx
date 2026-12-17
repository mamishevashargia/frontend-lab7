import React from 'react';
import Header from './components/Header.jsx';
import Content from './components/Content.jsx';
import Image from './components/Image.jsx';
import GoodsCard from './components/GoodsCard.jsx';
const base = 'https://cdn.dummyjson.com/product-images/beauty/';
const goods = [
  { id: 1, name: 'Туш для вій Essence', price: 249, photo: base + 'essence-mascara-lash-princess/1.webp' },
  { id: 2, name: 'Палітра тіней', price: 499, photo: base + 'eyeshadow-palette-with-mirror/1.webp' },
  { id: 3, name: 'Пудра для обличчя', price: 299, photo: base + 'powder-canister/1.webp' },
  { id: 4, name: 'Червона помада', price: 219, photo: base + 'red-lipstick/1.webp' },
  { id: 5, name: 'Червоний лак для нігтів', price: 129, photo: base + 'red-nail-polish/1.webp' },
  { id: 6, name: 'Парфуми Calvin Klein', price: 1599, photo: 'https://cdn.dummyjson.com/product-images/fragrances/calvin-klein-ck-one/1.webp' }
];
export default function App() {
  return <main>
    <Header />
    <Content />
    <Image src={`${import.meta.env.BASE_URL}kyiv.jpg`} alt="Київ" />
    <section className="gallery-section">
      <h2>Завдання 2. Галерея товарів</h2>
      <div className="gallery">{goods.map(good => <GoodsCard key={good.id} photo={good.photo} name={good.name} price={good.price} />)}</div>
    </section>
  </main>;
}
