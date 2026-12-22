({
    loadVoos : function(component, aeroportoOrigem, aeroportoDestino, dataPartida, dataRetorno) {
        let action = component.get('c.getVoos');

        action.setParam('aeroportoOrigem', aeroportoOrigem);
        action.setParam('aeroportoDestino', aeroportoDestino);
        action.setParam('dataPartida', dataPartida);
        action.setParam('dataRetorno', dataRetorno);

        action.setCallback(this, function(result) {
            let state = result.getState();

            if (state === 'SUCCESS') {
                let modo24h = component.get('v.modo24h');

                let data = result.getReturnValue();
                if (modo24h) {
                    for (let i = 0; i < data.length; i++) {
                        data[i].vooIda.Hora_de_Chegada__c = window.Formatter.format(data[i].vooIda.Hora_de_Chegada__c, false);
                        data[i].vooIda.Hora_de_Partida__c = window.Formatter.format(data[i].vooIda.Hora_de_Partida__c, false);

                        data[i].vooVolta.Hora_de_Chegada__c = window.Formatter.format(data[i].vooVolta.Hora_de_Chegada__c, false);
                        data[i].vooVolta.Hora_de_Partida__c = window.Formatter.format(data[i].vooVolta.Hora_de_Partida__c, false);
                    }
                }

                component.set('v.hasResult', data && data.length);
                component.set('v.voos', data);

                if (!data || !data.length) {
                    let toastEvent = $A.get('e.force:showToast');
                    toastEvent.setParams({
                        "title": "Ops!",
                        "message": "Nenhum voo encontrado para os parãmetros informados.",
                        "type": "warning"
                    });
                    toastEvent.fire();
                }
            } else if (state === 'ERROR') {
                window.console.error(result.getError());

                let toastEvent = $A.get('e.force:showToast');
                toastEvent.setParams({
                    "title": "Ops!",
                    "message": "Ocorreu um erro ao processar sua solicitação.",
                    "type": "error"
                });
                toastEvent.fire();
            }
        });

        $A.enqueueAction(action);
    },

    createTicket : function(component, accountId, vooIdaId, vooVoltaId) {
        let action = component.get('c.createTicket');

        action.setParam('accountId', accountId);
        action.setParam('vooIdaId', vooIdaId);
        action.setParam('vooVoltaId', vooVoltaId);

        action.setCallback(this, function(result) {
            let state = result.getState();

            if (state === 'SUCCESS') {
                window.console.log(result.getReturnValue());

                let toastEvent = $A.get('e.force:showToast');
                toastEvent.setParams({
                    "title": "Sucesso!",
                    "message": "Ticket reservado com sucesso!",
                    "type": "success"
                });
                toastEvent.fire();
            } else if (state === 'ERROR') {
                window.console.error(result.getError());

                let toastEvent = $A.get('e.force:showToast');
                toastEvent.setParams({
                    "title": "Ops!",
                    "message": "Ocorreu um erro ao processar sua solicitação.",
                    "type": "error"
                });
                toastEvent.fire();
            }
        });

        $A.enqueueAction(action);
    },

    getToday : function() {
        //2021-01-15
        const today = new Date();
        return today.getFullYear() + '-' + ((today.getMonth() + 1) > 10 ? (today.getMonth() + 1) : '0' + (today.getMonth() + 1)) + '-' + (today.getDate() > 10 ? today.getDate() : '0' + today.getDate());
    }
})