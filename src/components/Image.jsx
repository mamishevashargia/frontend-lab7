import React, { useState } from 'react';
export default function Image({ src, alt }) {
  const [widths, setWidths] = useState([600]);
  function resize(delta) {
    setWidths(previous => previous.map((width, index) => index === previous.length - 1 ? Math.max(100, width + delta) : width));
  }
  return <>
    <div id="images">{widths.map((width, index) => <a key={index} href={src} target="_blank" rel="noreferrer"><img src={src} alt={alt} width={width} /></a>)}</div>
    <div className="controls">
      <button type="button" onClick={() => setWidths(previous => [...previous, 600])}>Додати</button>
      <button type="button" onClick={() => resize(100)}>Збільшити</button>
      <button type="button" onClick={() => resize(-100)}>Зменшити</button>
      <button type="button" onClick={() => setWidths(previous => previous.slice(0, -1))}>Видалити</button>
    </div>
  </>;
}
