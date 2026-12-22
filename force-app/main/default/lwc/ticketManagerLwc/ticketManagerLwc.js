import { LightningElement } from 'lwc';

export default class TicketManagerLwc extends LightningElement {

    handlerClick(event) {
        const e = new CustomEvent('buttonclick', {
            detail: { value: 1, data: 2 }
        });

        this.dispatchEvent(e);
    }
}