import { Connectivity } from '@nativescript/core';

export default async function OperationSelectionVerifyConn(context) {
    let page = context.object

    // Get the current connection type
    let type = Connectivity.getConnectionType();
    if (type == 0){
        context.executeAction('/Athena_PM_Mobility/Actions/OperationSelectionVerifyConn.action');
    }else{
        context.executeAction('/Athena_PM_Mobility/Actions/navToFiltersPage.action');
    }
}
