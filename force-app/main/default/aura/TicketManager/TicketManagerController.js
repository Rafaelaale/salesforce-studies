<aura:component implements="flexipage:availableForAllPageTypes,force:hasRecordId" access="global" controller="TicketsController">
    <aura:attribute name="voos" type="Object" default="[]"/>
    <aura:handler name="init" value="this" action="{!c.init}"/>
    <aura:attribute name="moeda" type="String" default="BRL"/>
    <aura:attribute name="modo24h" type="Boolean" default="false" />
    <aura:attribute name="aeroportoOrigem" type="String"/>
    <aura:attribute name="aeroportoDestino" type="String"/>

    <aura:handler name="ticketEventClick" event="c:ticketEventClick" action="{!c.handlerEventClick}"/>

    <ltng:require scripts="{!$Resource.formatter}" afterScriptsLoaded="{!c.afterScriptsLoaded}" />
    <div class="slds-grid slds-gutters">
        <div class="slds-col">
            <c:lookupField objectAPIName="Aeroporto__c"
                           label="Aeroporto de Origem"
                           returnFields="['Name', 'Sigla__c', 'Estado__r.Name']"
                           queryFields="['Name', 'Sigla__c', 'Estado__r.Name']"
                           selectedId="{!v.aeroportoOrigem}"
                           showAddNew="false" />
        </div>
        <div class="slds-col">
            <c:lookupField objectAPIName="Aeroporto__c"
                           label="Aeroporto de Destino"
                           returnFields="['Name', 'Sigla__c', 'Estado__r.Name']"
                           queryFields="['Name', 'Sigla__c', 'Estado__r.Name']"
                           selectedId="{!v.aeroportoDestino}"
                           showAddNew="false" />
        </div>
    </div>
    <aura:iteration items="{!v.voos}" var="voo">
        <c:cardTicket vooIda="{!voo.vooIda}"
                      vooVolta="{!voo.vooVolta}"
                      moeda="{!v.moeda}">
        </c:cardTicket>
    </aura:iteration>
</aura:component>