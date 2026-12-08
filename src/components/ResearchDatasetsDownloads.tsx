/* @flow */

import React from 'react'
import '../css/components/KeyFacts.scss'
import type { ResearchDownloadsProps } from '../types/download.types'


class ResearchDatasetDownloads extends React.Component<ResearchDownloadsProps> {
  constructor (props: ResearchDownloadsProps) {
    super(props)
    console.log(this.props.articleInfo)
  }

  render () {
    return (
      <section className='key-facts'>
        <h3>{this.props.datasetTitle}</h3>
        <ul>
          {
            this.props.articleInfo &&
              <li>
                <i className='fa fa-sticky-note-o'/>
                <div className='label'>{this.props.articleInfo.length > 1 ? "Research Articles:": "Research Article:"}</div>
                <div className='value'>
                  <ul>
                    {
                      this.props.articleInfo.map(article => (
                        <li style={{borderTop: "hidden", display: 'block', padding: '5px 0'}} key={article.pubArticle}>
                          <a href={article.pubLink}>{article.inSitu && <span className='italic'>In situ </span>}{article.pubArticle}</a>
                          <div className='small italic'>{article.publisher}</div>
                          <div className='smallest'>{article.pubDate}</div>
                        </li>
                      ))
                    }
                  </ul>
                </div>
              </li>
          }
          {
            this.props.description &&
              <li>
                <i className='fa fa-pencil'/>
                <div className='label'>Description:</div>
                <div className='value'>{this.props.description}</div>
              </li>
          }
          <li>
            <i className='fa fa-database'/>
            <div className='label'>Dataset Download:</div>
            <div className='value'><a href={this.props.datasetLink}>{this.props.dataFile}</a></div>
          </li>
        </ul>
      </section>
    )
  }
}

export default ResearchDatasetDownloads
