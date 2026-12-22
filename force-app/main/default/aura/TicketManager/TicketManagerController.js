({
    init : function(component, event, helper) {
        let aeroportoOrigem = 'ID';
        let aeroportoDestino = 'ID';
        let dataPartida = '2021-01-10';
        let dataRetorno = '2021-01-15';

        helper.loadVoos(component, aeroportoOrigem, aeroportoDestino, dataPartida, dataRetorno);
    },

    handlerEventClick : function(component, event, helper) {
        const idVooIda = event.getParam("IdVooIda");
        const idVooVolta = event.getParam("IdVooVolta");

        window.console.log(idVooIda, idVooVolta);
    },

    afterScriptsLoaded : function(component, event, helper) {
        window.console.log('Script carregado com sucesso.');
    }
})
