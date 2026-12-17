import React, { Component } from 'react';
export default class Content extends Component {
  state = { first: '', second: '' };
  changeColor = (key, initial, next) => {
    this.setState(previous => ({ [key]: previous[key] === initial ? next : initial }));
  };
  render() {
    return <section>
      <p>Дата народження: 16.08.2007<br />Місце народження: м. Київ.</p>
      <p>Освіта: навчалася у школі №15.<br />Зараз навчаюся у Національному технічному університеті України «Київський політехнічний інститут імені Ігоря Сікорського», група ІО-41з.</p>
      <h3>Мої хобі</h3>
      <ul>
        <li id="element6" className={this.state.first} onClick={() => this.changeColor('first', 'blue', 'green')}>Спорт</li>
        <li className={`element7 ${this.state.second}`} onClick={() => this.changeColor('second', 'green', 'blue')}>Подорожі</li>
        <li>Бокс</li>
      </ul>
      <h3>Мої улюблені фільми</h3>
      <ol><li>Інтерстеллар</li><li>Початок</li><li>Зелена миля</li></ol>
      <h3>Улюблене місто</h3>
      <p>Одним із моїх улюблених міст є Київ. Це красиве місто з багатою історією, великою кількістю пам'яток та цікавих місць. Особливо мені подобаються архітектура міста, парки та краєвиди на Дніпро.</p>
    </section>;
  }
}
