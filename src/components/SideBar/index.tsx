/* @flow */

import React from 'react'
import cx from 'classnames'

import CustomMenu from './CustomMenu'
import ReferenceMenu from './ReferenceMenu'
import DownloadsMenu from './DownloadsMenu'
import type {tMenu} from '../../constants/types/menu'
import ResearchDatasetsMenu from "./ResearchDatasetsMenu"

type tPROPS = {
  bottom: boolean;
  bottomPos: number;
  bp: Object;
  className: string;
  downloads: Array<Array<string>|Object>;
  researchDatasets: Array<Array<string>|Object>;
  fixed: boolean;
  menu: tMenu;
  reference: Array<Array<string>|Object>;
  style: Object;
  [key: string]: any;
  type: string;
  infographics: Array<Object>;
  infographicDefinitions: Object;
  explorers: Object;
  fields: Object;
};
type tSTATE = {
  bottom: boolean;
  bottomPos: number;
  fixed: boolean;
};

/**
 * @description [sidebar for endpoint basics and reference pages]
 *              [important: is not always composed by SidebarContainer]
 *              [this means it can have different functionality]
 *              [depending on it's end use (sticky vs non-sticky)]
 */
const SideBar: React.FC<tPROPS & tSTATE> = (props) => {
  const {
    // for sticky sidebar, are we at the bottom
    bottom,
    // the actual px position of the bottom
    bottomPos,
    // breakpoint object
    bp,
    // pass through prop for applying classes
    className,
    // data for rendering downloads menu
    downloads,
    // data for rendering scientific datasets menu
    researchDatasets,
    // is the sidebar sticky
    fixed,
    // menu data for rendering infographic menu
    menu,
    // reference data for rendering reference menu
    reference,
    // pass through prop for applying styles
    style,
  } = props

  const sideBarCx = cx({
    'sb-fixed': fixed,

  })

  const wrapCx = cx({
    'Sticky relative col sb': true,
    [className]: !!className,
  })

  // aside === relative position, holds sidebar in place
  // inner div === if sidebar is sticky, this is what moves

  return (
    <aside
      id='sidebarWrap'
      className={wrapCx}
      style={{
        ...style,
        maxWidth: '300px',
      }}>
      <div className={sideBarCx}>
        {
          menu &&
          <CustomMenu
            menu={menu}
          />
        }
        {
          reference &&
          <ReferenceMenu
            content={reference}
            isFixed={fixed}
            isBottom={bottom}
          />
        }
        {
          downloads &&
          <DownloadsMenu
            bottomPos={bottomPos}
            content={downloads}
            isFixed={fixed}
            isBottom={bottom}
          />
        }
        {
          researchDatasets &&
          <ResearchDatasetsMenu
            bottomPos={bottomPos}
            content={researchDatasets}
            isFixed={fixed}
            isBottom={bottom}
          />
        }
      </div>
    </aside>
  )
}

SideBar.displayName = 'components/Sidebar'
export default SideBar
