import React, { Component } from "react";

export class NewsItem extends Component {
  render() {
    let { title, description, url, newsurl,author,date } = this.props;

    return (
      <div>
        <div className="card">
          <img
            src={
              url
                ? url
                : "https://gizmodo.com/app/uploads/2024/08/A-bitcoin-token.jpg"
            }
            className="card-img-top"
            alt="News"
          />
          <div className="card-body">
            <h5 className="card-title">{title}</h5>
            <p className="card-text">{description}</p>

            <p className="card-text"><small className="text-muted"> By  {author} on {new Date(date).toGMTString()}</small></p>
            <a
              href={newsurl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-sm btn-primary"
            >
              Read more
            </a>
          </div>
        </div>
      </div>
    );
  }
}

export default NewsItem;
