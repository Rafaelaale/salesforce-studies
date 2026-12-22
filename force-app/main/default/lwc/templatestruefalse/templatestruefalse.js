import { LightningElement } from 'lwc';

export default class Templatestruefalse extends LightningElement {

    connectedCallback() {
        this.data = [
            { name: 'Fernando Sousa' },
            { name: 'Lucas Guibell' },
            { name: 'Arthur Assis' }
        ];
    }
}