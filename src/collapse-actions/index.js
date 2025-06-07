import { registerBlockType } from '@wordpress/blocks';
import { useBlockProps, InnerBlocks } from '@wordpress/block-editor';
import { __ } from '@wordpress/i18n';

// import { iconCollapseActions } from '../../lib/icons.jsx'

import { name } from './block.json'

registerBlockType( name, {
    // icon: iconCollapseActions,
    // parent: [ 'piwikpro/collapse-wrapper' ],
    
    edit() {
        return (
            <>
                <div { ...useBlockProps() }>
                    <div className="acv-collapse-actions">
                        <InnerBlocks
                            renderAppender={ InnerBlocks.ButtonBlockAppender }
                        />
                    </div>
                </div>
            </>
        )
    },
    save() {
        return (
            <>
                <div className="acv-collapse-actions">
                    <InnerBlocks.Content />
                </div>
            </>
        )
    }
})