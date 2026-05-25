
export default async function SaisirPointMesure(context) {

  let pageProxy = context.getPageProxy();
  let actionBinding = pageProxy.getActionBinding();
  if (actionBinding) {
    if (actionBinding.type !== "mesure") {
      if (actionBinding.status !== "done") {
        context.getPageProxy().executeAction('/Athena_PM_Mobility/Actions/My_List_Tile/PointMesureNavigationMessage.action');
      } else {
        context.getPageProxy().executeAction('/Athena_PM_Mobility/Actions/My_List_Tile/PointMesureExecutionMessage.action');
      }
    } else {
      context.getPageProxy().executeAction('/Athena_PM_Mobility/Actions/My_List_Tile/navToReleveCreatePage.action');

    }
  }

}
