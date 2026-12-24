public with sharing class RentDueThisWeekController {
    @AuraEnabled(cacheable=true)
    public static List<Rent_Payment__c> getRentDueThisWeek() {
        return [
            SELECT Id, Name, Due_Date__c, Amount__c, Payment_Status__c
            FROM Rent_Payment__c
            WHERE Due_Date__c = NEXT_N_DAYS:7
            AND Payment_Status__c != 'Paid'
            ORDER BY Due_Date__c ASC
        ];
    }
}