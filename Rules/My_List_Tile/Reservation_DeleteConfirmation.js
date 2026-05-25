/**
 * Describe this function...
 * @param {IClientAPI} clientAPI
 */
export default function Reservation_DeleteConfirmation(context) {
    return context.executeAction('/Athena_PM_Mobility/Actions/My_List_Tile/DeleteConfirmation.action').then((result) => {
    /*    if (result.data) {
            return context.executeAction('/DemoSampleApp/Actions/Customers_DeleteEntity.action').then(
                (success) => Promise.resolve(success),
                (failure) => Promise.reject('Delete entity failed ' + failure));
        } else {
            return Promise.reject('User Deferred');
        }*/
    });
}
