/**
 * Describe this function...
 * @param {IClientAPI} clientAPI
 */
export default function PlannerGroupData(clientAPI) {
    let planGroupItems = [];
    planGroupItems.push(
        'M01 - AMPF Dev. Procédés'
    );
    planGroupItems.push(
        'M02 - AMPF Extraction'
    );
    planGroupItems.push(
        'M03 - AMPF Fermentation'
    );
    planGroupItems.push(
        'M04 - AMPF GPO1'
    );
    planGroupItems.push(
        'M05 - AMPF GPO3 GG-Ext.'
    );
    planGroupItems.push(
        'M06 - AMPF Hors chauffe'
    );
    planGroupItems.push(
        'M08 - AMPF Bio Purs/ Lab'
    );
    planGroupItems.push(
        'M09 - AMPF Structure CPV'
    );
    planGroupItems.push(
        'M11 - AMPF UCO / 14PG'
    );
    return planGroupItems;
}
