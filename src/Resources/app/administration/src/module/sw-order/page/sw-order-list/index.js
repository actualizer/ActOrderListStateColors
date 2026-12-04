import template from './sw-order-list.html.twig';
import './sw-order-list.scss';

Shopware.Component.override('sw-order-list', {
    template,

    methods: {
        actStateTintClass(stateMachine, technicalName) {
            if (!technicalName) {
                return null;
            }

            // Unknown states get the service's placeholder style, i.e. neutral.
            const variant =
                this.stateStyleDataProviderService.getStyle(
                    stateMachine,
                    technicalName
                )?.meteorVariant ?? 'neutral';

            return `act-order-list-state-colors--${variant}`;
        },
    },
});
