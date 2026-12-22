@IsTest
public class HelloWorldCITest {

    @IsTest
    static void sayHelloTest(){
        System.assertEquals('Hello Rafael', HelloWorldCI.sayHello('Rafael'));
    }

}