public class ClassDebug {
    public Account acc;

    public void showAcc(){
        List<Account> accList = [SELECT Id, Name, (SELECT Id, Name FROM Contacts) FROM Account];
        this.acc = accList[0];

        System.debug(acc);
    }
}