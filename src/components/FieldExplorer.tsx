import React, { useCallback, useMemo, useState } from 'react'
import {marked} from 'marked'
import Scrollbars from 'react-custom-scrollbars'
import Select from 'react-select'
import Values from './RenderContentObject/Values'
import yamlGet from '../utils/yamlGet'
import FieldDownload from './FieldDownload'
import FieldExplorerContainer from '../containers/FieldExplorerContainer'
import '../css/components/FieldExplorer.scss'
import type { fieldExplorerProps, FieldExplorerContainerProps, fieldExplorerRenderObjectProps, FieldOption } from '../types'

const _renderLi = (props: FieldExplorerContainerProps) => {
  const {
    field,
    updateSelected,
    key,
    i,
    isFDA
  } = props

  // array
  let type: string = ''
  // one_of, etc
  let values = null
  // of strings
  let type2: string = ''
  // description text, can have docs
  let desc: string = ''
  // query syntax pattern
  let pattern: string = ''
  // whether field has .exact
  let isExact: boolean = false
  // keys in the selected field
  let field_keys: Array<any> = field ? Object.keys(field) : []

  const divCx: string = 'col t-range-marg-t-2 marg-b-2 t-range-6'

  if (field) {
    desc = field.description
    pattern = field.pattern
    if (typeof field.type === "string") {
      type = field.type
    }
    values = field.possible_values
    isExact = field.is_exact && field.is_exact
  }

  // field is an array (will have subkey of items)
  if (field && field.items) {
    desc = field.items.description
    pattern = field.items.pattern
    type2 = field.items.type
  }

  if (field_keys.indexOf("type") === -1 || typeof field.type !== "string") {
    return (
      render_object({
        fields: field,
        updateSelected,
        selectedField: key,
        i: i
      })
    )
  }

  return (
    <div
      className='flex-box flex-wrap dir-column pad-2 b-t-light-1'
      key={i}>
      <div className={divCx}>
        <pre className='pad-1 hljs-string inline-block'>
          {type}{type2 && ` of ${type2}s`}
        </pre>
      </div>
      <div className={divCx}>
        {
          desc &&
          <div
            dangerouslySetInnerHTML={{__html: marked(desc)}}
          />
        }
        {
          isExact &&
          <div>
            <p>This is an <code className='inline-block'>.exact</code> field. It has been indexed both as its exact string content, and also tokenized.</p>
            <ul>
              <li className='bullet'>
                <p><code className='hljs-string inline-block'>search={key}:"FOO+BAR"</code><br />
                  Searches for records where either <code className='inline-block'>FOO</code> or <code className='inline-block'>BAR</code> appear anywhere in this field.</p>
              </li>
              <li className='bullet'>
                <p><code className='hljs-string inline-block'>search={key}.exact:"FOO+BAR"</code><br />
                  Searches for records where exactly and only <code className='inline-block'>FOO BAR</code> appears in this field.</p>
              </li>
              <li className='bullet'>
                <p><code className='hljs-string inline-block'>count={key}</code><br />
                  Counts the tokenized values of this field. Instances of <code className='inline-block'>FOO</code> and <code className='inline-block'>BAR</code> are counted separately.</p>
              </li>
              <li className='bullet'>
                <p><code className='hljs-string inline-block'>count={key}.exact</code><br />
                  Counts the exact values of this field. <code className='inline-block'>FOO BAR</code>, <code className='inline-block'>BAR FOO</code>, <code className='inline-block'>FOO</code>, and <code className='inline-block'>BAR</code> would all be counted separately, along with other combinations that contain these terms.</p>
              </li>
            </ul>
          </div>
        }
        {
          values &&
          Object.keys(values.value).length <= 4 &&
          <Values
            values={values}
          />
        }
        {
          isFDA &&
          pattern &&
          <div>
            Values follow this pattern
          </div>
        }
        {
          isFDA &&
          pattern &&
          <div className='row'>
            <pre className='inline-block pad-1'>{pattern}</pre>
          </div>
        }
        {
          values &&
          Object.keys(values.value).length > 4 &&
          <div className='row'>
            <Values
              values={values}
            />
          </div>
        }
      </div>
    </div>
  )
}

function render_object(props: fieldExplorerRenderObjectProps) {
  const {
    fields,
    selectedField,
    updateSelected,
    i
  } = props

  return (
    <div className='row marg-t-2' key={i}>
      <ul className='field-list flex-box dir-column flex-wrap marg-l-2 marg-r-2'>
        {
          Object.keys(fields || {}).map((v: string, k) => (
            <li
              className="field-list-item"
              key={k}>
              <button
                className='marg-b-1 field-name'
                title={selectedField === "fields" ? v: selectedField.concat(".", v)}
                onClick={updateSelected}>
                {v}
              </button>
              {
                typeof fields[v]?.type === 'string' &&
                <span className='pad-1 hljs-string inline-block'>{fields[v]['type']}</span>
              }
            </li>
          ))
        }
      </ul>
    </div>
  )
}

// isFieldList: whether the keys of `fields` are field names. If not, `fields` is the
// definition of a single field, where `properties` and `items` hold its nested fields.
// This matters because a field can itself be named `properties` (see other/substance).
function get_fields(fields: { [x: string]: any }, prefix?: string, isFieldList: boolean = false): FieldOption[] {
  return Object.keys(fields).reduce<FieldOption[]>(function(acc, key){
    let value = fields[key];
    if (typeof value === 'object' && value !== null && key !== 'possible_values') {
      if (isFieldList || ['properties', 'items'].indexOf(key) === -1) {
        const name = (typeof prefix === 'undefined') ? key : prefix + '.' + key
        acc.push({label: name, value: name})
        acc.push.apply(acc, get_fields(value, name))
      }
      else {
        acc.push.apply(acc, get_fields(value, prefix, key === 'properties'))
      }
    }
    return acc;
  }, []);
}


// called by Content
// normally _content.yaml contains string content that
// we either render out directly, or use as a flag
// to know when to render other components
//
// sometimes though we have object in _content, usually
// for api examples or for rendering out fields for an
// endpoint. this component handles rendering the objects
const FieldExplorer = (props: fieldExplorerProps) => {
  const {
    k, // key basically. can't pass key as prop
    // big pre blocks (code examples) on some pages
    fields,
    meta,
    selectedField,
    updateField,
    updateSelected
  } = props

  let fieldNames = get_fields(fields.properties, undefined, true)
  // Find the selected option object based on selectedField string
  const selectedOption = fieldNames.find(opt => opt.value === selectedField) || null;

  return (
    <section key={k} className="field-explorer">
      <Select
        name="form-field-name"
        aria-label="form-field-name"
        value={selectedOption}
        options={fieldNames}
        onChange={updateField}
        placeholder="Search the fields"
      />
      <div className='sans weight-600 marg-t-2 marg-b-1'>Navigate the fields:</div>
      <Scrollbars autoHeight autoHeightMin={100} autoHeightMax={500} className="field-explorer-border">
        {
          selectedField === 'fields' ?
            render_object({
              fields: fields.properties,
              updateSelected,
              selectedField,
              i: k
            }):
            _renderLi({
              field: yamlGet(selectedField, fields),
              updateSelected,
              key: selectedField,
              i: k,
              isFDA: false
            })
        }
      </Scrollbars>
      <h4 className="marg-t-2">Download the Fields Reference Document:</h4>
      <FieldDownload meta={meta} k={k}/>
    </section>
  )
}

FieldExplorer.displayName = 'components/FieldExplorer'
export default FieldExplorerContainer(FieldExplorer)