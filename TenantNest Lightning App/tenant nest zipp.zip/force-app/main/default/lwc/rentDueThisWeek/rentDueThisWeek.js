import { LightningElement, wire } from 'lwc';
import getRentDueThisWeek from '@salesforce/apex/RentDueThisWeekController.getRentDueThisWeek';

const COLUMNS = [
    { label: 'Payment Number', fieldName: 'Name' },
    { label: 'Due Date', fieldName: 'Due_Date__c', type: 'date' },
    { label: 'Amount', fieldName: 'Amount__c', type: 'currency' },
    { label: 'Status', fieldName: 'Payment_Status__c' }
];

export default class RentDueThisWeek extends LightningElement {
    columns = COLUMNS;

    @wire(getRentDueThisWeek)
    payments;

    get error() {
        return this.payments?.error;
    }
}