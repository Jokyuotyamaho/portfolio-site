import { Component } from "react";
import "./SectionTitle.scss";

type SectionTitleProps = {
  id?: string;
  title: string;
};

export default class SectionTitle extends Component<SectionTitleProps> {
  render() {
    const { id, title } = this.props;

    return (
      <h2 id={id} className="section-title">
        {title}
      </h2>
    );
  }
}
