/**
 * Describe this function...
 * @param {IClientAPI} clientAPI
 */
export default function FunLocationData(clientAPI) {
    let FunLocItems = [];
    FunLocItems.push(
        'L1 - Site Le Trait'
    );
    FunLocItems.push(
        'L1000B - BATB'
    );
    FunLocItems.push(
        'L1000B-L741 - CONDITIONNEMENT LOMUSOL JAPON L741'
    );
    FunLocItems.push(
        'L1000B-L741-CHAIMTR - test'
    );
    FunLocItems.push(
        'L1000B-L741-CHAIMTR - CHAINES DE MESURE NON SUIVIES'
    );
    FunLocItems.push({
        item: 'L1000B-L741-CHAIMTR-METROLO - Instruments de mesure'
    });
    FunLocItems.push(
        'L1000B-L741-CTRLTEC - CONTROLES TECHNIQUES'
    );
    FunLocItems.push(
        'L1000B-L741-CVBLOC1 - CONVOYEUR BLOC'
    );
    FunLocItems.push(
        'L1000B-L741-CVBLOC1-AEAUDPN - Armoire Elec/Autom/Dist Pneumatique'
    );

    return FunLocItems;
}
