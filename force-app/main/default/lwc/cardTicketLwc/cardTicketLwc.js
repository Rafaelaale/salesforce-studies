import { LightningElement, api } from 'lwc';

export default class CardTicketLwc extends LightningElement {
    @api recordId;

    connectedCallback() {
        const ola = 'Olá mundo!';
        window.console.log(ola);
    }
}
