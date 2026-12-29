import React from "react"
import Link from "gatsby-link"

import KeyFacts from '../../../../components/RenderContentObject/KeyFacts'
import meta from './_meta.yaml'

class IndexRoute extends React.Component {
  render () {

    return (
      <section className='doc-content'>
        <h2>Drug Risk Evaluation and Mitigation Strategies (REMS) Overview</h2>
        <p>The Food and Drug Administration Amendments Act of 2007 gave FDA the authority to require a Risk Evaluation
          and Mitigation Strategy (REMS) from manufacturers to ensure that the benefits of a drug or biological product
          outweigh its risks.</p>

        <KeyFacts
          noun_name={meta.api_path.split("/")[1]}
          endpoint_name={meta.api_path.split("/")[2]}
          status={meta.status}
        />

        <h3>Additional Information About REMS</h3>
        <p>To read more about REMS, please visit:</p>
        <ul>
          <li><a href='https://www.accessdata.fda.gov/scripts/cder/rems/index.cfm?event=RemsData.page'>REMS</a></li>
        </ul>

        <h3>Responsible use of the data</h3>
        <p>Do not rely on openFDA to make decisions regarding medical care. Always speak to your health provider about the risks and benefits of FDA-regulated products. We may limit or otherwise restrict your access to the Application Programming Interface in line with our <Link to="/terms/">Terms of Service</Link></p>
      </section>
    )
  }
}

export default IndexRoute
