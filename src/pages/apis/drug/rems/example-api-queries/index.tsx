import React from "react"

import QueryTour from '../../../../../components/QueryTour'
import explorers from '../_explorers.yaml'

class IndexRoute extends React.Component {
  render () {

    const oneREMS = explorers.oneREMS
    const approved2010 = explorers.approved2010
    const countByType = explorers.countByType


    return (
      <section className='doc-content'>
        <h2>Example REMS queries</h2>
        <p>To help get you started, we have provided some query examples below. Use the Run query button to call the Application Programming Interface and get back results. You can experiment by editing the example queries in the black text box.</p>
        <QueryTour
          desc={oneREMS.description}
          query={oneREMS.query}
          params={oneREMS.params}
          title={oneREMS.title}
          name={'oneREMS'}
        />
        <QueryTour
          desc={approved2010.description}
          query={approved2010.query}
          params={approved2010.params}
          title={approved2010.title}
          name={'approved2010'}
        />
        <QueryTour
          desc={countByType.description}
          query={countByType.query}
          params={countByType.params}
          title={countByType.title}
          name={'countByType'}
        />
      </section>
    )
  }
}

export default IndexRoute
