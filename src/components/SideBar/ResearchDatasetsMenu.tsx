/* @flow */

import React from 'react'
import cx from 'classnames'

import type { DownloadsMenuProps } from '../../types/download.types'

/**
 * @description [semantic menu means no links. we don't leave the page]
 *              [so, use buttons and scroll els into view using ids]
 * @param  {Object} e [event object]
 * @return {void} [if element not null, scroll into view]
 */
const _scrollIntoView = (e: React.MouseEvent<HTMLButtonElement>) => {
  if (typeof document === 'undefined') return
  // ### Responsible use of the data -> responsible-use-of-the-data
  // some cases like 'What are enforcement reports?' result in an
  // extra - at the end because the ? gets replaced with a -
  // but, it works and is easy, and isn't visible to the user
  // const id: string = e.target.textContent.replace(/(\s|\W)/g, '-').toLowerCase()
  const el: HTMLElement | null = document.getElementById((e.target as HTMLButtonElement).textContent || '')
  return el && el.scrollIntoView({
    behavior: 'smooth',
  })
}

const ResearchDatasetsMenu = (props: DownloadsMenuProps) => {
  const {
    bottomPos,
    content,
    isBottom,
  } = props

  const menuCx = cx({
    'doc-sidebar flex-box dir-column m-hide': true,
    'sb-bottom': isBottom,
  })

  return (
    <menu
      id='menu'
      className={menuCx}
      style={{
        // stick to bottom if near footer
        bottom: isBottom ? `${bottomPos}px` : undefined,
        height: isBottom ? 'initial' : undefined,
        // to account for the gradient overflow
        paddingBottom: !isBottom ? '75px' : undefined,
      }}>
      {
        content.map((c: string|Object, i: number) => {
          return (
            <button
              key={i}
              className='menu-item row weight-600'
              onClick={_scrollIntoView}
              dangerouslySetInnerHTML={{__html: c}}
            />
          )
        })
      }
      {
        props.isFixed &&
        !props.isBottom &&
        <span
          className='fixed bottom left right sb-gradient'
          style={{
            background: 'linear-gradient(to bottom, rgba(255,255,255,0) 0%,rgba(255,255,255,1) 100%)',
            height: '100px',
          }}
        />
      }
    </menu>
  )
}

ResearchDatasetsMenu.displayName = 'components/SideBar/ResearchDatasetsMenu'
export default ResearchDatasetsMenu
