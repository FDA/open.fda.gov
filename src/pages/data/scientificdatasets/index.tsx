/* @flow */

import React from 'react'

import SideBar from '../../../components/SideBar'
import SideBarContainer from '../../../containers/SideBarContainer'
import ResearchDatasetDownloads from "../../../components/ResearchDatasetsDownloads"


const ComposedSidebar = SideBarContainer(SideBar)


export default () => (
  <section className='relative row content-wrapper'>

    <ComposedSidebar
      researchDatasets={['mSphere', 'Optically Accessible Dry Powder Inhaler Devices Database', 'Linear and Star PLGAs in Pasireotide Pamoate Microsphere Formulations']}
    />

    <div className='float-r ref-content' style={{ paddingTop: '30px', maxWidth: '100%' }}>
      <h2 style={{paddingBottom: '20px'}}>Downloadable Datasets</h2>
      <ul id='scientific-dataset-downloads'>
        <li id='mSphere'>
          <section className='marg-b-3 clearfix'>
            <ResearchDatasetDownloads
              datasetTitle='mSphere'
              datasetLink='https://download.open.fda.gov/scientific/mSphere_raw_data.zip'
              dataFile='mSphere_raw_data.zip'
            />
          </section>
        </li>
        <li id='high-speed-imaging'>
          <section className='marg-b-3 clearfix'>
            <ResearchDatasetDownloads
              datasetTitle='Optically Accessible Dry Powder Inhaler Devices Database'
              datasetLink='https://download.open.fda.gov/scientific/oadpidd_raw_data.zip'
              dataFile='oadpidd_raw_data.zip'
              description='This database contains data obtained from next generation impaction (NGI) and high-performance liquid chromatography (HPLC) of particles after they exit dry powder inhaler (DPI) devices and pass through a United States Pharmacopeia (USP) induction port. This database also contains high-speed imaging (HSI) and optical coherence tomography (OCT) data of particles inside optically accessible dry powder inhaler (DPI) devices.'
              articleInfo={[
                {
                  pubArticle: 'Relating in-device particle behaviour to aerosol metrics using high-speed imaging and NGI measurements',
                  publisher: 'International Journal of Pharmaceutics',
                  pubDate: '2026 Oct 29',
                  pubLink: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13714750/'
                },
                {
                  pubArticle: 'Characterization of Aerosol Deposition in Dry Powder Inhalers using Optical Coherence Tomography',
                  publisher: 'International Journal of Pharmaceutics',
                  pubDate: '2026 Aug 27',
                  pubLink: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13510191/',
                  inSitu: true
                },
              ]}
            />
          </section>
        </li>
        <li id='high-speed-imaging'>
          <section className='marg-b-3 clearfix'>
            <ResearchDatasetDownloads
              datasetTitle='Linear and Star PLGAs in Pasireotide Pamoate Microsphere Formulations'
              datasetLink='https://download.open.fda.gov/scientific/lasplgaippmf_raw_data.zip'
              dataFile='lasplgaippmf_raw_data.zip'
              description='This database contains the raw and processed datasets required to reproduce the figures and tables.'
              // articleInfo={[
              //   {
              //     pubArticle: 'Analysis of linear and star PLGAs in pasireotide pamoate microsphere formulations',
              //     publisher: 'Royal Society of Chemistry',
              //     pubDate: '2027',
              //     pubLink: ''
              //   }
              // ]}
            />
          </section>
        </li>
      </ul>
    </div>
  </section>
)
