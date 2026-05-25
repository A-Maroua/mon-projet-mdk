import { Connectivity } from '@nativescript/core'


export default async function ConnectivityStatus(context) {
    let page = context.object

    // Get the current connection type
    let type = Connectivity.getConnectionType();
    switch (type) {
        case 2:
          //  alert('Mobile connection');
            return "icon_conn";
        case 0:
         //   alert("no conn");
            context.executeAction('/Athena_PM_Mobility/Actions/Conn_Off_Message.action');
            return "icon_no_conn";
        case 1:
        //    alert("WiFi connection");
            return "icon_conn";
        case 3:
           // alert('Mobile connection');
            return "icon_conn";
        default:
            break
    }

    // Starts monitoring the network for changes
    Connectivity.startMonitoring(newConnectionType => {
        switch (newConnectionType) {
            case 0:
               // alert('Connection type changed to none.')
                context.executeAction('/Athena_PM_Mobility/Actions/Conn_Off_Message.action');
                return "icon_no_conn";
            case 2:
               // alert('Connection type changed to mobile.')
                context.executeAction('/Athena_PM_Mobility/Actions/Conn_On_Message.action');
                return "icon_conn";
            case 3:
             //   alert('Connection type changed to mobile.')
                context.executeAction('/Athena_PM_Mobility/Actions/Conn_On_Message.action');
                return "icon_conn";
            case 1:
            //   alert('Connection type changed to WIFI.')
                context.executeAction('/Athena_PM_Mobility/Actions/Conn_On_Message.action');
                return "icon_conn";
            default:
                break
        }
    })
    // Stops monitoring the connection
    Connectivity.stopMonitoring()
    page.bindingContext = { connectionType: newConnectionType };
}
