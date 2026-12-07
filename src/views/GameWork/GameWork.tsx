import { Component, type ReactNode } from "react";
import ElementList from "../../components/elementList/ElementList";
import type { Game } from "../../data/portfolio";
import "./GameWork.scss";

function getYouTubeVideoId(url: string): string | null {
  try {
    const video = new URL(url);
    if (video.protocol !== "https:" && video.protocol !== "http:") return null;

    if (video.hostname === "youtu.be") return video.pathname.slice(1);
    if (!["youtube.com", "www.youtube.com", "m.youtube.com"].includes(video.hostname)) return null;

    if (video.pathname === "/watch") return video.searchParams.get("v");
    return video.pathname.match(/^\/(?:shorts|live|embed)\/([^/]+)\/?$/)?.[1] ?? null;
  } catch {
    return null;
  }
}

type GameMediaProps = {
  work: Game;
};

type GameMediaState = {
  playingVideoId: string | undefined;
};

class GameMedia extends Component<GameMediaProps, GameMediaState> {
  state: GameMediaState = {
    playingVideoId: undefined,
  };

  render(): ReactNode {
    const { work } = this.props;
    const videoId = getYouTubeVideoId(work.youtubeUrl ?? "") ?? work.youtubeId?.trim();
    const canPlay = videoId && /^[A-Za-z0-9_-]{11}$/.test(videoId);
    const isPlaying = canPlay && this.state.playingVideoId === videoId;
    const poster = work.image && (
      <img
        className="game-work__poster"
        src={work.image.src}
        alt={canPlay ? "" : work.image.alt}
        loading="lazy"
        decoding="async"
      />
    );

    return (
      <div className="game-work__media" data-shape={work.mediaShape} data-video={canPlay ? "" : undefined}>
        {isPlaying ? (
          <iframe
            className="game-work__video"
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&playsinline=1`}
            title={`${work.title}のYouTube動画`}
            allow="autoplay; encrypted-media; picture-in-picture; web-share"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            ref={(player) => {
              player?.focus();
            }}
          />
        ) : canPlay ? (
          <button
            type="button"
            className="game-work__play-button"
            aria-label={`${work.title}のYouTube動画を再生`}
            onClick={() => this.setState({ playingVideoId: videoId })}
          >
            {poster}
            <span className="game-work__play-icon" aria-hidden="true">
              ▶
            </span>
          </button>
        ) : (
          (poster ?? <p className="game-work__placeholder">映像準備中</p>)
        )}
      </div>
    );
  }
}

type GameWorkProps = {
  work: Game;
};

export default class GameWork extends Component<GameWorkProps> {
  render() {
    const { work } = this.props;
    const titleId = `${work.id}-title`;

    return (
      <article id={work.id} className="game-work" aria-labelledby={titleId}>
        <GameMedia work={work} />
        <div className="game-work__details">
          <h3 className="game-work__title" id={titleId}>
            {work.title}
          </h3>
          <ElementList
            status={work.status}
            device={work.device}
            genre={work.genre}
            duration={work.duration}
            durationAsOf={work.durationAsOf}
          />
          {work.description.length > 0 && (
            <div className="game-work__description">
              {work.description.map((text) => (
                <p className="game-work__description-text" key={text}>
                  {text}
                </p>
              ))}
            </div>
          )}
          {(work.githubUrl || work.store || work.pendingStore) && (
            <div className="game-work__links">
              {work.githubUrl && (
                <a href={work.githubUrl} className="game-work__link game-work__link--source">
                  GitHub
                </a>
              )}

              {work.store && (
                <a
                  href={work.store.url}
                  className={work.store.badge ? undefined : "game-work__link game-work__link--store"}
                >
                  {work.store.badge ? (
                    <img className="game-work__store-badge" src={work.store.badge.src} alt={work.store.badge.alt} />
                  ) : (
                    work.store.label
                  )}
                </a>
              )}
              {work.pendingStore && !work.store && <p className="game-work__store-status">{work.pendingStore}</p>}
            </div>
          )}
        </div>
      </article>
    );
  }
}
