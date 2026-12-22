@IsTest
public class ReceitaAPIMock implements HttpCalloutMock {

    private Integer statusCode;
    private String status;

    public ReceitaAPIMock(Integer statusCode, String status) {
        this.statusCode = statusCode;
        this.status = status;
    }

    public HttpResponse respond(HttpRequest request){
        HttpResponse response = new HttpResponse();
        response.setStatusCode(this.statusCode);
        response.setStatus(this.status);
        response.setBody('{"atividade_principal":[{"text":"Atividades de televisão aberta","code":"60.21-7-00"}],"data_situacao":"03/11/2005","nome":"GLOBO COMUNICACAO E PARTICIPACOES S/A","cnpj":"27.865.757/0001-02","ultima_atualizacao":"2020-07-17T19:15:35.977Z","status":"OK"}');
        return response;
    }
}