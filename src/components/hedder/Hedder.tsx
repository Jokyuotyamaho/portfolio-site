import { Component } from "react";
import "./Hedder.scss";

export default class Hedder extends Component {
  render() {
    return (
      <header className="site-header">
        <nav className="site-header__nav" aria-label="ナビゲーション">
          <a className="site-header__link" href="#top">トップ</a>
          <a className="site-header__link" href="#works">ゲーム作品</a>
          <a className="site-header__link" href="#profile">プロフィール</a>
          <a className="site-header__link" href="#skills">スキル</a>
          <a className="site-header__link" href="#others">その他の情報</a>
        </nav>
      </header>
    );
  }
}
