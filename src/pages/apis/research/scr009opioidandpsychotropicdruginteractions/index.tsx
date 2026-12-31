import React from "react"
import Link from "gatsby-link"


class IndexRoute extends React.Component {
  render () {

    return (
      <section className='doc-content'>
        <h2>SCR009 Opioid and Psychotropic Drug Interactions Research Overview</h2>

        <p>This dataset is associated with the research papers "Effect of midazolam co-administered with oxycodone on ventilation: a randomised clinical trial in healthy volunteers" and "Effect of Paroxetine or Quetiapine Combined With Oxycodone vs Oxycodone Alone on Ventilation During Hypercapnia".</p>

        <p><a href='https://www.ovid.com/journals/bjant/abstract/10.1016/j.bja.2024.11.047~effect-of-midazolam-co-administered-with-oxycodone-on?redirectionsource=fulltextview'>View the research article "Effect of midazolam co-administered with oxycodone on ventilation: a randomised clinical trial in healthy volunteers".</a></p>
        <p><a href='https://jamanetwork.com/journals/jama/fullarticle/2797225'>View the research article "Effect of Paroxetine or Quetiapine Combined With Oxycodone vs Oxycodone Alone on Ventilation During Hypercapnia".</a></p>
        <p><a href='https://download.open.fda.gov/scr009opioidandpsychotropicdruginteractions_source_data.zip'>Download the source files</a></p>

        <h3>Responsible use of the data</h3>
        <p>Do not rely on openFDA to make decisions regarding medical care. Always speak to your health provider about the risks and benefits of FDA-regulated products. We may limit or otherwise restrict your access to the API in line with our <Link to='/terms/'>Terms of Service</Link>.</p>
      </section>
    )
  }
}

export default IndexRoute
