/**
 * Describe this function...
 * @param {IClientAPI} clientAPI
 */
export default function OverflowButtonsData(clientAPI) {
    var odata = [
        {
            "_Name": "ObjectCard0OverflowButtons0",
            "Image": "/Athena_PM_Mobility/Rules/My_List_Tile/statusDonecheck.js",
            "Style": "Normal",
            "Title": "$(L,'Done')",
            "Visible": true
        },
        {
            "_Name": "ObjectCard0OverflowButtons1",
            "Image": "/Athena_PM_Mobility/Rules/My_List_Tile/statusPartlyDonecheck.js",
            "Style": "Normal",
            "Title": "$(L,'Partly_done')",
            "Visible": true
        },
        {
            "_Name": "ObjectCard0OverflowButtons2",
            "Image": "/Athena_PM_Mobility/Rules/My_List_Tile/statusNotDonecheck.js",
            "Style": "Normal",
            "Title": "$(L,'Not_Done')",
            "Visible": true
        }
   ];
    return odata;

}
