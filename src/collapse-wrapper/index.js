import { registerBlockType } from '@wordpress/blocks';
import { RawHTML, renderToString } from '@wordpress/element';
import { useBlockProps, InnerBlocks, PanelColorSettings, InspectorControls, RichText, getColorObjectByColorValue } from '@wordpress/block-editor';
import { PanelBody, RangeControl, RadioControl, CheckboxControl, __experimentalInputControl as InputControl } from '@wordpress/components';  
import { __ } from '@wordpress/i18n';
import { select, dispatch } from '@wordpress/data';

import classNames from 'classnames'


import { iconCollapseWrapper } from '../../lib/icons.jsx'

import './style.scss';
import './admin.scss';

import { name } from './block.json'

registerBlockType( name, {
	icon: iconCollapseWrapper,

    attributes: {
        collapseInitStatus: {
            type: 'string',
            default: 'acv-collapse--hide'
        },
        collapseType: {
            type: 'string',
            default: 'acv-collapse--classic'
        },
        isStickyHeader: {
            type: 'boolean',
            default: false
        },
        timeStamp: {
            type: 'number'
        },
    },

    edit(props) {
        const { attributes, setAttributes, clientId } = props
        const { collapseInitStatus, collapseType, isStickyHeader, className } = attributes
        const { getBlocksByClientId } = select('core/block-editor')
        const { updateBlockAttributes } = dispatch('core/block-editor')

        // update children attributes - collapseInitStatus
        const block = getBlocksByClientId(clientId)[0];
        if (block && block.innerBlocks) {
            block.innerBlocks
                .filter( block => block.name === 'piwikpro/collapse' )
                .map( ( child, index ) => updateBlockAttributes(child.clientId, { index, collapseInitStatus, isStickyHeader }))
        }


        let combinedClassName = classNames(
            'acv-collapse--wrapper',
            collapseType
        )

        if ( className ) combinedClassName = combinedClassName + ' ' + className

        return (
            <>
                <InspectorControls>
                    <PanelBody
                        title={ __(`Sticky header`) }
                        initialOpen={ true }
                    >
                        <CheckboxControl
                            label={ __(`Sticky header`) }
                            checked={ isStickyHeader }
                            onChange={ value => setAttributes({ isStickyHeader: value }) }
                        />
                    </PanelBody>
                    <PanelBody
                        title={ __(`Initial behaviour`) }
                        initialOpen={ true }
                    >
                        <RadioControl
                            // label={ __( 'Collapse initial status' ) }
                            selected={ collapseInitStatus }
                            options={[
                                { label: __('Initial hide all'), value: 'acv-collapse--hide' },
                                { label: __('Initial expand all'), value: 'acv-collapse--expand-all' },
                                { label: __('Initial expand first'), value: 'acv-collapse--expand-first' },
                            ]}
                            onChange={ value => setAttributes({ collapseInitStatus: value }) }
                        />
                    </PanelBody>
                    <PanelBody
                        title={ __(`Collapse Type`) }
                        initialOpen={ true }
                    >
                        <RadioControl
                            selected={ collapseType }
                            options={[
                                { label: __('Classic'), value: 'acv-collapse--classic' },
                                { label: __('Table'), value: 'acv-collapse--table' },
                            ]}
                            onChange={ value => setAttributes({ collapseType: value }) }
                        />
                    </PanelBody>
                </InspectorControls>

                <div { ...useBlockProps() }>
                    <div className={ combinedClassName }>
                        <InnerBlocks
                            renderAppender={ InnerBlocks.ButtonBlockAppender }
                            allowedBlocks={[
                                'piwikpro/collapse',
                                'piwikpro/collapse-actions'
                            ]}
                        />
                    </div>
                </div>
            </>
        )
    },
    save({ attributes }) {
        const { className, collapseType } = attributes

        let combinedClassName = classNames(
            'acv-collapse--wrapper',
            collapseType
        )
        if ( className ) combinedClassName = combinedClassName + ' ' + className

        return (
            <>
                <div className={ combinedClassName }>
                    <InnerBlocks.Content />
                </div>
            </>
        )
    }
})