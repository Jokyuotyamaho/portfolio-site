import { Component } from "react";
import type { Game } from "../../data/portfolio";
import "./ElementList.scss";

type ElementListProps = Pick<Game, "status" | "device" | "genre" | "duration" | "durationAsOf">;

export default class ElementList extends Component<ElementListProps> {
  render() {
    const { status, device, genre, duration, durationAsOf } = this.props;
    return (
      <dl className="game-metadata">
        <div className="game-metadata__item">
          <dt className="u-visually-hidden">公開状況</dt>
          <dd className="game-metadata__value">{status}</dd>
        </div>
        <div className="game-metadata__item">
          <dt className="game-metadata__label">デバイス</dt>
          <dd className="game-metadata__value">{device}</dd>
        </div>
        <div className="game-metadata__item">
          <dt className="game-metadata__label">ジャンル</dt>
          <dd className="game-metadata__value">{genre}</dd>
        </div>
        <div className="game-metadata__item">
          <dt className="game-metadata__label">開発期間</dt>
          <dd className="game-metadata__value">
            {duration}
            {durationAsOf && <small className="game-metadata__date">{durationAsOf}</small>}
          </dd>
        </div>
      </dl>
    );
  }
}
