import { Component } from "react";
import Hedder from "./components/hedder/Hedder";
import SectionTitle from "./components/sectionTitle/SectionTitle";
import Slideshow from "./components/slideshow/Slideshow";
import Title from "./components/title/Title";
import { gameWorks, illustrations, profile, skills, slides } from "./data/portfolio";
import GameWork from "./views/GameWork/GameWork";
import "./styles/portfolio.css";

export default class App extends Component {
  render() {
    return (
      <div id="top" className="portfolio">
        <Hedder />
        <main>
          <Title />
          <Slideshow slides={slides} />

          <div className="portfolio__content">
            <section id="works" className="portfolio__section" aria-labelledby="works-heading">
              <SectionTitle id="works-heading" title="ゲーム作品" />
              <p className="portfolio__intro">ゲームは全てUnityで作成しています。</p>
              <div className="portfolio__game-list">
                {gameWorks.map((work) => (
                  <GameWork key={work.id} work={work} />
                ))}
              </div>
            </section>

            <section id="profile" className="portfolio__section" aria-labelledby="profile-heading">
              <SectionTitle id="profile-heading" title="プロフィール" />
              <div className="portfolio__profile">
                <p className="portfolio__profile-paragraph">
                  {profile.activities}
                  <br />
                  {profile.background}
                </p>
                <p className="portfolio__profile-paragraph">{profile.work}</p>
              </div>
            </section>

            <section id="skills" className="portfolio__section" aria-labelledby="skills-heading">
              <SectionTitle id="skills-heading" title="スキル" />
              <div className="portfolio__skills">
                {skills.map(({ title, items }) => (
                  <div key={title} className="portfolio__skill-group">
                    <h3 className="portfolio__skill-heading">{title}</h3>
                    <ul className="portfolio__skill-list">
                      {items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <section id="others" className="portfolio__section" aria-labelledby="others-heading">
              <SectionTitle id="others-heading" title="その他の情報" />
              <h3 className="portfolio__gallery-heading">イラスト（※追加予定）</h3>
              <div className="portfolio__gallery">
                {illustrations.map(({ src, alt, caption }) => (
                  <figure key={src} className="portfolio__gallery-item">
                    <img className="portfolio__gallery-image" src={src} alt={alt} loading="lazy" />
                    <figcaption className="portfolio__gallery-caption">{caption}</figcaption>
                  </figure>
                ))}
              </div>
            </section>
          </div>
        </main>
      </div>
    );
  }
}
