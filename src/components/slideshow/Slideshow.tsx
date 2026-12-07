import { Component } from "react";
import type { CSSProperties } from "react";
import type { PortfolioImage } from "../../data/portfolio";
import "./Slideshow.scss";

// 画面内に収まる画像の枚数
const VISIBLE_SLIDES = 5;

type SlideshowProps = {
  slides: readonly PortfolioImage[];
};

export default class Slideshow extends Component<SlideshowProps> {
  render() {
    const { slides } = this.props;

    if (slides.length === 0) return null;

    // 1周分が画面外に出ても、後続の画像で画面幅を埋められるようにする。
    const copies = Math.ceil(VISIBLE_SLIDES / slides.length) + 1;
    const trackStyle = {
      "--slideshow-columns": VISIBLE_SLIDES,
      "--slideshow-copies": copies,
      "--slideshow-duration": `${slides.length * 7}s`,
    } as CSSProperties;

    return (
      <section className="slideshow" aria-label="作品画像リスト" aria-roledescription="スライドショー">
        <div className="slideshow__track" style={trackStyle}>
          {Array.from({ length: copies }, (_, copy) => (
            <div key={copy} className="slideshow__cycle" aria-hidden={copy > 0 || undefined}>
              {slides.map(({ src, alt }, index) => (
                <img className="slideshow__image" key={index} src={src} alt={copy === 0 ? alt : ""} draggable={false} />
              ))}
            </div>
          ))}
        </div>
      </section>
    );
  }
}
