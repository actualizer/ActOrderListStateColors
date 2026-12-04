import template from './act-order-list-state-colors-info.html.twig';
import './act-order-list-state-colors-info.scss';

const { Component } = Shopware;

const HOW_TO_ITEM_COUNT = 4;

Component.register('act-order-list-state-colors-info', {
    template,

    computed: {
        howToItems() {
            return Array.from(
                { length: HOW_TO_ITEM_COUNT },
                (_, index) =>
                    `act-order-list-state-colors.settings.info.howTo.item${index + 1}`
            );
        },
    },
});
