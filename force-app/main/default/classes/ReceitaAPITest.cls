@IsTest
public class ReceitaAPITest {

    @IsTest
    static void testCallApi200Response(){
        Test.startTest();
            String cnpj = '12345679822';
            Test.setMock(HttpCalloutMock.class, new ReceitaAPIMock(200,'OK'));
            TOReceitaAPI responseTO = ReceitaAPI.callReceitaAPI(cnpj);
            System.assert(responseTO.status != 'ERROR');
        Test.stopTest();
    }

    @IsTest
    static void testCallApi429Response(){
        Test.startTest();
            String cnpj = '12345679822';
            Test.setMock(HttpCalloutMock.class, new ReceitaAPIMock(429,'Too Many Request'));
            TOReceitaAPI responseTO = ReceitaAPI.callReceitaAPI(cnpj);
            System.assert(responseTO.status == 'ERROR');
        Test.stopTest();
    }
}