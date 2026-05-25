/**
 * Describe this function...
 * @param {IClientAPI} clientAPI
 */
export default function OrderTypeData(clientAPI) {
    let OrderTypeItems = [];
    OrderTypeItems.push(
        'ZM01 - OT Maintenance courante'
    );
    OrderTypeItems.push(
        'ZM03 - OT Maintenance préventive (préparé)'
    );
    OrderTypeItems.push(
        'ZM04 - OT Maintenance préventive (lancé)'
    );
    OrderTypeItems.push(
        'ZM08 - OT de fabrication articles techniques'
    );

    return OrderTypeItems;
}
