import { registerBlockType } from '@wordpress/blocks';
import { RawHTML, renderToString } from '@wordpress/element';
import { useBlockProps, InnerBlocks, RichText, InspectorControls } from '@wordpress/block-editor';
import { TextControl, PanelBody } from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import { select, dispatch, subscribe, withSelect } from '@wordpress/data';
import formatHash from '@offactory/format-hash'

const htmlToElem = ( html ) => RawHTML({ children: html });

import { iconCollapse } from '../../lib/icons.jsx'

import { name } from './block.json'

// each collapse element
registerBlockType( name, {
    icon: iconCollapse,

    parent: [ 'piwikpro/collapse-wrapper' ],

    attributes: {
        tab: {
            type: 'object',
            default: {
                content: '',
            }
        },
        anchor: {
            type: 'string',
            default: ''
        },
        auto: {
            type: 'boolean',
            default: true
        },
        index: {
            type: 'number'
        },
        collapseInitStatus: {
            type: 'string'
        },
        isStickyHeader: {
            type: 'boolean'
        },
    },
    
    edit(props) {
        const { attributes, setAttributes, clientId } = props
        const { tab, anchor, auto } = attributes

        if ( !anchor || anchor.length === 0 ) {
            setAttributes({
                auto: true,
                anchor: formatHash(
                    tab.content
                        .replace(/<\/?[^>]+(>|$)/g, '')
                        .replace(/(&nbsp;)|[-]/g, ' ')
                )
            })
        }

        return (
            <>
                <div { ...useBlockProps() }>
                    <div className="acv-collapse--navigation-wrapper">
                        <PanelBody>
                            <TextControl
                                label={ __( 'Collapse tab anchor ID' ) }
                                value={ anchor }
                                onChange={ anchor => setAttributes({
                                    auto: false,
                                    anchor: formatHash(
                                        anchor
                                            .replace(/<\/?[^>]+(>|$)/g, '')
                                            .replace(/(&nbsp;)|[-]/g, ' ')
                                    )
                                })}
                                placeholder={ 'set anchor here..' }
                            />
                        </PanelBody>

                        <div className={ `acv-collapse--navigation` }>
                            <RichText
                                tagName="p"
                                value={ tab.content }
                                onChange={ content => {
                                    if ( auto ) {
                                        setAttributes({
                                            tab: { content },
                                            anchor: formatHash( 
                                                content
                                                    .replace(/<\/?[^>]+(>|$)/g, '')
                                                    .replace(/(&nbsp;)|[-]/g, ' ')
                                            )
                                        })
                                    } else {
                                        setAttributes({ tab: { content } })
                                    }
                                }}
                                placeholder={ __( 'Collapse tab text...' ) }
                                formattingControls={ true }
                            />
                        </div>
                    </div>
                    <div className="acv-collapse--content">

                        {/* a bit of front construction to use same styles */}
                        <div className="acv-collapse acv-collapse__active">
                            <div className="acv-collapse-panel">
                                <div className="acv-collapse-panel-wrapper">
                                    <InnerBlocks
                                        renderAppender={ InnerBlocks.ButtonBlockAppender }
                                    />
                                </div>
                            </div>
                        </div>
                        
                    </div>
                </div>
            </>
        )
    },
    save({ attributes }) {
        const { tab, anchor, className, index, collapseInitStatus, isStickyHeader } = attributes

        const tabContent = tab.content
            .replace(/(&lt;)/g, '<')
            .replace(/(&gt;)/g, '>')

        return (
            <>
                <div id={ anchor } className={ `acv-collapse${ className ? ` ${className}` : '' }${ collapseInitStatus === 'acv-collapse--expand-all' || (collapseInitStatus === 'acv-collapse--expand-first' && index === 0) ? ' acv-collapse__active' : '' }` }>
                    <div className={ `acv-collapse-trigger${ isStickyHeader ? ' acv-element--sticky' : ''}` }>
                        { tab.content ? htmlToElem(`<p>${tabContent}</p>`) : '' }
                    </div>
                    <div className="acv-collapse-panel">
                        <div className="acv-collapse-panel-wrapper">
                            <InnerBlocks.Content />
                        </div>
                    </div>
                </div>
            </>
        )
    }
})