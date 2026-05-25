(function webpackUniversalModuleDefinition(root, factory) {
	if(typeof exports === 'object' && typeof module === 'object')
		module.exports = factory(require("@nativescript/core"));
	else if(typeof define === 'function' && define.amd)
		define(["@nativescript/core"], factory);
	else {
		var a = typeof exports === 'object' ? factory(require("@nativescript/core")) : factory(root["@nativescript/core"]);
		for(var i in a) (typeof exports === 'object' ? exports : root)[i] = a[i];
	}
})(this, function(__WEBPACK_EXTERNAL_MODULE__nativescript_core__) {
return /******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./build.definitions/Athena_PM_Mobility/i18n/i18n.properties":
/*!*******************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/i18n/i18n.properties ***!
  \*******************************************************************/
/***/ ((module) => {

module.exports = "# Main Page\nMain_title= Athena PM Mobility\nOperation_Selection_Tile= Sélection des opérations\nMy_List_Tile= Ma liste\nFilter_page=Filtres\nOrderType=Type d'Ordre\nOrderNum=Numéro d'Ordre\nPlannerGroup=Groupe gestionnaire\nFunLoc=Poste Technique\nStartDate=Date de début\nPostResponsable=Poste Responsable\nFilterButton=Filtrer\nSearchHolder=Rechercher\nLoadingIndicator=Chargement...\nPickerPrompt=Veuillez sélectionner un ou plusieurs éléments\nOperationButton=Télécharger Opération\nWorkOrderButton=Télécharger Ordre de Travail\nMy_List=Ma Liste\nUnlock_Op=Déverrouiller Opérations\nUnlock_WO=Déverrouiller Ordres\nOperation_list=Liste des Opérations\nDetail_tile=Details Opération\nDone=Fait\nPreventive_Actions_Tile=Actions Préventives\nReport_Tile=Compte Rendu\nTime_tile=Temps Passé\nOpening_tile=Ouverture\nConclusion_tile=Conclusion\nPartly_done=Partiellement Fait\nNot_Done=Pas Fait\nReport_Note=Entrer Text ici...\nDefinitivement=Définitivement Terminée\nTemporairement=Temporairement Terminée\nintervenant=Société/Intervenants\nDate_debut=Date de début\nHeure_debut=Heure de début\nNone=Aucun\nNon_declared=Non déclaré\nsum_time=Somme du temps passé\nPointage=Pointage\nInsert_row=Insérer une ligne\nDelete_row=Supprimer une ligne\nmaterial_table_title=Réservations non sorties à justifier\ndoc_title=Sous Opérations\nNo_Op_Data=Aucune opération trouvée\nNo_data_found=Aucune donnée trouvée\nWorkTime=Temps de Travail\nAjout_res=Ajouter Réservation\nSupp_Res=Supprimer Réservation\nAjout_releve=Ajouter Relevé\nSupprimer_releve=Supprimer Relevé\nComment_Note=Commentaire et Plan d'Action\nImpact_Quality=Impact Qualité\nSupport=Support\nAvis=Avis/OT\nchange_control=Change Control\nAnomalie=Anomalie\nN=N°. Notification\nAjout_pointage=Ajouter Pointage\nSupp_Pointage=Supprimer Pointage\nCorrectiveActions=Actions Correctives\nList_plan=Liste et Plan d'Action\nlist=Liste\nAjouter_Reservation=Ajouter Réservation\nArticle=Article\nDesignation=Désignation\nresa=Résa\nConsomation=Consomation\nunite=Unité\nSupprime_Reservation=Supprimer Réservation\nPoste_technique=Poste technique\nDesignation_releve=Désignation relevé\nRepere=Repère\nValeur=Valeur\nMesure=Mesure\nLibelle=Libellé\nAjouter_Releve=Ajouter Relevé\nSupprimer_Releve=Supprimer Relevé\nMatricule=Matricule\nNom=Nom du salarié\ntravail_realise=Travail réalisé\nunit=Unité\nDate=Date\nSaisir_mesure=Saisir Mesure\ndate_fin=Date fin\nHeure=Heure\nApartir=A partir de\njusqua=Jusqu'à\noui=Oui\nnon=Non\ncancel=Annuler\nsave=Sauvegarder\n\n"

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Rules/AppUpdateFailure.js":
/*!************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Rules/AppUpdateFailure.js ***!
  \************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AppUpdateFailure)
/* harmony export */ });
/**
 * Describe this function...
 * @param {IClientAPI} clientAPI
 */
function AppUpdateFailure(clientAPI) {
  let result = clientAPI.actionResults.AppUpdate.error.toString();
  var message;
  console.log(result);
  if (result.startsWith('Error: Uncaught app extraction failure:')) {
    result = 'Error: Uncaught app extraction failure:';
  }
  if (result.startsWith('Error: LCMS GET Version Response Error Response Status: 404 | Body: 404 Not Found: Requested route')) {
    result = 'Application instance is not up or running';
  }
  if (result.startsWith('Error: LCMS GET Version Response Error Response Status: 404 | Body')) {
    result = 'Service instance not found.';
  }
  switch (result) {
    case 'Service instance not found.':
      message = 'Mobile App Update feature is not assigned or not running for your application. Please add the Mobile App Update feature, deploy your application, and try again.';
      break;
    case 'Error: LCMS GET Version Response Error Response Status: 404 | Body: Failed to find a matched endpoint':
      message = 'Mobile App Update feature is not assigned to your application. Please add the Mobile App Update feature, deploy your application, and try again.';
      break;
    case 'Error: LCMS GET Version Response failed: Error: Optional(OAuth2Error.tokenRejected: The newly acquired or refreshed token got rejected.)':
      message = 'The Mobile App Update feature is not assigned to your application or there is no Application metadata deployed. Please check your application in Mobile Services and try again.';
      break;
    case 'Error: Uncaught app extraction failure:':
      message = 'Error extracting metadata. Please redeploy and try again.';
      break;
    case 'Application instance is not up or running':
      message = 'Communication failure. Verify that the BindMobileApplicationRoutesToME Application route is running in your BTP space cockpit.';
      break;
    default:
      message = result;
      break;
  }
  return clientAPI.getPageProxy().executeAction({
    "Name": "/Athena_PM_Mobility/Actions/AppUpdateFailureMessage.action",
    "Properties": {
      "Duration": 0,
      "Message": message
    }
  });
}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Rules/AppUpdateSuccess.js":
/*!************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Rules/AppUpdateSuccess.js ***!
  \************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AppUpdateSuccess)
/* harmony export */ });
/**
 * Describe this function...
 * @param {IClientAPI} clientAPI
 */
function sleep(ms) {
  return new Promise(function (resolve, reject) {
    setTimeout(function () {
      resolve();
    }, ms);
  });
}
function AppUpdateSuccess(clientAPI) {
  var message;
  // Force a small pause to let the progress banner show in case there is no new version available
  return sleep(500).then(function () {
    let result = clientAPI.actionResults.AppUpdate.data;
    console.log(result);
    let versionNum = result.split(': ')[1];
    if (result.startsWith('Current version is already up to date')) {
      return clientAPI.getPageProxy().executeAction({
        "Name": "/Athena_PM_Mobility/Actions/AppUpdateSuccessMessage.action",
        "Properties": {
          "Message": `You are already using the latest version: ${versionNum}`,
          "NumberOfLines": 2
        }
      });
    } else if (result === 'AppUpdate feature is not enabled or no new revision found.') {
      message = 'No Application metadata found. Please deploy your application and try again.';
      return clientAPI.getPageProxy().executeAction({
        "Name": "/Athena_PM_Mobility/Actions/AppUpdateSuccessMessage.action",
        "Properties": {
          "Duration": 5,
          "Message": message,
          "NumberOfLines": 2
        }
      });
    }
  });
}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Rules/ConnectivityStatus.js":
/*!**************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Rules/ConnectivityStatus.js ***!
  \**************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ ConnectivityStatus)
/* harmony export */ });
/* harmony import */ var _nativescript_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @nativescript/core */ "@nativescript/core");
/* harmony import */ var _nativescript_core__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_nativescript_core__WEBPACK_IMPORTED_MODULE_0__);

async function ConnectivityStatus(context) {
  let page = context.object;

  // Get the current connection type
  let type = _nativescript_core__WEBPACK_IMPORTED_MODULE_0__.Connectivity.getConnectionType();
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
      break;
  }

  // Starts monitoring the network for changes
  _nativescript_core__WEBPACK_IMPORTED_MODULE_0__.Connectivity.startMonitoring(newConnectionType => {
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
        break;
    }
  });
  // Stops monitoring the connection
  _nativescript_core__WEBPACK_IMPORTED_MODULE_0__.Connectivity.stopMonitoring();
  page.bindingContext = {
    connectionType: newConnectionType
  };
}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Rules/ErrorArchive/ErrorArchive_CheckForSyncError.js":
/*!***************************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Rules/ErrorArchive/ErrorArchive_CheckForSyncError.js ***!
  \***************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ CheckForSyncError)
/* harmony export */ });
/**
 * Describe this function...
 * @param {IClientAPI} context
 */
function CheckForSyncError(context) {
  context.count('/Athena_PM_Mobility/Services/PM_Mobility_Athena.service', 'ErrorArchive', '').then(errorCount => {
    if (errorCount > 0) {
      return context.getPageProxy().executeAction('/Athena_PM_Mobility/Actions/ErrorArchive/ErrorArchive_SyncFailure.action').then(function () {
        return Promise.reject(false);
      });
    }
  });
}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/AlertIcon.js":
/*!******************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/AlertIcon.js ***!
  \******************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AlertIcon)
/* harmony export */ });
async function AlertIcon(context) {
  let binding = context.binding;
  if (binding) {
    let sStatus = binding.PStatus;
    if (sStatus == "Fait") {
      return "";
    } else {
      return "sap-icon://alert";
    }
  }
}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/ConclusionEDate.js":
/*!************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/ConclusionEDate.js ***!
  \************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ ConclusionEDate)
/* harmony export */ });
/**
 * Describe this function...
 * @param {IClientAPI} clientAPI
 */
function ConclusionEDate(clientAPI) {
  let oSDate = new Date("9999-01-01");
  return oSDate.toISOString();
}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/CorrectiveSwitchAction.js":
/*!*******************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/CorrectiveSwitchAction.js ***!
  \*******************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ CorrectiveSwitchAction)
/* harmony export */ });
async function CorrectiveSwitchAction(context) {
  let oSegControl = context.evaluateTargetPath('#Page:CorrectiveActionsTile/#Control:FormCellSwitch0/#Value');
  let note = context.evaluateTargetPath('#Page:CorrectiveActionsTile/#Control:FormCellNote');
  if (oSegControl === false) {
    note.setEditable(false);
  } else if (oSegControl === true) {
    note.setEditable(true);
  }
}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/CreatePointage.js":
/*!***********************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/CreatePointage.js ***!
  \***********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ CreatePointage)
/* harmony export */ });
function CreatePointage(context) {
  let oControl = context.evaluateTargetPath('#Page:Pointage_create/#Control:FormCellSimpleProperty4');
  let oControlValue = oControl.getValue();
  if (oControlValue > 24) {
    oControl.setValidationProperty('ValidationMessage', "Il faut saisir une valeur inférieur à 24 h");
    //  oControl.setValue(24);  
    oControl.redraw();
  } else {
    oControl.setValidationProperty('ValidationMessage', "");
    oControl.redraw();
    context.executeAction("/Athena_PM_Mobility/Actions/My_List_Tile/CreatePointage.action");
  }
}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/CreateReservation.js":
/*!**************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/CreateReservation.js ***!
  \**************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ CreateReservation)
/* harmony export */ });
function CreateReservation(context) {
  return context.executeAction("/Athena_PM_Mobility/Actions/My_List_Tile/CreateReservation.action");
}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/Create_releve.js":
/*!**********************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/Create_releve.js ***!
  \**********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Create_releve)
/* harmony export */ });
/**
 * Describe this function...
 * @param {IClientAPI} clientAPI
 */
function Create_releve(context) {
  return context.executeAction("/Athena_PM_Mobility/Actions/My_List_Tile/CreateReleve.action");
}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/Doc_mesure_Data.js":
/*!************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/Doc_mesure_Data.js ***!
  \************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Doc_mesure_Data)
/* harmony export */ });
/**
 * Describe this function...
 * @param {IClientAPI} clientAPI
 */
function Doc_mesure_Data(clientAPI) {
  var odata = [{
    "FL": "L1000B-L741-CVBLOC1-AEAUDPN",
    "designation": "temperature FL",
    "repere": "",
    "valeur": "",
    "libelle": "",
    "Mesure": "50,00",
    "Unit": "C°"
  }, {
    "FL": "L1000B-L741-CVBLOC1-AEAUDPN",
    "designation": "Pressure",
    "repere": "",
    "valeur": "",
    "libelle": "",
    "Mesure": "2472",
    "Unit": "bar"
  }];
  return odata;
}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/EditMultiSelectMode.js":
/*!****************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/EditMultiSelectMode.js ***!
  \****************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ EditMultiSelectMode)
/* harmony export */ });
async function EditMultiSelectMode(context) {
  let OperationSection = context.getPageProxy().getControl('SectionedTable0').getSection('SectionObjectTable0');
  let oOperationMode = OperationSection.getSelectionMode();
  // alert(oOperationMode);
  if (oOperationMode == "None") {
    OperationSection.setSelectionMode("Multiple");
  } else {
    OperationSection.setSelectionMode("None");
  }
  //  OperationSection.setSelectionMode("Multiple");
}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/MaterialData.js":
/*!*********************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/MaterialData.js ***!
  \*********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ MaterialData)
/* harmony export */ });
/**
 * Describe this function...
 * @param {IClientAPI} clientAPI
 */
function MaterialData(clientAPI) {
  var odata = [{
    "Article": "TLT-6800003402",
    "designation": "Guide de sortie convoyeur Atim 216510",
    "res": "1",
    "cons": "0",
    "Unit": "UNT"
  }];
  return odata;
}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/OnPressStatusIcon.js":
/*!**************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/OnPressStatusIcon.js ***!
  \**************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ OnPressStatusIcon)
/* harmony export */ });
async function OnPressStatusIcon(context) {
  /* alert(false);
   let control = context.getControl();
   alert(false);
   control.setStyle('icon-not-done');
   alert(true);*/

  /*  let binding = context.binding;
    if (binding) {
      let sStatus = binding.status;
      if (sStatus == "done") {
        sStatus =  "not done";
        alert(sStatus);
      }else {
        sStatus =  "done";
        alert(sStatus);
        
      }
     }
    return sStatus;*/
}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/OuvertureETime.js":
/*!***********************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/OuvertureETime.js ***!
  \***********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ OuvertureETime)
/* harmony export */ });
/**
 * Describe this function...
 * @param {IClientAPI} clientAPI
 */
function OuvertureETime(clientAPI) {
  let oSDate = new Date("9999-01-01");
  return oSDate.toISOString();
}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/OuvertureSDate.js":
/*!***********************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/OuvertureSDate.js ***!
  \***********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ OuvertureSDate)
/* harmony export */ });
function OuvertureSDate(clientAPI) {
  let oSDate = new Date("9999-01-01");
  return oSDate.toISOString();
}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/OuvertureSTime.js":
/*!***********************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/OuvertureSTime.js ***!
  \***********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ OuvertureSTime)
/* harmony export */ });
/**
 * Describe this function...
 * @param {IClientAPI} clientAPI
 */
function OuvertureSTime(clientAPI) {
  let oSDate = new Date("9999-01-01");
  return oSDate.toISOString();
}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/OverflowButtonsData.js":
/*!****************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/OverflowButtonsData.js ***!
  \****************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ OverflowButtonsData)
/* harmony export */ });
/**
 * Describe this function...
 * @param {IClientAPI} clientAPI
 */
function OverflowButtonsData(clientAPI) {
  var odata = [{
    "_Name": "ObjectCard0OverflowButtons0",
    "Image": "/Athena_PM_Mobility/Rules/My_List_Tile/statusDonecheck.js",
    "Style": "Normal",
    "Title": "$(L,'Done')",
    "Visible": true
  }, {
    "_Name": "ObjectCard0OverflowButtons1",
    "Image": "/Athena_PM_Mobility/Rules/My_List_Tile/statusPartlyDonecheck.js",
    "Style": "Normal",
    "Title": "$(L,'Partly_done')",
    "Visible": true
  }, {
    "_Name": "ObjectCard0OverflowButtons2",
    "Image": "/Athena_PM_Mobility/Rules/My_List_Tile/statusNotDonecheck.js",
    "Style": "Normal",
    "Title": "$(L,'Not_Done')",
    "Visible": true
  }];
  return odata;
}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/PointMesureList.js":
/*!************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/PointMesureList.js ***!
  \************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ PointMesureList)
/* harmony export */ });
/**
 * Describe this function...
 * @param {IClientAPI} clientAPI
 */

function PointMesureList(clientAPI) {

  /*   var myControl = myFragment.byId('FormCellSimpleProperty2');
  var myControlValue = myControl.getValue();
  alert(myControlValue);*/
}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/Pre_Actions_Save.js":
/*!*************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/Pre_Actions_Save.js ***!
  \*************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Pre_Actions_Save)
/* harmony export */ });
async function Pre_Actions_Save(context) {
  let oSegControl = context.evaluateTargetPath('#Page:PreventiveActionsTile/#Control:FormCellSegmentedControl1/#SelectedValue');
  let notif = context.evaluateTargetPath('#Page:PreventiveActionsTile/#Control:FormCellSimpleProperty0');
  if (oSegControl == "Avis/OT") {
    let notif_value = notif.getValue();
    let notif_len = notif_value.length;
    if (notif_value == null || notif_value == "" || notif_value == undefined || notif_len == 0) {
      context.getPageProxy().executeAction('/Athena_PM_Mobility/Actions/My_List_Tile/undefinedvalidationMessage.action');
    } else if (notif_len < 10) {
      context.getPageProxy().executeAction('/Athena_PM_Mobility/Actions/My_List_Tile/lenvalidationMessage.action');
      notif.redraw();
    } else if (notif_len > 12) {
      context.getPageProxy().executeAction('/Athena_PM_Mobility/Actions/My_List_Tile/validationMessage.action');
    }
  }

  //context.getPageProxy().executeAction('/Athena_PM_Mobility/Actions/My_List_Tile/Prev_ActionsSaveSuccessMessage.action');
}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/PreventiveSwitchAction.js":
/*!*******************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/PreventiveSwitchAction.js ***!
  \*******************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ PreventiveSwitchAction)
/* harmony export */ });
async function PreventiveSwitchAction(context) {
  let oSegControl = context.evaluateTargetPath('#Page:PreventiveActionsTile/#Control:FormCellSwitch0/#Value');
  let note = context.evaluateTargetPath('#Page:PreventiveActionsTile/#Control:FormCellNote0');
  if (oSegControl === true) {
    note.setEditable(true);
  } else if (oSegControl === false) {
    note.setEditable(false);
  }
}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/RefreshList.js":
/*!********************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/RefreshList.js ***!
  \********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ RefreshList)
/* harmony export */ });
function RefreshList(context) {
  /* let SectionTable = context.evaluateTargetPath('#Page:PreventiveActionsTile/#Control:SectionObjectTable1');
   SectionTable.redraw();*/
  /*    let OperationSection = context.getPageProxy().getControl('SectionedTable0').getSection('SectionObjectTable1');
      OperationSection.redraw();*/

  let container = context.getPageProxy().getControl('SectionedTable0');
  container.redraw();
}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/Reservation_DeleteConfirmation.js":
/*!***************************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/Reservation_DeleteConfirmation.js ***!
  \***************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Reservation_DeleteConfirmation)
/* harmony export */ });
/**
 * Describe this function...
 * @param {IClientAPI} clientAPI
 */
function Reservation_DeleteConfirmation(context) {
  return context.executeAction('/Athena_PM_Mobility/Actions/My_List_Tile/DeleteConfirmation.action').then(result => {
    /*    if (result.data) {
            return context.executeAction('/DemoSampleApp/Actions/Customers_DeleteEntity.action').then(
                (success) => Promise.resolve(success),
                (failure) => Promise.reject('Delete entity failed ' + failure));
        } else {
            return Promise.reject('User Deferred');
        }*/
  });
}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/SaisirPointMesure.js":
/*!**************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/SaisirPointMesure.js ***!
  \**************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ SaisirPointMesure)
/* harmony export */ });
async function SaisirPointMesure(context) {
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

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/SaveDetails.js":
/*!********************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/SaveDetails.js ***!
  \********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ SaveDetails)
/* harmony export */ });
function SaveDetails(context) {
  let oControlSDate = context.evaluateTargetPath('#Page:Detail/#Control:FormCellDatePicker2');
  let oControlEDate = context.evaluateTargetPath('#Page:Detail/#Control:FormCellDatePicker1');
  if (oControlSDate.getValue().toISOString() == "9999-01-01T00:00:00.000Z" || oControlEDate.getValue().toISOString() == "9999-01-01T00:00:00.000Z") {
    context.getPageProxy().executeAction('/Athena_PM_Mobility/Actions/My_List_Tile/DetailDatesValidation.action');
  } else {}
}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/Save_Report.js":
/*!********************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/Save_Report.js ***!
  \********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Save_Report)
/* harmony export */ });
async function Save_Report(context) {
  let oSwitchControlValue = context.evaluateTargetPath('#Page:Report_Tile/#Control:FormCellSwitch0/#Value');
  let oSwitchControl = context.evaluateTargetPath('#Page:Report_Tile/#Control:FormCellSwitch0');
  let oNoteControl = context.evaluateTargetPath('#Page:Report_Tile/#Control:FormCellNote0');
  let oNote_value = context.evaluateTargetPath('#Page:Report_Tile/#Control:FormCellNote0/#Value');
  if (oSwitchControlValue == false) {
    if (oNote_value == null || oNote_value == "" || oNote_value == undefined) {
      alert(true);
      context.getPageProxy().executeAction('/Athena_PM_Mobility/Actions/My_List_Tile/ReportTileVlidationMessage.action');
      oNoteControl.redraw();
    } else {
      alert(false);
      context.getPageProxy().executeAction('/Athena_PM_Mobility/Actions/My_List_Tile/ReportSaveSuccessMessage.action');
      oNoteControl.redraw();
    }
    oSwitchControl.redraw();
  } else {
    context.getPageProxy().executeAction('/Athena_PM_Mobility/Actions/My_List_Tile/ReportSaveSuccessMessage.action');
    oSwitchControl.redraw();
  }
}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/Save_Time.js":
/*!******************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/Save_Time.js ***!
  \******************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Save_Time)
/* harmony export */ });
async function Save_Time(context) {
  //context.getPageProxy().executeAction('/Athena_PM_Mobility/Actions/My_List_Tile/TimeSaveSuccessMessage.action');

  let oSwitchControlValue = context.evaluateTargetPath('#Page:TimeTile/#Control:FormCellSwitch0/#Value');
  let oSwitchControl = context.evaluateTargetPath('#Page:TimeTile/#Control:FormCellSwitch0');
  let oNote_value = context.evaluateTargetPath('#Page:TimeTile/#Control:FormCellSimpleProperty0/#Value');
  let oNoteControl = context.evaluateTargetPath('#Page:TimeTile/#Control:FormCellSimpleProperty0');
  if (oSwitchControlValue == false) {
    if (oNote_value == null || oNote_value == "" || oNote_value == undefined || oNote_value == 0) {
      context.getPageProxy().executeAction('/Athena_PM_Mobility/Actions/My_List_Tile/ReportTileVlidationMessage.action');
      oNoteControl.redraw();
    } else {
      context.getPageProxy().executeAction('/Athena_PM_Mobility/Actions/My_List_Tile/ReportSaveSuccessMessage.action');
      oNoteControl.redraw();
    }
    oSwitchControl.redraw();
  } else {
    context.getPageProxy().executeAction('/Athena_PM_Mobility/Actions/My_List_Tile/ReportSaveSuccessMessage.action');
    oSwitchControl.redraw();
  }
}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/SetValueDateFrom.js":
/*!*************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/SetValueDateFrom.js ***!
  \*************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ SetValueDateFrom)
/* harmony export */ });
/**
 * Describe this function...
 * @param {IClientAPI} clientAPI
 */
async function SetValueDateFrom(context) {
  let current_date = new Date();
  return current_date.toISOString();
}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/SetValueDateTo.js":
/*!***********************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/SetValueDateTo.js ***!
  \***********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ SetValueDateTo)
/* harmony export */ });
async function SetValueDateTo(context) {
  let current_date = new Date();
  let oMonth = current_date.getMonth() + 1;
  current_date.setMonth(oMonth);
  return current_date.toISOString();
}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/SousOpStatusIcon.js":
/*!*************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/SousOpStatusIcon.js ***!
  \*************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ SousOpStatusIcon)
/* harmony export */ });
async function SousOpStatusIcon(context) {
  let binding = context.binding;
  if (binding) {
    let sStatus = binding.status;
    if (sStatus == "done") {
      return "sap-icon://activity-2";
    } else if (sStatus == "Partially done") {
      return "sap-icon://activity-assigned-to-goal";
    } else {
      return "sap-icon://add-activity";
    }
  }
}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/SousOpStatusIconStyle.js":
/*!******************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/SousOpStatusIconStyle.js ***!
  \******************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ SousOpStatusIconStyle)
/* harmony export */ });
async function SousOpStatusIconStyle(context) {
  let binding = context.binding;
  if (binding) {
    let sStatus = binding.status;
    if (sStatus == "done") {
      return "icon-done";
    } else if (sStatus == "Partially done") {
      return "icon-partially-done";
    } else {
      return "icon-not-done";
    }
  }
}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/Sous_OP_Data.js":
/*!*********************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/Sous_OP_Data.js ***!
  \*********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Sous_OP_Data)
/* harmony export */ });
/**
 * Describe this function...
 * @param {IClientAPI} clientAPI
 */
function Sous_OP_Data(clientAPI) {
  var odata = [{
    "ActionNum": "005",
    "ActionDesc": "Se référer à la gamme 373",
    "repere": "",
    "Qte": "",
    "Resa": "",
    "Casier": "",
    "status": "done"
  }, {
    "ActionNum": "010",
    "ActionDesc": "Changer",
    "repere": "TAY-6800046875KIT ETANCHEITE DN50 pour vanne à boule",
    "Qte": "1 PC",
    "Resa": "X",
    "Casier": "H-5.3.1",
    "status": "not done"
  }, {
    "ActionNum": "015",
    "ActionDesc": "Changer",
    "repere": "TAY-6800046875 JOINT CORPS VANNE EPDM.FDA.DN50 LOT2.1/2",
    "Qte": "1 PC",
    "Resa": "X",
    "Casier": "H-1.2.5",
    "status": "not done"
  }, {
    "ActionNum": "020",
    "ActionDesc": "Changer",
    "repere": "TAY-6800046875 JOINT CORPS VANNE PAP. + CERTIF .JVPEUEPT38",
    "Qte": "1 PC",
    "Resa": "X",
    "Casier": "H-1.2.5",
    "status": "Partially done"
  }, {
    "ActionNum": "025",
    "ActionDesc": "Controle Pression",
    "repere": "",
    "Qte": "",
    "Resa": "",
    "Casier": "",
    "status": "done"
  }];
  return odata;
}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/StatusStyle.js":
/*!********************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/StatusStyle.js ***!
  \********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ StatusStyle)
/* harmony export */ });
async function StatusStyle(context) {
  let binding = context.binding;
  if (binding) {
    let sStatus = binding.PStatus;
    if (sStatus == "Fait") {
      return "statusDone";
    }
    if (sStatus == "Partiellement Fait") {
      return "statusPartlyDone";
    } else {
      return "statusNotDone";
    }
  }
}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/StyeStartDate.js":
/*!**********************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/StyeStartDate.js ***!
  \**********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ StyeStartDate)
/* harmony export */ });
async function StyeStartDate(context) {
  var today = new Date().toISOString();
  var todaystring = toString(today);
  let binding = context.binding;
  if (binding) {
    let DateStatus = binding.Tag;
    if (DateStatus <= todaystring) {
      return "date";
    }
  }
}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/TimeTileData.js":
/*!*********************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/TimeTileData.js ***!
  \*********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ TimeTileData)
/* harmony export */ });
/**
 * Describe this function...
 * @param {IClientAPI} clientAPI
 */
function TimeTileData(clientAPI) {
  var odata = [{
    "Matricule": "16",
    "Non_Salarie": "M. Frederic RGUEZ",
    "travail_realise": "3,0",
    "Unit": "H",
    "Date": "11.12.2018"
  }, {
    "Matricule": "16",
    "Non_Salarie": "M. Frederic RGUEZ",
    "travail_realise": "3,0",
    "Unit": "H",
    "Date": "11.12.2018"
  }];
  return odata;
}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/UnlockOperations.js":
/*!*************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/UnlockOperations.js ***!
  \*************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ UnlockOperations)
/* harmony export */ });
async function UnlockOperations(context) {
  let OperationSection = context.getPageProxy().getControl('SectionedTable0').getSection('SectionObjectTable0');
  if (OperationSection.getSelectedItems().length == 0) {
    context.getPageProxy().executeAction('/Athena_PM_Mobility/Actions/My_List_Tile/Op_Selection_Control.action');
  } else {
    context.getPageProxy().executeAction('/Athena_PM_Mobility/Actions/My_List_Tile/OperationUnlockMessage.action');
  }
}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/releve_DeleteConfirmation.js":
/*!**********************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/releve_DeleteConfirmation.js ***!
  \**********************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ releve_DeleteConfirmation)
/* harmony export */ });
/**
 * Describe this function...
 * @param {IClientAPI} clientAPI
 */
function releve_DeleteConfirmation(context) {
  return context.executeAction('/Athena_PM_Mobility/Actions/My_List_Tile/ReleveDeleteConfirmation.action').then(result => {
    /*    if (result.data) {
            return context.executeAction('/DemoSampleApp/Actions/Customers_DeleteEntity.action').then(
                (success) => Promise.resolve(success),
                (failure) => Promise.reject('Delete entity failed ' + failure));
        } else {
            return Promise.reject('User Deferred');
        }*/
  });
}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/statusDonecheck.js":
/*!************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/statusDonecheck.js ***!
  \************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ statusDonecheck)
/* harmony export */ });
async function statusDonecheck(context) {
  let binding = context.binding;
  if (binding) {
    let sStatus = binding.PStatus;
    if (sStatus == "Fait") {
      return "sap-icon://accept";
    }
    if (sStatus == "Partiellement Fait") {
      return "";
    } else {
      return "";
    }
  }
}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/statusNotDonecheck.js":
/*!***************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/statusNotDonecheck.js ***!
  \***************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ statusNotDonecheck)
/* harmony export */ });
async function statusNotDonecheck(context) {
  let binding = context.binding;
  if (binding) {
    let sStatus = binding.PStatus;
    if (sStatus == "Fait") {
      return "";
    }
    if (sStatus == "Partiellement Fait") {
      return "";
    } else {
      return "sap-icon://accept";
    }
  }
}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/statusPartlyDonecheck.js":
/*!******************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/statusPartlyDonecheck.js ***!
  \******************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ statusPartlyDonecheck)
/* harmony export */ });
async function statusPartlyDonecheck(context) {
  let binding = context.binding;
  if (binding) {
    let sStatus = binding.PStatus;
    if (sStatus == "Fait") {
      return "";
    }
    if (sStatus == "Partiellement Fait") {
      return "sap-icon://accept";
    } else {
      return "";
    }
  }
}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/switchSegmentedCorrective.js":
/*!**********************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/switchSegmentedCorrective.js ***!
  \**********************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ switchSegmentedCorrective)
/* harmony export */ });
async function switchSegmentedCorrective(context) {
  let oSegControl = context.evaluateTargetPath('#Page:CorrectiveActionsTile/#Control:FormCellSegmentedControl0/#SelectedValue');
  let note = context.evaluateTargetPath('#Page:CorrectiveActionsTile/#Control:FormCellSimpleProperty0');
  if (oSegControl == "Avis/OT") {
    note.setEditable(true);
  } else {
    note.setEditable(false);
  }
}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/switchSegmentedPreventive.js":
/*!**********************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/switchSegmentedPreventive.js ***!
  \**********************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ switchSegmentedPreventive)
/* harmony export */ });
async function switchSegmentedPreventive(context) {
  let oSegControl = context.evaluateTargetPath('#Page:PreventiveActionsTile/#Control:FormCellSegmentedControl1/#SelectedValue');
  let note = context.evaluateTargetPath('#Page:PreventiveActionsTile/#Control:FormCellSimpleProperty0');
  if (oSegControl == "Avis/OT") {
    note.setEditable(true);
  } else {
    note.setEditable(false);
  }
}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/undefinedValidationcontrol.js":
/*!***********************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/undefinedValidationcontrol.js ***!
  \***********************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ undefinedValidationcontrol)
/* harmony export */ });
function undefinedValidationcontrol(context) {
  let oControl = context.evaluateTargetPath('#Page:PreventiveActionsTile/#Control:FormCellSimpleProperty0');
  oControl.setValidationProperty('ValidationMessage', "Ce champ est obligatoire");
  oControl.redraw();
}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Rules/OnWillUpdate.js":
/*!********************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Rules/OnWillUpdate.js ***!
  \********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ OnWillUpdate)
/* harmony export */ });
/**
 * Describe this function...
 * @param {IClientAPI} clientAPI
 */
function OnWillUpdate(clientAPI) {
  return clientAPI.executeAction('/Athena_PM_Mobility/Actions/OnWillUpdate.action').then(result => {
    if (result.data) {
      return clientAPI.executeAction('/Athena_PM_Mobility/Actions/Service/CloseOffline.action').then(success => Promise.resolve(success), failure => Promise.reject('Offline Odata Close Failed ' + failure));
    } else {
      return Promise.reject('User Deferred');
    }
  });
}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Rules/OperationSelectionVerifyConn.js":
/*!************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Rules/OperationSelectionVerifyConn.js ***!
  \************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ OperationSelectionVerifyConn)
/* harmony export */ });
/* harmony import */ var _nativescript_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @nativescript/core */ "@nativescript/core");
/* harmony import */ var _nativescript_core__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_nativescript_core__WEBPACK_IMPORTED_MODULE_0__);

async function OperationSelectionVerifyConn(context) {
  let page = context.object;

  // Get the current connection type
  let type = _nativescript_core__WEBPACK_IMPORTED_MODULE_0__.Connectivity.getConnectionType();
  if (type == 0) {
    context.executeAction('/Athena_PM_Mobility/Actions/OperationSelectionVerifyConn.action');
  } else {
    context.executeAction('/Athena_PM_Mobility/Actions/navToFiltersPage.action');
  }
}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Rules/Operation_Selection_Tile/FunLocationData.js":
/*!************************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Rules/Operation_Selection_Tile/FunLocationData.js ***!
  \************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ FunLocationData)
/* harmony export */ });
/**
 * Describe this function...
 * @param {IClientAPI} clientAPI
 */
function FunLocationData(clientAPI) {
  let FunLocItems = [];
  FunLocItems.push('L1 - Site Le Trait');
  FunLocItems.push('L1000B - BATB');
  FunLocItems.push('L1000B-L741 - CONDITIONNEMENT LOMUSOL JAPON L741');
  FunLocItems.push('L1000B-L741-CHAIMTR - test');
  FunLocItems.push('L1000B-L741-CHAIMTR - CHAINES DE MESURE NON SUIVIES');
  FunLocItems.push({
    item: 'L1000B-L741-CHAIMTR-METROLO - Instruments de mesure'
  });
  FunLocItems.push('L1000B-L741-CTRLTEC - CONTROLES TECHNIQUES');
  FunLocItems.push('L1000B-L741-CVBLOC1 - CONVOYEUR BLOC');
  FunLocItems.push('L1000B-L741-CVBLOC1-AEAUDPN - Armoire Elec/Autom/Dist Pneumatique');
  return FunLocItems;
}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Rules/Operation_Selection_Tile/Gr_Planner_Validation.js":
/*!******************************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Rules/Operation_Selection_Tile/Gr_Planner_Validation.js ***!
  \******************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Gr_Planner_Validation)
/* harmony export */ });
async function Gr_Planner_Validation(context) {
  let oGPlanValueControl = context.evaluateTargetPath('#Page:Filters/#Control:FormCellListPicker3/#Value');
  let oControl = context.evaluateTargetPath('#Page:Filters/#Control:FormCellListPicker3');
  let oControlDateFrom = context.evaluateTargetPath('#Page:Filters/#Control:FormCellDatePicker0');
  let oControlDateTo = context.evaluateTargetPath('#Page:Filters/#Control:FormCellDatePicker1');
  let oPostTechValueControl = context.evaluateTargetPath('#Page:Filters/#Control:FormCellListPicker2/#Value');
  let oPostTechControl = context.evaluateTargetPath('#Page:Filters/#Control:FormCellListPicker2');
  let oMonth = oControlDateFrom.getValue().getMonth() + 1;
  let oPostRespValueControl = context.evaluateTargetPath('#Page:Filters/#Control:FormCellListPicker4/#Value');
  let oPostRespControl = context.evaluateTargetPath('#Page:Filters/#Control:FormCellListPicker4');
  oControlDateTo.getValue().setMonth(oMonth);
  if ((oGPlanValueControl == null || oGPlanValueControl == "" || oGPlanValueControl == undefined) && (oPostRespValueControl == null || oPostRespValueControl == "" || oPostRespValueControl == undefined)) {
    context.getPageProxy().executeAction('/Athena_PM_Mobility/Actions/Operation_Selection_Tile/Gr_Plan_Control_Message.action');
    oControl.setValidationProperty('ValidationMessage', "Ce champ est obligatoire");
    oPostRespControl.setValidationProperty('ValidationMessage', "Ce champ est obligatoire");
    oControl.redraw();
    oPostRespControl.redraw();
  } else {
    oControl.setValidationProperty('ValidationMessage', "");
    oPostRespControl.setValidationProperty('ValidationMessage', "");
    oControl.redraw();
    oPostRespControl.redraw();
    context.getPageProxy().executeAction('/Athena_PM_Mobility/Actions/Operation_Selection_Tile/navToOperationsSelectionPage.action');
  }
}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Rules/Operation_Selection_Tile/LockOperations.js":
/*!***********************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Rules/Operation_Selection_Tile/LockOperations.js ***!
  \***********************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ LockOperations)
/* harmony export */ });
async function LockOperations(context) {
  let OperationSection = context.getPageProxy().getControl('SectionedTable0').getSection('SectionObjectTable0');
  if (OperationSection.getSelectedItems().length == 0) {
    context.getPageProxy().executeAction('/Athena_PM_Mobility/Actions/Operation_Selection_Tile/Op_validation_Control_Message.action');
  } else {
    context.getPageProxy().executeAction('/Athena_PM_Mobility/Actions/Operation_Selection_Tile/OperationDownloadMessage.action');
  }
}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Rules/Operation_Selection_Tile/OrderNumData.js":
/*!*********************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Rules/Operation_Selection_Tile/OrderNumData.js ***!
  \*********************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ OrderNumData)
/* harmony export */ });
/**
 * Describe this function...
 * @param {IClientAPI} clientAPI
 */
function OrderNumData(clientAPI) {
  let OrderNumItems = [];
  OrderNumItems.push('200060');
  OrderNumItems.push('200061');
  OrderNumItems.push('200223');
  OrderNumItems.push('200262');
  OrderNumItems.push('200280');
  OrderNumItems.push('200220');
  OrderNumItems.push('200240');
  OrderNumItems.push('200240');
  OrderNumItems.push('200261');
  return OrderNumItems;
}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Rules/Operation_Selection_Tile/OrderTypeData.js":
/*!**********************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Rules/Operation_Selection_Tile/OrderTypeData.js ***!
  \**********************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ OrderTypeData)
/* harmony export */ });
/**
 * Describe this function...
 * @param {IClientAPI} clientAPI
 */
function OrderTypeData(clientAPI) {
  let OrderTypeItems = [];
  OrderTypeItems.push('ZM01 - OT Maintenance courante');
  OrderTypeItems.push('ZM03 - OT Maintenance préventive (préparé)');
  OrderTypeItems.push('ZM04 - OT Maintenance préventive (lancé)');
  OrderTypeItems.push('ZM08 - OT de fabrication articles techniques');
  return OrderTypeItems;
}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Rules/Operation_Selection_Tile/PlannerGroupData.js":
/*!*************************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Rules/Operation_Selection_Tile/PlannerGroupData.js ***!
  \*************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ PlannerGroupData)
/* harmony export */ });
/**
 * Describe this function...
 * @param {IClientAPI} clientAPI
 */
function PlannerGroupData(clientAPI) {
  let planGroupItems = [];
  planGroupItems.push('M01 - AMPF Dev. Procédés');
  planGroupItems.push('M02 - AMPF Extraction');
  planGroupItems.push('M03 - AMPF Fermentation');
  planGroupItems.push('M04 - AMPF GPO1');
  planGroupItems.push('M05 - AMPF GPO3 GG-Ext.');
  planGroupItems.push('M06 - AMPF Hors chauffe');
  planGroupItems.push('M08 - AMPF Bio Purs/ Lab');
  planGroupItems.push('M09 - AMPF Structure CPV');
  planGroupItems.push('M11 - AMPF UCO / 14PG');
  return planGroupItems;
}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Rules/Operation_Selection_Tile/PostResponsableData.js":
/*!****************************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Rules/Operation_Selection_Tile/PostResponsableData.js ***!
  \****************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ PostResponsableData)
/* harmony export */ });
/**
 * Describe this function...
 * @param {IClientAPI} clientAPI
 */
function PostResponsableData(clientAPI) {
  let PostResponsableItems = [];
  PostResponsableItems.push('EXPL01 - Tech EXPL01');
  PostResponsableItems.push('EXPL02 - Tech EXPL02');
  PostResponsableItems.push('EXT01 - Externe');
  PostResponsableItems.push('PLAN05 - PLANNEUR mAbs');
  PostResponsableItems.push('PLAN06 - PLANNEUR SERVICES GENEREAUX');
  PostResponsableItems.push('PLAN07 - PLANNEUR Projets');
  PostResponsableItems.push('PLAN08 - PLANNEUR Fluides');
  PostResponsableItems.push('PLAN09 - PLANNEUR Metrologie');
  PostResponsableItems.push('PLAN10 - PLANNEUR Revalidation');
  PostResponsableItems.push('PLAN11 - PLANNEUR Methodes');
  PostResponsableItems.push('TECH01 - Tech Remplissage');
  PostResponsableItems.push('TECH02 - Tech Condi');
  PostResponsableItems.push('TECH03 - Tech Mirage');
  PostResponsableItems.push('TECH04 - Tech Service géneraux');
  return PostResponsableItems;
}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Rules/Operation_Selection_Tile/StyleStartDate.js":
/*!***********************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Rules/Operation_Selection_Tile/StyleStartDate.js ***!
  \***********************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ StyleStartDate)
/* harmony export */ });
function StyleStartDate(context) {
  var today = new Date().toISOString();
  var todaystring = toString(today);
  let binding = context.binding;
  if (binding) {
    let DateStatus = binding.Tag;
    if (DateStatus <= todaystring) {
      return "date";
    }
  }
}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Rules/Operation_Selection_Tile/ValidationMessage.js":
/*!**************************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Rules/Operation_Selection_Tile/ValidationMessage.js ***!
  \**************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ ValidationMessage)
/* harmony export */ });
async function ValidationMessage(context) {
  let oControl = context.evaluateTargetPath('#Page:Filters/#Control:FormCellListPicker3');
  oControl.setValidationProperty('ValidationMessage', "Ce champ est obligatoire");
  oControl.redraw();
}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Rules/Operation_Selection_Tile/selectiondata.js":
/*!**********************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Rules/Operation_Selection_Tile/selectiondata.js ***!
  \**********************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ selectiondata)
/* harmony export */ });
/**
 * Describe this function...
 * @param {IClientAPI} clientAPI
 */
function selectiondata(clientAPI) {
  var odata = [{
    "Title": "200262",
    "Subhead": "0010",
    "Description": "TLT-6800024309",
    "DescriptionOT": "",
    "Tag": "27.01.2023",
    "Footnote": "PMP Vignetteuse annuel",
    "Substatus": "L1000B-L741-CVBLOC1-AEAUDPN",
    "Status": "TECH01",
    "PStatus": "Fait",
    "TypeOT": "ZM04"
  }, {
    "Title": "200262",
    "Subhead": "0020",
    "Description": "TLT-6800024309-2",
    "Tag": "27.01.2023",
    "Footnote": "PMP Vignetteuse annuel",
    "Substatus": "L1000B-L741-CVBLOC1-AEAUDPN",
    "Status": "TECH01",
    "PStatus": "Fait",
    "TypeOT": "ZM04"
  }, {
    "Title": "200281",
    "Subhead": "0010",
    "Description": "TLT-6800024309",
    "Tag": "03.02.2023",
    "Footnote": "INTERVENTION REQUEST",
    "Substatus": "L1000B-L741-CVBLOC1-AEAUDPN",
    "Status": "TECH02",
    "PStatus": "Fait",
    "TypeOT": "ZM04"
  }, {
    "Title": "200281",
    "Subhead": "0020",
    "Description": "TLT-6800024309-2",
    "Tag": "03.02.2023",
    "Footnote": "INTERVENTION REQUEST",
    "Substatus": "L1000B-L741-CVBLOC1-AEAUDPN",
    "Status": "TECH02",
    "PStatus": "Fait",
    "TypeOT": "ZM04"
  }, {
    "Title": "200281",
    "Subhead": "0030",
    "Description": "TEST ZMOP",
    "Tag": "03.02.2023",
    "Footnote": "TEST ZMOP",
    "Substatus": "L1000B-L741-CVBLOC1-AEAUDPN",
    "Status": "TECH02",
    "PStatus": "Fait",
    "TypeOT": "ZM04"
  }, {
    "Title": "200281",
    "Subhead": "0040",
    "Description": "TEST ZMOP",
    "Tag": "03.02.2023",
    "Footnote": "TEST ZMOP",
    "Substatus": "L1000B-L741-CVBLOC1-AEAUDPN",
    "Status": "TECH02",
    "PStatus": "Pas Fait",
    "TypeOT": "ZM04"
  }, {
    "Title": "200281",
    "Subhead": "0050",
    "Description": "TEST ZMOP",
    "Tag": "03.02.2023",
    "Footnote": "TEST ZMOP",
    "Substatus": "L1000B-L741-CVBLOC1-AEAUDPN",
    "Status": "TECH02",
    "PStatus": "Pas Fait",
    "TypeOT": "ZM04"
  }, {
    "Title": "200281",
    "Subhead": "0060",
    "Description": "TEST ZMOP",
    "Tag": "03.02.2023",
    "Footnote": "TEST ZMOP",
    "Substatus": "L1000B-L741-CVBLOC1-AEAUDPN",
    "Status": "TECH02",
    "PStatus": "Pas Fait",
    "TypeOT": "ZM04"
  }, {
    "Title": "200280",
    "Subhead": "0010",
    "Description": "OP 1",
    "Tag": "01.02.2023",
    "Footnote": "FL",
    "Substatus": "L1000B-L741-CVBLOC1-AEAUDPN",
    "Status": "TECH01",
    "PStatus": "Pas Fait",
    "TypeOT": "ZM04"
  }, {
    "Title": "200280",
    "Subhead": "0020",
    "Description": "OP 2",
    "Tag": "01.02.2023",
    "Footnote": "FL",
    "Substatus": "L1000B-L741-CVBLOC1-AEAUDPN",
    "Status": "TECH01",
    "PStatus": "Pas Fait",
    "TypeOT": "ZM04"
  }, {
    "Title": "200280",
    "Subhead": "0030",
    "Description": "OP 3",
    "Tag": "01.02.2023",
    "Footnote": "FL",
    "Substatus": "L1000B-L741-CVBLOC1-AEAUDPN",
    "Status": "TECH01",
    "PStatus": "Pas Fait",
    "TypeOT": "ZM04"
  }, {
    "Title": "200280",
    "Subhead": "0040",
    "Description": "OP 4",
    "Tag": "01.02.2023",
    "Footnote": "FL",
    "Substatus": "L1000B-L741-CVBLOC1-AEAUDPN",
    "Status": "TECH01",
    "PStatus": "Partiellement Fait",
    "TypeOT": "ZM04"
  }, {
    "Title": "200280",
    "Subhead": "0050",
    "Description": "OP 5",
    "Tag": "01.02.2023",
    "Footnote": "FL",
    "Substatus": "L1000B-L741-CVBLOC1-AEAUDPN",
    "Status": "TECH01",
    "PStatus": "Partiellement Fait",
    "TypeOT": "ZM04"
  }];
  return odata;
  /*  const products = [
        {
            "Title": "200262",
            "Subhead": "0010",
            "Description": "OP 1",
            "DescriptionOT": "",
            "Tag": "27.01.2023",
            "Footnote": "PMP Vignetteuse annuel",
            "Substatus": "L1000B-L741-CVBLOC1-AEAUDPN",
            "Status": "TECH01",
            "PStatus": "Fait"
        },
        {
            "Title": "200262",
            "Subhead": "0020",
            "Description": "OP 2",
            "Tag": "27.01.2023",
            "Footnote": "PMP Vignetteuse annuel",
            "Substatus": "L1000B-L741-CVBLOC1-AEAUDPN",
            "Status": "TECH01",
            "PStatus": "Fait"
        },
        {
            "Title": "200281",
            "Subhead": "0010",
            "Description": "TLT-6800024309",
            "Tag": "03.02.2023",
            "Footnote": "INTERVENTION REQUEST",
            "Substatus": "L1000B-L741-CVBLOC1-AEAUDPN",
            "Status": "TECH02",
            "PStatus": "Fait"
        },
        {
            "Title": "200281",
            "Subhead": "0020",
            "Description": "TLT-6800024309-2",
            "Tag": "03.02.2023",
            "Footnote": "INTERVENTION REQUEST",
            "Substatus": "L1000B-L741-CVBLOC1-AEAUDPN",
            "Status": "TECH02",
            "PStatus": "Fait"
        },
        {
            "Title": "200281",
            "Subhead": "0030",
            "Description": "TEST ZMOP",
            "Tag": "03.02.2023",
            "Footnote": "TEST ZMOP",
            "Substatus": "L1000B-L741-CVBLOC1-AEAUDPN",
            "Status": "TECH02",
            "PStatus": "Fait"
        },
        {
            "Title": "200281",
            "Subhead": "0040",
            "Description": "TEST ZMOP",
            "Tag": "03.02.2023",
            "Footnote": "TEST ZMOP",
            "Substatus": "L1000B-L741-CVBLOC1-AEAUDPN",
            "Status": "TECH02",
            "PStatus": "Pas Fait"
        },
        {
            "Title": "200281",
            "Subhead": "0050",
            "Description": "TEST ZMOP",
            "Tag": "03.02.2023",
            "Footnote": "TEST ZMOP",
            "Substatus": "L1000B-L741-CVBLOC1-AEAUDPN",
            "Status": "TECH02",
            "PStatus": "Pas Fait"
        },
        {
            "Title": "200281",
            "Subhead": "0060",
            "Description": "TEST ZMOP",
            "Tag": "03.02.2023",
            "Footnote": "TEST ZMOP",
            "Substatus": "L1000B-L741-CVBLOC1-AEAUDPN",
            "Status": "TECH02",
            "PStatus": "Pas Fait"
        },
        {
            "Title": "200280",
            "Subhead": "0010",
            "Description": "OP 1",
            "Tag": "01.02.2023",
            "Footnote": "FL",
            "Substatus": "L1000B-L741-CVBLOC1-AEAUDPN",
            "Status": "TECH01",
            "PStatus": "Pas Fait"
        },
        {
            "Title": "200280",
            "Subhead": "0020",
            "Description": "OP 2",
            "Tag": "01.02.2023",
            "Footnote": "FL",
            "Substatus": "L1000B-L741-CVBLOC1-AEAUDPN",
            "Status": "TECH01",
            "PStatus": "Pas Fait"
        },
        {
            "Title": "200280",
            "Subhead": "0030",
            "Description": "OP 3",
            "Tag": "01.02.2023",
            "Footnote": "FL",
            "Substatus": "L1000B-L741-CVBLOC1-AEAUDPN",
            "Status": "TECH01",
            "PStatus": "Pas Fait"
        },
        {
            "Title": "200280",
            "Subhead": "0040",
            "Description": "OP 4",
            "Tag": "01.02.2023",
            "Footnote": "FL",
            "Substatus": "L1000B-L741-CVBLOC1-AEAUDPN",
            "Status": "TECH01",
            "PStatus": "Partiellement Fait"
        },
        {
            "Title": "200280",
            "Subhead": "0050",
            "Description": "OP 5",
            "Tag": "01.02.2023",
            "Footnote": "FL",
            "Substatus": "L1000B-L741-CVBLOC1-AEAUDPN",
            "Status": "TECH01",
            "PStatus": "Partiellement Fait"
        }
      ];
      
      const groupByCategory = products.reduce((group, product) => {
        const { Title } = product;
        group[Title] = group[Title] ?? [];
        group[Title].push(product);
        return group;
      }, {});
      
      return groupByCategory;*/
}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Rules/ResetAppSettingsAndLogout.js":
/*!*********************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Rules/ResetAppSettingsAndLogout.js ***!
  \*********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ ResetAppSettingsAndLogout)
/* harmony export */ });
function ResetAppSettingsAndLogout(context) {
  let logger = context.getLogger();
  let platform = context.nativescript.platformModule;
  let appSettings = context.nativescript.appSettingsModule;
  var appId;
  if (platform && (platform.isIOS || platform.isAndroid)) {
    appId = context.evaluateTargetPath('#Application/#AppData/MobileServiceAppId');
  } else {
    appId = 'WindowsClient';
  }
  try {
    // Remove any other app specific settings
    appSettings.getAllKeys().forEach(key => {
      if (key.substring(0, appId.length) === appId) {
        appSettings.remove(key);
      }
    });
  } catch (err) {
    logger.log(`ERROR: AppSettings cleanup failure - ${err}`, 'ERROR');
  } finally {
    // Logout 
    return context.getPageProxy().executeAction('/Athena_PM_Mobility/Actions/Logout.action');
  }
}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Styles/Styles.css":
/*!****************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Styles/Styles.css ***!
  \****************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../../extbin/local/openvscode-server/extensions/mdk-vsc-wing-1.2302.0/tools/node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "../../extbin/local/openvscode-server/extensions/mdk-vsc-wing-1.2302.0/tools/node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../extbin/local/openvscode-server/extensions/mdk-vsc-wing-1.2302.0/tools/node_modules/css-loader/dist/runtime/api.js */ "../../extbin/local/openvscode-server/extensions/mdk-vsc-wing-1.2302.0/tools/node_modules/css-loader/dist/runtime/api.js");
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, "/* The LESS stylesheet provides the ability to define styling styles that can be used to style the UI in the MDK app.\n\nExamples:\n\n@mdkYellow1: #ffbb33;\n@mdkRed1: #ff0000;\n\n//// By-Type style: All Pages in the application will now have a yellow background\nPage\n\n{ background-color: @mdkYellow1; }\n//// By-Name style: All Buttons with _Name == \"BlueButton\" will now have this style\n#BlueButton\n\n{ color: @mdkYellow1; background-color: #0000FF; }\n//// By-Class style: These style classes can be referenced from rules and set using ClientAPI setStyle function\n\n.MyButton\n\n{ color: @mdkYellow1; background-color: @mdkRed1; }\n*/\nActionBar {\n  color: white;\n  background-color: #405a70;\n  bartintcolor: #405a70;\n}\nToolBar {\n  color: white;\n  background-color: #405a70;\n  bartintcolor: #405a70;\n}\n.icon {\n  color: white;\n  font-size: 20mm;\n}\n.icon_conn {\n  color: #024f19;\n  font-size: 20mm;\n}\n.icon_no_conn {\n  color: red;\n  font-size: 20mm;\n}\n.icon-done {\n  color: #024f19;\n  font-size: 8mm;\n}\n.icon-partially-done {\n  color: #fca80c;\n  font-size: 8mm;\n}\n.icon-not-done {\n  color: red;\n  font-size: 8mm;\n}\n.title {\n  text-align: center;\n}\n.button_back {\n  background-color: #405a70;\n  color: white;\n}\n.icon3 {\n  font-size: 40mm;\n  background-color: white;\n}\n.description {\n  font-weight: bold;\n}\n.avatar_back {\n  background-color: white;\n}\n.text {\n  color: green;\n}\n.date {\n  color: red;\n}\n.DeleteMenuItem {\n  color: white;\n}\n.Caption {\n  font-size: 20mm;\n  color: black;\n}\n.button {\n  color: greenyellow;\n  font-size: 20mm;\n}\n.statusDone {\n  color: #024f19;\n}\n.statusNotDone {\n  color: red;\n}\n.statusPartlyDone {\n  color: orange;\n}\n.buttonLeft {\n  text-align: left;\n}\n.buttonRight {\n  text-align: right;\n}\n.font-icon-class {\n  font-size: 40;\n  color: red;\n}\n.Caption2 {\n  color: black;\n}\n", "",{"version":3,"sources":["webpack://./build.definitions/Athena_PM_Mobility/Styles/Styles.css"],"names":[],"mappings":"AAAA;;;;;;;;;;;;;;;;;;;;CAoBC;AACD;EACE,YAAY;EACZ,yBAAyB;EACzB,qBAAqB;AACvB;AACA;EACE,YAAY;EACZ,yBAAyB;EACzB,qBAAqB;AACvB;AACA;EACE,YAAY;EACZ,eAAe;AACjB;AACA;EACE,cAAc;EACd,eAAe;AACjB;AACA;EACE,UAAU;EACV,eAAe;AACjB;AACA;EACE,cAAc;EACd,cAAc;AAChB;AACA;EACE,cAAc;EACd,cAAc;AAChB;AACA;EACE,UAAU;EACV,cAAc;AAChB;AACA;EACE,kBAAkB;AACpB;AACA;EACE,yBAAyB;EACzB,YAAY;AACd;AACA;EACE,eAAe;EACf,uBAAuB;AACzB;AACA;EACE,iBAAiB;AACnB;AACA;EACE,uBAAuB;AACzB;AACA;EACE,YAAY;AACd;AACA;EACE,UAAU;AACZ;AACA;EACE,YAAY;AACd;AACA;EACE,eAAe;EACf,YAAY;AACd;AACA;EACE,kBAAkB;EAClB,eAAe;AACjB;AACA;EACE,cAAc;AAChB;AACA;EACE,UAAU;AACZ;AACA;EACE,aAAa;AACf;AACA;EACE,gBAAgB;AAClB;AACA;EACE,iBAAiB;AACnB;AACA;EACE,aAAa;EACb,UAAU;AACZ;AACA;EACE,YAAY;AACd","sourcesContent":["/* The LESS stylesheet provides the ability to define styling styles that can be used to style the UI in the MDK app.\n\nExamples:\n\n@mdkYellow1: #ffbb33;\n@mdkRed1: #ff0000;\n\n//// By-Type style: All Pages in the application will now have a yellow background\nPage\n\n{ background-color: @mdkYellow1; }\n//// By-Name style: All Buttons with _Name == \"BlueButton\" will now have this style\n#BlueButton\n\n{ color: @mdkYellow1; background-color: #0000FF; }\n//// By-Class style: These style classes can be referenced from rules and set using ClientAPI setStyle function\n\n.MyButton\n\n{ color: @mdkYellow1; background-color: @mdkRed1; }\n*/\nActionBar {\n  color: white;\n  background-color: #405a70;\n  bartintcolor: #405a70;\n}\nToolBar {\n  color: white;\n  background-color: #405a70;\n  bartintcolor: #405a70;\n}\n.icon {\n  color: white;\n  font-size: 20mm;\n}\n.icon_conn {\n  color: #024f19;\n  font-size: 20mm;\n}\n.icon_no_conn {\n  color: red;\n  font-size: 20mm;\n}\n.icon-done {\n  color: #024f19;\n  font-size: 8mm;\n}\n.icon-partially-done {\n  color: #fca80c;\n  font-size: 8mm;\n}\n.icon-not-done {\n  color: red;\n  font-size: 8mm;\n}\n.title {\n  text-align: center;\n}\n.button_back {\n  background-color: #405a70;\n  color: white;\n}\n.icon3 {\n  font-size: 40mm;\n  background-color: white;\n}\n.description {\n  font-weight: bold;\n}\n.avatar_back {\n  background-color: white;\n}\n.text {\n  color: green;\n}\n.date {\n  color: red;\n}\n.DeleteMenuItem {\n  color: white;\n}\n.Caption {\n  font-size: 20mm;\n  color: black;\n}\n.button {\n  color: greenyellow;\n  font-size: 20mm;\n}\n.statusDone {\n  color: #024f19;\n}\n.statusNotDone {\n  color: red;\n}\n.statusPartlyDone {\n  color: orange;\n}\n.buttonLeft {\n  text-align: left;\n}\n.buttonRight {\n  text-align: right;\n}\n.font-icon-class {\n  font-size: 40;\n  color: red;\n}\n.Caption2 {\n  color: black;\n}\n"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___;


/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Styles/Styles.less":
/*!*****************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Styles/Styles.less ***!
  \*****************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../../extbin/local/openvscode-server/extensions/mdk-vsc-wing-1.2302.0/tools/node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "../../extbin/local/openvscode-server/extensions/mdk-vsc-wing-1.2302.0/tools/node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../extbin/local/openvscode-server/extensions/mdk-vsc-wing-1.2302.0/tools/node_modules/css-loader/dist/runtime/api.js */ "../../extbin/local/openvscode-server/extensions/mdk-vsc-wing-1.2302.0/tools/node_modules/css-loader/dist/runtime/api.js");
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, "/* The LESS stylesheet provides the ability to define styling styles that can be used to style the UI in the MDK app.\n\nExamples:\n\n@mdkYellow1: #ffbb33;\n@mdkRed1: #ff0000;\n\n//// By-Type style: All Pages in the application will now have a yellow background\nPage\n\n{ background-color: @mdkYellow1; }\n//// By-Name style: All Buttons with _Name == \"BlueButton\" will now have this style\n#BlueButton\n\n{ color: @mdkYellow1; background-color: #0000FF; }\n//// By-Class style: These style classes can be referenced from rules and set using ClientAPI setStyle function\n\n.MyButton\n\n{ color: @mdkYellow1; background-color: @mdkRed1; }\n*/\n\nActionBar {\n    color: white;\n    background-color: #405a70;\n    bartintcolor: #405a70;\n}\n\nToolBar {\n    color: white;\n    background-color: #405a70;\n    bartintcolor: #405a70;\n}\n\n.icon {\n    color: white;\n    font-size: 20mm;\n}\n\n.icon_conn {\n    color: rgb(2, 79, 25);\n    font-size: 20mm;\n}\n.icon_no_conn {\n    color: red;\n    font-size: 20mm;\n}\n.icon-done {\n    color: rgb(2, 79, 25);\n    font-size: 8mm;\n}\n.icon-partially-done {\n    color: rgb(252, 168, 12);\n    font-size: 8mm;\n}\n.icon-not-done {\n    color: red;\n    font-size: 8mm;\n}\n.title {\n    text-align: center;\n}\n\n.button_back {\n    background-color: #405a70;\n    color: white;\n\n}\n\n.icon3 {\n    font-size: 40mm;\n    background-color: white;\n}\n\n.description {\n    font-weight: bold;\n}\n\n.avatar_back {\n    background-color: white;\n}\n\n.text {\n    color: green;\n}\n.date{\n    color: red;\n}\n.DeleteMenuItem {\n\tcolor: white;\n}\n.Caption{\n\tfont-size: 20mm;\n    color: black;\n}\n.button {\n    color: greenyellow;\n    font-size: 20mm;\n  }\n  .statusDone{\n    color: rgb(2, 79, 25);\n  }\n  .statusNotDone{\n    color: red;\n  }\n  .statusPartlyDone{\n    color: orange;\n  }\n  .buttonLeft {\n    text-align: left;\n}\n.buttonRight {\n    text-align: right;\n}\n.font-icon-class {\n    font-size: 40;\n    color: red;\n  }\n  .EmptyKeyValueSectionCaption {\n\n  }\n  .Caption2{\n    color: black;\n}", "",{"version":3,"sources":["webpack://./build.definitions/Athena_PM_Mobility/Styles/Styles.less"],"names":[],"mappings":"AAAA;;;;;;;;;;;;;;;;;;;;CAoBC;;AAED;IACI,YAAY;IACZ,yBAAyB;IACzB,qBAAqB;AACzB;;AAEA;IACI,YAAY;IACZ,yBAAyB;IACzB,qBAAqB;AACzB;;AAEA;IACI,YAAY;IACZ,eAAe;AACnB;;AAEA;IACI,qBAAqB;IACrB,eAAe;AACnB;AACA;IACI,UAAU;IACV,eAAe;AACnB;AACA;IACI,qBAAqB;IACrB,cAAc;AAClB;AACA;IACI,wBAAwB;IACxB,cAAc;AAClB;AACA;IACI,UAAU;IACV,cAAc;AAClB;AACA;IACI,kBAAkB;AACtB;;AAEA;IACI,yBAAyB;IACzB,YAAY;;AAEhB;;AAEA;IACI,eAAe;IACf,uBAAuB;AAC3B;;AAEA;IACI,iBAAiB;AACrB;;AAEA;IACI,uBAAuB;AAC3B;;AAEA;IACI,YAAY;AAChB;AACA;IACI,UAAU;AACd;AACA;CACC,YAAY;AACb;AACA;CACC,eAAe;IACZ,YAAY;AAChB;AACA;IACI,kBAAkB;IAClB,eAAe;EACjB;EACA;IACE,qBAAqB;EACvB;EACA;IACE,UAAU;EACZ;EACA;IACE,aAAa;EACf;EACA;IACE,gBAAgB;AACpB;AACA;IACI,iBAAiB;AACrB;AACA;IACI,aAAa;IACb,UAAU;EACZ;EACA;;EAEA;EACA;IACE,YAAY;AAChB","sourcesContent":["/* The LESS stylesheet provides the ability to define styling styles that can be used to style the UI in the MDK app.\n\nExamples:\n\n@mdkYellow1: #ffbb33;\n@mdkRed1: #ff0000;\n\n//// By-Type style: All Pages in the application will now have a yellow background\nPage\n\n{ background-color: @mdkYellow1; }\n//// By-Name style: All Buttons with _Name == \"BlueButton\" will now have this style\n#BlueButton\n\n{ color: @mdkYellow1; background-color: #0000FF; }\n//// By-Class style: These style classes can be referenced from rules and set using ClientAPI setStyle function\n\n.MyButton\n\n{ color: @mdkYellow1; background-color: @mdkRed1; }\n*/\n\nActionBar {\n    color: white;\n    background-color: #405a70;\n    bartintcolor: #405a70;\n}\n\nToolBar {\n    color: white;\n    background-color: #405a70;\n    bartintcolor: #405a70;\n}\n\n.icon {\n    color: white;\n    font-size: 20mm;\n}\n\n.icon_conn {\n    color: rgb(2, 79, 25);\n    font-size: 20mm;\n}\n.icon_no_conn {\n    color: red;\n    font-size: 20mm;\n}\n.icon-done {\n    color: rgb(2, 79, 25);\n    font-size: 8mm;\n}\n.icon-partially-done {\n    color: rgb(252, 168, 12);\n    font-size: 8mm;\n}\n.icon-not-done {\n    color: red;\n    font-size: 8mm;\n}\n.title {\n    text-align: center;\n}\n\n.button_back {\n    background-color: #405a70;\n    color: white;\n\n}\n\n.icon3 {\n    font-size: 40mm;\n    background-color: white;\n}\n\n.description {\n    font-weight: bold;\n}\n\n.avatar_back {\n    background-color: white;\n}\n\n.text {\n    color: green;\n}\n.date{\n    color: red;\n}\n.DeleteMenuItem {\n\tcolor: white;\n}\n.Caption{\n\tfont-size: 20mm;\n    color: black;\n}\n.button {\n    color: greenyellow;\n    font-size: 20mm;\n  }\n  .statusDone{\n    color: rgb(2, 79, 25);\n  }\n  .statusNotDone{\n    color: red;\n  }\n  .statusPartlyDone{\n    color: orange;\n  }\n  .buttonLeft {\n    text-align: left;\n}\n.buttonRight {\n    text-align: right;\n}\n.font-icon-class {\n    font-size: 40;\n    color: red;\n  }\n  .EmptyKeyValueSectionCaption {\n\n  }\n  .Caption2{\n    color: black;\n}"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___;


/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Styles/Styles.light.css":
/*!**********************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Styles/Styles.light.css ***!
  \**********************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../../extbin/local/openvscode-server/extensions/mdk-vsc-wing-1.2302.0/tools/node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "../../extbin/local/openvscode-server/extensions/mdk-vsc-wing-1.2302.0/tools/node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../extbin/local/openvscode-server/extensions/mdk-vsc-wing-1.2302.0/tools/node_modules/css-loader/dist/runtime/api.js */ "../../extbin/local/openvscode-server/extensions/mdk-vsc-wing-1.2302.0/tools/node_modules/css-loader/dist/runtime/api.js");
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, ".ns-light ActionBar {\n\tcolor: white;\n\tbackground-color: #405a70;\n\tbartintcolor: #405a70;\n}\n.ns-light ToolBar {\n\tcolor: white;\n\tbackground-color: #405a70;\n\tbartintcolor: #405a70;\n}\n.ns-light .icon {\n\tcolor: white;\n\tfont-size: 20mm;\n}\n.ns-light .icon_conn {\n\tcolor: #024f19;\n\tfont-size: 20mm;\n}\n.ns-light .icon_no_conn {\n\tcolor: red;\n\tfont-size: 20mm;\n}\n.ns-light .icon-done {\n\tcolor: #024f19;\n\tfont-size: 8mm;\n}\n.ns-light .icon-partially-done {\n\tcolor: #fca80c;\n\tfont-size: 8mm;\n}\n.ns-light .icon-not-done {\n\tcolor: red;\n\tfont-size: 8mm;\n}\n.ns-light .title {\n\ttext-align: center;\n}\n.ns-light .button_back {\n\tbackground-color: #405a70;\n\tcolor: white;\n}\n.ns-light .icon3 {\n\tfont-size: 40mm;\n\tbackground-color: white;\n}\n.ns-light .description {\n\tfont-weight: bold;\n}\n.ns-light .avatar_back {\n\tbackground-color: white;\n}\n.ns-light .text {\n\tcolor: green;\n}\n.ns-light .date {\n\tcolor: red;\n}\n.ns-light .DeleteMenuItem {\n\tcolor: white;\n}\n.ns-light .Caption {\n\tfont-size: 20mm;\n\tcolor: black;\n}\n.ns-light .button {\n\tcolor: greenyellow;\n\tfont-size: 20mm;\n}\n.ns-light .statusDone {\n\tcolor: #024f19;\n}\n.ns-light .statusNotDone {\n\tcolor: red;\n}\n.ns-light .statusPartlyDone {\n\tcolor: orange;\n}\n.ns-light .buttonLeft {\n\ttext-align: left;\n}\n.ns-light .buttonRight {\n\ttext-align: right;\n}\n.ns-light .font-icon-class {\n\tfont-size: 40;\n\tcolor: red;\n}\n.ns-light .Caption2 {\n\tcolor: black;\n}\n", "",{"version":3,"sources":["webpack://./build.definitions/Athena_PM_Mobility/Styles/Styles.light.css"],"names":[],"mappings":"AAAA;CACC,YAAY;CACZ,yBAAyB;CACzB,qBAAqB;AACtB;AACA;CACC,YAAY;CACZ,yBAAyB;CACzB,qBAAqB;AACtB;AACA;CACC,YAAY;CACZ,eAAe;AAChB;AACA;CACC,cAAc;CACd,eAAe;AAChB;AACA;CACC,UAAU;CACV,eAAe;AAChB;AACA;CACC,cAAc;CACd,cAAc;AACf;AACA;CACC,cAAc;CACd,cAAc;AACf;AACA;CACC,UAAU;CACV,cAAc;AACf;AACA;CACC,kBAAkB;AACnB;AACA;CACC,yBAAyB;CACzB,YAAY;AACb;AACA;CACC,eAAe;CACf,uBAAuB;AACxB;AACA;CACC,iBAAiB;AAClB;AACA;CACC,uBAAuB;AACxB;AACA;CACC,YAAY;AACb;AACA;CACC,UAAU;AACX;AACA;CACC,YAAY;AACb;AACA;CACC,eAAe;CACf,YAAY;AACb;AACA;CACC,kBAAkB;CAClB,eAAe;AAChB;AACA;CACC,cAAc;AACf;AACA;CACC,UAAU;AACX;AACA;CACC,aAAa;AACd;AACA;CACC,gBAAgB;AACjB;AACA;CACC,iBAAiB;AAClB;AACA;CACC,aAAa;CACb,UAAU;AACX;AACA;CACC,YAAY;AACb","sourcesContent":[".ns-light ActionBar {\n\tcolor: white;\n\tbackground-color: #405a70;\n\tbartintcolor: #405a70;\n}\n.ns-light ToolBar {\n\tcolor: white;\n\tbackground-color: #405a70;\n\tbartintcolor: #405a70;\n}\n.ns-light .icon {\n\tcolor: white;\n\tfont-size: 20mm;\n}\n.ns-light .icon_conn {\n\tcolor: #024f19;\n\tfont-size: 20mm;\n}\n.ns-light .icon_no_conn {\n\tcolor: red;\n\tfont-size: 20mm;\n}\n.ns-light .icon-done {\n\tcolor: #024f19;\n\tfont-size: 8mm;\n}\n.ns-light .icon-partially-done {\n\tcolor: #fca80c;\n\tfont-size: 8mm;\n}\n.ns-light .icon-not-done {\n\tcolor: red;\n\tfont-size: 8mm;\n}\n.ns-light .title {\n\ttext-align: center;\n}\n.ns-light .button_back {\n\tbackground-color: #405a70;\n\tcolor: white;\n}\n.ns-light .icon3 {\n\tfont-size: 40mm;\n\tbackground-color: white;\n}\n.ns-light .description {\n\tfont-weight: bold;\n}\n.ns-light .avatar_back {\n\tbackground-color: white;\n}\n.ns-light .text {\n\tcolor: green;\n}\n.ns-light .date {\n\tcolor: red;\n}\n.ns-light .DeleteMenuItem {\n\tcolor: white;\n}\n.ns-light .Caption {\n\tfont-size: 20mm;\n\tcolor: black;\n}\n.ns-light .button {\n\tcolor: greenyellow;\n\tfont-size: 20mm;\n}\n.ns-light .statusDone {\n\tcolor: #024f19;\n}\n.ns-light .statusNotDone {\n\tcolor: red;\n}\n.ns-light .statusPartlyDone {\n\tcolor: orange;\n}\n.ns-light .buttonLeft {\n\ttext-align: left;\n}\n.ns-light .buttonRight {\n\ttext-align: right;\n}\n.ns-light .font-icon-class {\n\tfont-size: 40;\n\tcolor: red;\n}\n.ns-light .Caption2 {\n\tcolor: black;\n}\n"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___;


/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Styles/Styles.light.nss":
/*!**********************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Styles/Styles.light.nss ***!
  \**********************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

// Imports
var ___CSS_LOADER_API_SOURCEMAP_IMPORT___ = __webpack_require__(/*! ../../../../../extbin/local/openvscode-server/extensions/mdk-vsc-wing-1.2302.0/tools/node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "../../extbin/local/openvscode-server/extensions/mdk-vsc-wing-1.2302.0/tools/node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
var ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../../../extbin/local/openvscode-server/extensions/mdk-vsc-wing-1.2302.0/tools/node_modules/css-loader/dist/runtime/api.js */ "../../extbin/local/openvscode-server/extensions/mdk-vsc-wing-1.2302.0/tools/node_modules/css-loader/dist/runtime/api.js");
var ___CSS_LOADER_EXPORT___ = ___CSS_LOADER_API_IMPORT___(___CSS_LOADER_API_SOURCEMAP_IMPORT___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, "ActionBar {\n\tfont-color: white;\n\tbackground-color: #405a70;\n\tbartintcolor: #405a70;\n}\nicon {\n\tfont-color: white;\n\tfont-size: 20mm;\n}\nicon_conn {\n\tfont-color: #024f19;\n\tfont-size: 20mm;\n}\nicon_no_conn {\n\tfont-color: red;\n\tfont-size: 20mm;\n}\nicon-done {\n\tfont-color: #024f19;\n\tfont-size: 8mm;\n}\nicon-partially-done {\n\tfont-color: #fca80c;\n\tfont-size: 8mm;\n}\nicon-not-done {\n\tfont-color: red;\n\tfont-size: 8mm;\n}\ntitle {\n\ttext-align: center;\n}\nbutton_back {\n\tbackground-color: #405a70;\n\tfont-color: white;\n}\nicon3 {\n\tfont-size: 40mm;\n\tbackground-color: white;\n}\ndescription {\n\tfont-weight: bold;\n}\navatar_back {\n\tbackground-color: white;\n}\ntext {\n\tfont-color: green;\n}\ndate {\n\tfont-color: red;\n}\nDeleteMenuItem {\n\tfont-color: white;\n}\nCaption {\n\tfont-size: 20mm;\n\tfont-color: black;\n}\nbutton {\n\tfont-color: greenyellow;\n\tfont-size: 20mm;\n}\nstatusDone {\n\tfont-color: #024f19;\n}\nstatusNotDone {\n\tfont-color: red;\n}\nstatusPartlyDone {\n\tfont-color: orange;\n}\nbuttonLeft {\n\ttext-align: left;\n}\nbuttonRight {\n\ttext-align: right;\n}\nfont-icon-class {\n\tfont-size: 40;\n\tfont-color: red;\n}\nCaption2 {\n\tfont-color: black;\n}\n", "",{"version":3,"sources":["webpack://./build.definitions/Athena_PM_Mobility/Styles/Styles.light.nss"],"names":[],"mappings":"AAAA;CACC,iBAAiB;CACjB,yBAAyB;CACzB,qBAAqB;AACtB;AACA;CACC,iBAAiB;CACjB,eAAe;AAChB;AACA;CACC,mBAAmB;CACnB,eAAe;AAChB;AACA;CACC,eAAe;CACf,eAAe;AAChB;AACA;CACC,mBAAmB;CACnB,cAAc;AACf;AACA;CACC,mBAAmB;CACnB,cAAc;AACf;AACA;CACC,eAAe;CACf,cAAc;AACf;AACA;CACC,kBAAkB;AACnB;AACA;CACC,yBAAyB;CACzB,iBAAiB;AAClB;AACA;CACC,eAAe;CACf,uBAAuB;AACxB;AACA;CACC,iBAAiB;AAClB;AACA;CACC,uBAAuB;AACxB;AACA;CACC,iBAAiB;AAClB;AACA;CACC,eAAe;AAChB;AACA;CACC,iBAAiB;AAClB;AACA;CACC,eAAe;CACf,iBAAiB;AAClB;AACA;CACC,uBAAuB;CACvB,eAAe;AAChB;AACA;CACC,mBAAmB;AACpB;AACA;CACC,eAAe;AAChB;AACA;CACC,kBAAkB;AACnB;AACA;CACC,gBAAgB;AACjB;AACA;CACC,iBAAiB;AAClB;AACA;CACC,aAAa;CACb,eAAe;AAChB;AACA;CACC,iBAAiB;AAClB","sourcesContent":["ActionBar {\n\tfont-color: white;\n\tbackground-color: #405a70;\n\tbartintcolor: #405a70;\n}\nicon {\n\tfont-color: white;\n\tfont-size: 20mm;\n}\nicon_conn {\n\tfont-color: #024f19;\n\tfont-size: 20mm;\n}\nicon_no_conn {\n\tfont-color: red;\n\tfont-size: 20mm;\n}\nicon-done {\n\tfont-color: #024f19;\n\tfont-size: 8mm;\n}\nicon-partially-done {\n\tfont-color: #fca80c;\n\tfont-size: 8mm;\n}\nicon-not-done {\n\tfont-color: red;\n\tfont-size: 8mm;\n}\ntitle {\n\ttext-align: center;\n}\nbutton_back {\n\tbackground-color: #405a70;\n\tfont-color: white;\n}\nicon3 {\n\tfont-size: 40mm;\n\tbackground-color: white;\n}\ndescription {\n\tfont-weight: bold;\n}\navatar_back {\n\tbackground-color: white;\n}\ntext {\n\tfont-color: green;\n}\ndate {\n\tfont-color: red;\n}\nDeleteMenuItem {\n\tfont-color: white;\n}\nCaption {\n\tfont-size: 20mm;\n\tfont-color: black;\n}\nbutton {\n\tfont-color: greenyellow;\n\tfont-size: 20mm;\n}\nstatusDone {\n\tfont-color: #024f19;\n}\nstatusNotDone {\n\tfont-color: red;\n}\nstatusPartlyDone {\n\tfont-color: orange;\n}\nbuttonLeft {\n\ttext-align: left;\n}\nbuttonRight {\n\ttext-align: right;\n}\nfont-icon-class {\n\tfont-size: 40;\n\tfont-color: red;\n}\nCaption2 {\n\tfont-color: black;\n}\n"],"sourceRoot":""}]);
// Exports
module.exports = ___CSS_LOADER_EXPORT___;


/***/ }),

/***/ "../../extbin/local/openvscode-server/extensions/mdk-vsc-wing-1.2302.0/tools/node_modules/css-loader/dist/runtime/api.js":
/*!*******************************************************************************************************************************!*\
  !*** ../../extbin/local/openvscode-server/extensions/mdk-vsc-wing-1.2302.0/tools/node_modules/css-loader/dist/runtime/api.js ***!
  \*******************************************************************************************************************************/
/***/ ((module) => {

"use strict";


/*
  MIT License http://www.opensource.org/licenses/mit-license.php
  Author Tobias Koppers @sokra
*/
// css base code, injected by the css-loader
// eslint-disable-next-line func-names
module.exports = function (cssWithMappingToString) {
  var list = []; // return the list of modules as css string

  list.toString = function toString() {
    return this.map(function (item) {
      var content = cssWithMappingToString(item);

      if (item[2]) {
        return "@media ".concat(item[2], " {").concat(content, "}");
      }

      return content;
    }).join("");
  }; // import a list of modules into the list
  // eslint-disable-next-line func-names


  list.i = function (modules, mediaQuery, dedupe) {
    if (typeof modules === "string") {
      // eslint-disable-next-line no-param-reassign
      modules = [[null, modules, ""]];
    }

    var alreadyImportedModules = {};

    if (dedupe) {
      for (var i = 0; i < this.length; i++) {
        // eslint-disable-next-line prefer-destructuring
        var id = this[i][0];

        if (id != null) {
          alreadyImportedModules[id] = true;
        }
      }
    }

    for (var _i = 0; _i < modules.length; _i++) {
      var item = [].concat(modules[_i]);

      if (dedupe && alreadyImportedModules[item[0]]) {
        // eslint-disable-next-line no-continue
        continue;
      }

      if (mediaQuery) {
        if (!item[2]) {
          item[2] = mediaQuery;
        } else {
          item[2] = "".concat(mediaQuery, " and ").concat(item[2]);
        }
      }

      list.push(item);
    }
  };

  return list;
};

/***/ }),

/***/ "../../extbin/local/openvscode-server/extensions/mdk-vsc-wing-1.2302.0/tools/node_modules/css-loader/dist/runtime/cssWithMappingToString.js":
/*!**************************************************************************************************************************************************!*\
  !*** ../../extbin/local/openvscode-server/extensions/mdk-vsc-wing-1.2302.0/tools/node_modules/css-loader/dist/runtime/cssWithMappingToString.js ***!
  \**************************************************************************************************************************************************/
/***/ ((module) => {

"use strict";


function _slicedToArray(arr, i) { return _arrayWithHoles(arr) || _iterableToArrayLimit(arr, i) || _unsupportedIterableToArray(arr, i) || _nonIterableRest(); }

function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }

function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }

function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) { arr2[i] = arr[i]; } return arr2; }

function _iterableToArrayLimit(arr, i) { if (typeof Symbol === "undefined" || !(Symbol.iterator in Object(arr))) return; var _arr = []; var _n = true; var _d = false; var _e = undefined; try { for (var _i = arr[Symbol.iterator](), _s; !(_n = (_s = _i.next()).done); _n = true) { _arr.push(_s.value); if (i && _arr.length === i) break; } } catch (err) { _d = true; _e = err; } finally { try { if (!_n && _i["return"] != null) _i["return"](); } finally { if (_d) throw _e; } } return _arr; }

function _arrayWithHoles(arr) { if (Array.isArray(arr)) return arr; }

module.exports = function cssWithMappingToString(item) {
  var _item = _slicedToArray(item, 4),
      content = _item[1],
      cssMapping = _item[3];

  if (typeof btoa === "function") {
    // eslint-disable-next-line no-undef
    var base64 = btoa(unescape(encodeURIComponent(JSON.stringify(cssMapping))));
    var data = "sourceMappingURL=data:application/json;charset=utf-8;base64,".concat(base64);
    var sourceMapping = "/*# ".concat(data, " */");
    var sourceURLs = cssMapping.sources.map(function (source) {
      return "/*# sourceURL=".concat(cssMapping.sourceRoot || "").concat(source, " */");
    });
    return [content].concat(sourceURLs).concat([sourceMapping]).join("\n");
  }

  return [content].join("\n");
};

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Pages/ErrorArchive/ErrorArchive_Detail.page":
/*!******************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Pages/ErrorArchive/ErrorArchive_Detail.page ***!
  \******************************************************************************************/
/***/ ((module) => {

module.exports = {"Controls":[{"_Type":"Control.Type.SectionedTable","_Name":"SectionedTable","Sections":[{"KeyAndValues":[{"Value":"{Message}","_Name":"KeyValue0","KeyName":"Error","Visible":true},{"Value":"{RequestBody}","_Name":"KeyValue1","KeyName":"Request Body","Visible":true},{"Value":"{RequestURL}","_Name":"KeyValue2","KeyName":"Request URL","Visible":true},{"Value":"{HTTPStatusCode}","_Name":"KeyValue3","KeyName":"HTTP Status Code","Visible":true},{"Value":"{RequestMethod}","_Name":"KeyValue4","KeyName":"Request Method","Visible":true}],"MaxItemCount":1,"_Type":"Section.Type.KeyValue","_Name":"SectionKeyValue0","Visible":true,"EmptySection":{"FooterVisible":false},"Layout":{"NumberOfColumns":1}}]}],"_Type":"Page","_Name":"ErrorArchive_Detail","Caption":"Details","PrefersLargeCaption":true}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Pages/ErrorArchive/ErrorArchive_List.page":
/*!****************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Pages/ErrorArchive/ErrorArchive_List.page ***!
  \****************************************************************************************/
/***/ ((module) => {

module.exports = {"Controls":[{"_Type":"Control.Type.SectionedTable","_Name":"SectionedTable0","Sections":[{"_Type":"Section.Type.ObjectTable","Target":{"Service":"/Athena_PM_Mobility/Services/PM_Mobility_Athena.service","EntitySet":"ErrorArchive"},"_Name":"SectionObjectTable0","Visible":true,"EmptySection":{"FooterVisible":false,"Caption":"No record found!"},"ObjectCell":{"ContextMenu":{"Items":[],"PerformFirstActionWithFullSwipe":true},"Title":"{HTTPStatusCode}","Subhead":"{RequestURL}","Footnote":"{Message}","StatusText":"{RequestMethod}","AvatarStack":{"ImageIsCircular":false},"PreserveIconStackSpacing":false,"AccessoryType":"none","OnPress":"/Athena_PM_Mobility/Actions/ErrorArchive/NavToErrorArchive_Detail.action","Selected":false},"DataPaging":{"ShowLoadingIndicator":false,"PageSize":50},"HighlightSelectedItem":false,"Selection":{"ExitOnLastDeselect":true,"LongPressToEnable":"None","Mode":"None"}}]}],"_Type":"Page","_Name":"ErrorArchive_List","Caption":"Error List","PrefersLargeCaption":true}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Pages/Main.page":
/*!**************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Pages/Main.page ***!
  \**************************************************************/
/***/ ((module) => {

module.exports = {"Controls":[{"_Type":"Control.Type.SectionedTable","_Name":"SectionedTable0","Sections":[{"_Type":"Section.Type.ObjectCardCollection","_Name":"SectionObjectCardCollection0","Visible":true,"EmptySection":{"FooterVisible":false},"Cards":[{"_Type":"Control.Type.ObjectCard","_Name":"ObjectCard1","Visible":true,"Title":"​🛠️​ $(L,'Operation_Selection_Tile')","DetailImageIsCircular":false,"OnPress":"/Athena_PM_Mobility/Rules/OperationSelectionVerifyConn.js","OverflowButtons":[],"PrimaryAction":{"Style":"","Title":"Primary","Visible":false},"SecondaryAction":{"Style":"","Title":"Secondary","Visible":false},"Styles":{"Title":"title"}},{"_Type":"Control.Type.ObjectCard","_Name":"ObjectCard0","Visible":true,"Title":"🧑‍🔧 $(L,'My_List_Tile')","DetailImageIsCircular":false,"OnPress":"/Athena_PM_Mobility/Actions/navToMyListTile.action","OverflowButtons":[],"PrimaryAction":{"Style":"","Title":"Primary","Visible":false},"SecondaryAction":{"Style":"","Title":"Secondary","Visible":false},"Styles":{"Title":"title"}}],"Layout":{"LayoutType":"Vertical"}}]}],"_Type":"Page","_Name":"Main","Caption":"$(L,'Main_title')","PrefersLargeCaption":false,"ActionBar":{"Items":[{"_Name":"ActionBarItem0","Caption":"","Icon":"sap-icon://log","Position":"Left","IsIconCircular":false,"Visible":true,"Style":"icon","OnPress":"/Athena_PM_Mobility/Actions/LogoutMessage.action"},{"_Name":"ActionBarItem1","Caption":"","Icon":"sap-icon://connected","Position":"Left","IsIconCircular":false,"Visible":true,"Style":"/Athena_PM_Mobility/Rules/ConnectivityStatus.js"},{"_Name":"ActionBarItem2","Caption":"","Icon":"sap-icon://synchronize","Position":"Right","IsIconCircular":false,"Visible":true,"Style":"icon","OnPress":"/Athena_PM_Mobility/Actions/Service/SyncStartedMessage.action"}],"_Name":"ActionBar1"}}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Pages/My_List_Tile/ConclusionTile.page":
/*!*************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Pages/My_List_Tile/ConclusionTile.page ***!
  \*************************************************************************************/
/***/ ((module) => {

module.exports = {"Controls":[{"_Type":"Control.Type.SectionedTable","_Name":"SectionedTable0","Sections":[{"Controls":[{"_Type":"Control.Type.FormCell.DatePicker","_Name":"FormCellDatePicker1","IsEditable":true,"IsVisible":true,"Caption":"$(L,'date_fin')","Mode":"Date"},{"_Type":"Control.Type.FormCell.DatePicker","_Name":"FormCellDatePicker0","IsEditable":true,"IsVisible":true,"Caption":"$(L,'Heure')","Mode":"Time"}],"Visible":true,"EmptySection":{"FooterVisible":false},"_Type":"Section.Type.FormCell","_Name":"SectionFormCell0"}]}],"_Type":"Page","_Name":"ConclusionTile","Caption":"$(L,'Conclusion_tile')","PrefersLargeCaption":true,"ActionBar":{"Items":[{"_Name":"ActionBarItem0","Caption":"","Icon":"sap-icon://connected","Position":"Left","IsIconCircular":false,"Visible":true,"Style":"/Athena_PM_Mobility/Rules/ConnectivityStatus.js"},{"_Name":"ActionBarItem2","Caption":"","Icon":"sap-icon://save","Position":"Right","IsIconCircular":false,"Visible":true,"Style":"icon"},{"_Name":"ActionBarItem1","Caption":"","Icon":"sap-icon://synchronize","Position":"Right","IsIconCircular":false,"Visible":true,"Style":"icon"}],"_Name":"ActionBar1"},"ToolBar":{"Items":[{"_Type":"Control.Type.ToolbarItem","_Name":"ToolbarItem0","Caption":"$(L,'Temporairement')","Enabled":true,"Visible":true,"Clickable":true,"Style":""},{"_Type":"Control.Type.ToolbarItem","_Name":"FlexibleSpace1","Enabled":true,"Visible":true,"Clickable":true,"SystemItem":"FlexibleSpace"},{"_Type":"Control.Type.ToolbarItem","_Name":"ToolbarItem1","Caption":"$(L,'Definitivement')","Enabled":true,"Visible":true,"Clickable":true,"Style":""}],"Visible":true}}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Pages/My_List_Tile/CorrectiveActionsTile.page":
/*!********************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Pages/My_List_Tile/CorrectiveActionsTile.page ***!
  \********************************************************************************************/
/***/ ((module) => {

module.exports = {"Controls":[{"_Type":"Control.Type.SectionedTable","_Name":"SectionedTable0","Sections":[{"Controls":[{"_Type":"Control.Type.FormCell.Note","_Name":"FormCellNote0","IsEditable":true,"IsVisible":true,"PlaceHolder":"Entrez le commentaire ici ...","Enabled":true},{"Value":false,"_Type":"Control.Type.FormCell.Switch","_Name":"FormCellSwitch0","IsEditable":true,"IsVisible":true,"Caption":"$(L,'Impact_Quality')","OnValueChange":"/Athena_PM_Mobility/Rules/My_List_Tile/CorrectiveSwitchAction.js"},{"_Type":"Control.Type.FormCell.Note","_Name":"FormCellNote1","IsEditable":false,"IsVisible":true,"PlaceHolder":"Entrer Plan d'Action ici ...","Enabled":true},{"_Type":"Control.Type.FormCell.SegmentedControl","_Name":"FormCellSegmentedControl0","IsEditable":true,"IsVisible":true,"Caption":"$(L,'Support')","OnValueChange":"/Athena_PM_Mobility/Rules/My_List_Tile/switchSegmentedCorrective.js","ApportionsSegmentWidthsByContent":false,"Segments":["$(L,'Avis')","$(L,'change_control')","$(L,'Anomalie')"]},{"_Type":"Control.Type.FormCell.SimpleProperty","_Name":"FormCellSimpleProperty0","IsEditable":false,"IsVisible":true,"Caption":"$(L,'N')","PlaceHolder":"PlaceHolder","Enabled":true}],"Header":{"_Name":"SectionHeader0","UseTopPadding":false,"Caption":"$(L,'List_plan')"},"Visible":true,"EmptySection":{"FooterVisible":false},"_Type":"Section.Type.FormCell","_Name":"SectionFormCell0"},{"Layout":{"LayoutType":"Vertical","HorizontalAlignment":"Leading"},"_Type":"Section.Type.ButtonTable","_Name":"SectionButtonTable0","Visible":true,"EmptySection":{"FooterVisible":false},"Buttons":[]}]}],"_Type":"Page","_Name":"CorrectiveActionsTile","Caption":"$(L,'CorrectiveActions')","PrefersLargeCaption":true,"ActionBar":{"Items":[{"_Name":"ActionBarItem0","Caption":"","Icon":"sap-icon://connected","Position":"Left","IsIconCircular":false,"Visible":true,"Style":"/Athena_PM_Mobility/Rules/ConnectivityStatus.js"},{"_Name":"ActionBarItem2","Caption":"","Icon":"sap-icon://save","Position":"Right","IsIconCircular":false,"Visible":true,"Style":"icon"},{"_Name":"ActionBarItem1","Caption":"","Icon":"sap-icon://synchronize","Position":"Right","IsIconCircular":false,"Visible":true,"Style":"icon","OnPress":"/Athena_PM_Mobility/Actions/Service/SyncStartedMessage.action"}],"_Name":"ActionBar1"}}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Pages/My_List_Tile/Detail.page":
/*!*****************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Pages/My_List_Tile/Detail.page ***!
  \*****************************************************************************/
/***/ ((module) => {

module.exports = {"Controls":[{"_Type":"Control.Type.SectionedTable","_Name":"SectionedTable0","Sections":[{"ObjectHeader":{"Subhead":"{Subhead} - {Description}","Description":"{Substatus}","StatusText":"{Status}","SubstatusText":"{Tag}","HeadlineText":"{Title} - {Footnote}","StatusPosition":"Stacked","StatusImagePosition":"Leading","SubstatusImagePosition":"Leading","Styles":{"SubstatusText":"/Athena_PM_Mobility/Rules/My_List_Tile/StyeStartDate.js"}},"_Type":"Section.Type.ObjectHeader","_Name":"SectionObjectHeader0","Visible":true},{"Controls":[{"_Type":"Control.Type.FormCell.SimpleProperty","_Name":"FormCellSimpleProperty0","IsEditable":true,"IsVisible":true,"Caption":"$(L,'intervenant')","KeyboardType":"Default","AlternateInput":"None","Enabled":true},{"Value":"/Athena_PM_Mobility/Rules/My_List_Tile/OuvertureSDate.js","_Type":"Control.Type.FormCell.DatePicker","_Name":"FormCellDatePicker2","IsEditable":true,"IsVisible":true,"Caption":"$(L,'Date_debut')","Mode":"Date"},{"Value":"/Athena_PM_Mobility/Rules/My_List_Tile/OuvertureSTime.js","_Type":"Control.Type.FormCell.DatePicker","_Name":"FormCellDatePicker3","IsEditable":true,"IsVisible":true,"Caption":"$(L,'Heure_debut')","Mode":"Time"}],"Header":{"_Name":"SectionHeader1","UseTopPadding":false,"Caption":"$(L,'Opening_tile')"},"Visible":true,"EmptySection":{"FooterVisible":false},"_Type":"Section.Type.FormCell","_Name":"SectionFormCell1"},{"_Type":"Section.Type.ObjectCardCollection","_Name":"SectionObjectCardCollection0","Visible":true,"EmptySection":{"FooterVisible":false},"Cards":[{"_Type":"Control.Type.ObjectCard","_Name":"ObjectCard0","Visible":true,"Title":"$(L,'Preventive_Actions_Tile')","Subhead":"{PStatus}","DetailImage":"/Athena_PM_Mobility/Rules/My_List_Tile/AlertIcon.js","DetailImageIsCircular":false,"OnPress":"/Athena_PM_Mobility/Actions/My_List_Tile/navToPreventiveActionsTile.action","OverflowButtons":"/Athena_PM_Mobility/Rules/My_List_Tile/OverflowButtonsData.js","PrimaryAction":{"Style":"","Title":"Primary","Visible":false},"SecondaryAction":{"Style":"","Title":"Secondary","Visible":false},"Styles":{"Subhead":"/Athena_PM_Mobility/Rules/My_List_Tile/StatusStyle.js"}},{"_Type":"Control.Type.ObjectCard","_Name":"ObjectCard4","Visible":true,"Title":"$(L,'Report_Tile')","Subhead":"$(L,'None')","DetailImageIsCircular":false,"OnPress":"/Athena_PM_Mobility/Actions/My_List_Tile/navToReportTile.action","OverflowButtons":[{"_Name":"ObjectCard4OverflowButtons0","Image":"sap-icon://accept","Style":"Normal","Title":"$(L,'None')","Visible":true}],"PrimaryAction":{"Style":"","Title":"Primary","Visible":false},"SecondaryAction":{"Style":"","Title":"Secondary","Visible":false}},{"_Type":"Control.Type.ObjectCard","_Name":"ObjectCard1","Visible":true,"Title":"$(L,'Time_tile')","Subhead":"Déclaré","DetailImageIsCircular":false,"OnPress":"/Athena_PM_Mobility/Actions/My_List_Tile/navToTileTile.action","OverflowButtons":[{"_Name":"ObjectCard1OverflowButtons0","Image":"","Style":"Normal","Title":"$(L,'Non_declared')","Visible":true}],"PrimaryAction":{"Style":"","Title":"Primary","Visible":false},"SecondaryAction":{"Style":"","Title":"Secondary","Visible":false},"Styles":{"Subhead":"statusDone"}}],"Layout":{"LayoutType":"Vertical"}},{"Controls":[{"Value":"/Athena_PM_Mobility/Rules/My_List_Tile/ConclusionEDate.js","_Type":"Control.Type.FormCell.DatePicker","_Name":"FormCellDatePicker1","IsEditable":true,"IsVisible":true,"Caption":"$(L,'date_fin')","Mode":"Date"},{"Value":"/Athena_PM_Mobility/Rules/My_List_Tile/OuvertureETime.js","_Type":"Control.Type.FormCell.DatePicker","_Name":"FormCellDatePicker0","IsEditable":true,"IsVisible":true,"Caption":"$(L,'Heure')","Mode":"Time"}],"Header":{"_Name":"SectionHeader0","UseTopPadding":false,"Caption":"$(L,'Conclusion_tile')"},"Visible":true,"EmptySection":{"FooterVisible":false},"_Type":"Section.Type.FormCell","_Name":"SectionFormCell0"}]}],"_Type":"Page","_Name":"Detail","Caption":"$(L,'Detail_tile') {Title}-{Subhead}","PrefersLargeCaption":false,"ActionBar":{"Items":[{"_Name":"ActionBarItem0","Caption":"","Icon":"sap-icon://connected","Position":"Left","IsIconCircular":false,"Visible":true,"Style":"/Athena_PM_Mobility/Rules/ConnectivityStatus.js"},{"_Name":"ActionBarItem2","Caption":"","Icon":"sap-icon://save","Position":"Right","IsIconCircular":false,"Visible":true,"Style":"icon","OnPress":"/Athena_PM_Mobility/Rules/My_List_Tile/SaveDetails.js"},{"_Name":"ActionBarItem1","Caption":"","Icon":"sap-icon://synchronize","Position":"Right","IsIconCircular":false,"Visible":true,"Style":"icon","OnPress":"/Athena_PM_Mobility/Actions/Service/SyncStartedMessage.action"}],"_Name":"ActionBar1"},"ToolBar":{"Items":[{"_Type":"Control.Type.ToolbarItem","_Name":"ToolbarItem0","Caption":"$(L,'Temporairement')","Enabled":true,"Visible":true,"Clickable":true,"Style":""},{"_Type":"Control.Type.ToolbarItem","_Name":"FlexibleSpace1","Enabled":true,"Visible":true,"Clickable":true,"SystemItem":"FlexibleSpace"},{"_Type":"Control.Type.ToolbarItem","_Name":"ToolbarItem1","Caption":"$(L,'Definitivement')","Enabled":true,"Visible":true,"Clickable":true,"Style":""}],"Visible":true}}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Pages/My_List_Tile/HeaderTile.page":
/*!*********************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Pages/My_List_Tile/HeaderTile.page ***!
  \*********************************************************************************/
/***/ ((module) => {

module.exports = {"Controls":[{"_Type":"Control.Type.SectionedTable","_Name":"SectionedTable0","Sections":[{"Controls":[{"_Type":"Control.Type.FormCell.SimpleProperty","_Name":"FormCellSimpleProperty0","IsEditable":true,"IsVisible":true,"Styles":{"Caption":"Caption2"},"Caption":"$(L,'intervenant')","KeyboardType":"Default","AlternateInput":"Barcode","Enabled":true},{"_Type":"Control.Type.FormCell.DatePicker","_Name":"FormCellDatePicker1","IsEditable":true,"IsVisible":true,"Caption":"$(L,'Date_debut')","Mode":"Date"},{"_Type":"Control.Type.FormCell.DatePicker","_Name":"FormCellDatePicker0","IsEditable":true,"IsVisible":true,"Caption":"$(L,'Heure_debut')","Mode":"Time"}],"Visible":true,"EmptySection":{"FooterVisible":false},"_Type":"Section.Type.FormCell","_Name":"SectionFormCell0"}]}],"_Type":"Page","_Name":"HeaderTile","Caption":"$(L,'Opening_tile')","PrefersLargeCaption":false,"ActionBar":{"Items":[{"_Name":"ActionBarItem0","Caption":"","Icon":"sap-icon://connected","Position":"Left","IsIconCircular":false,"Visible":true,"Style":"/Athena_PM_Mobility/Rules/ConnectivityStatus.js"},{"_Name":"ActionBarItem1","Caption":"","Icon":"sap-icon://save","Position":"Right","IsIconCircular":false,"Visible":true,"Style":"icon"},{"_Name":"ActionBarItem2","Caption":"","Icon":"sap-icon://synchronize","Position":"Right","IsIconCircular":false,"Visible":true,"Style":"icon","OnPress":"/Athena_PM_Mobility/Actions/Service/SyncStartedMessage.action"}],"_Name":"ActionBar1"}}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Pages/My_List_Tile/My_List.page":
/*!******************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Pages/My_List_Tile/My_List.page ***!
  \******************************************************************************/
/***/ ((module) => {

module.exports = {"Controls":[{"_Type":"Control.Type.SectionedTable","_Name":"SectionedTable0","Sections":[{"_Type":"Section.Type.ObjectTable","Target":{"Service":"/Athena_PM_Mobility/Services/PM_Mobility_Athena.service","EntitySet":"OperationSet"},"_Name":"SectionObjectTable0","Visible":true,"EmptySection":{"Caption":"$(L,'No_Op_Data')","FooterVisible":true,"Style":"EmptyKeyValueSectionCaption"},"ObjectCell":{"ContextMenu":{"Items":[],"PerformFirstActionWithFullSwipe":false,"TrailingItems":[]},"Title":"{OrderNum} - {OrderDesc}","Subhead":"{OpNum} - {OpDesc}","Footnote":"{OrderType}","Description":"{CodeFL}","DisplayDescriptionInMobile":true,"StatusText":"{WorkCenter}","PreserveIconStackSpacing":false,"AccessoryType":"disclosureIndicator","Tags":[],"AvatarStack":{"Avatars":[{"Image":"/Athena_PM_Mobility/Images/OIP.jpg","ImageText":""}],"ImageIsCircular":false,"ImageHasBorder":false},"AvatarGrid":{"Avatars":[],"ImageIsCircular":true},"OnPress":"/Athena_PM_Mobility/Actions/My_List_Tile/navToDetailPage.action","Styles":{"Description":"description","SubstatusText":"/Athena_PM_Mobility/Rules/My_List_Tile/StyeStartDate.js","AccessoryButtonIcon":"icon_conn"},"Selected":false},"Search":{"Enabled":true,"Placeholder":"$(L,'SearchHolder')"},"DataPaging":{"ShowLoadingIndicator":false,"LoadingIndicatorText":"Loading more items, please wait...","PageSize":8},"HighlightSelectedItem":true,"Selection":{"Mode":"None","LongPressToEnable":"None","ExitOnLastDeselect":false}}]}],"_Type":"Page","_Name":"My_List","Caption":"$(L,'My_List')","PrefersLargeCaption":false,"ActionBar":{"Items":[{"_Name":"ActionBarItem0","Caption":"","Icon":"sap-icon://connected","Position":"Left","IsIconCircular":false,"Visible":true,"Style":"/Athena_PM_Mobility/Rules/ConnectivityStatus.js"},{"_Name":"ActionBarItem2","Caption":"","Icon":"sap-icon://edit","Position":"Right","IsIconCircular":false,"Visible":true,"Style":"icon","OnPress":"/Athena_PM_Mobility/Rules/My_List_Tile/EditMultiSelectMode.js"},{"_Name":"ActionBarItem1","Caption":"","Icon":"sap-icon://synchronize","Position":"Right","IsIconCircular":false,"Visible":true,"Style":"icon"}],"_Name":"ActionBar1"},"ToolBar":{"Items":[{"_Type":"Control.Type.ToolbarItem","_Name":"ToolbarItem0","Caption":"$(L,'Unlock_Op')","Enabled":true,"Visible":true,"Clickable":true,"ItemType":"Normal","Style":"Caption","OnPress":"/Athena_PM_Mobility/Rules/My_List_Tile/UnlockOperations.js"},{"_Type":"Control.Type.ToolbarItem","_Name":"FlexibleSpace1","Enabled":true,"Visible":true,"Clickable":true,"SystemItem":"FlexibleSpace"},{"_Type":"Control.Type.ToolbarItem","_Name":"ToolbarItem1","Caption":" $(L,'Unlock_WO')","Enabled":true,"Visible":true,"Clickable":true,"ItemType":"Normal","Style":"Caption","OnPress":"/Athena_PM_Mobility/Rules/My_List_Tile/UnlockOperations.js"}],"Visible":true}}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Pages/My_List_Tile/PointMesureList.page":
/*!**************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Pages/My_List_Tile/PointMesureList.page ***!
  \**************************************************************************************/
/***/ ((module) => {

module.exports = {"Controls":[{"_Type":"Control.Type.SectionedTable","_Name":"SectionedTable0","Sections":[{"_Type":"Section.Type.ObjectTable","Target":"/Athena_PM_Mobility/Rules/My_List_Tile/Doc_mesure_Data.js","_Name":"SectionObjectTable0","Visible":true,"EmptySection":{"FooterVisible":false},"ObjectCell":{"ContextMenu":{"Items":[],"PerformFirstActionWithFullSwipe":true},"Title":"{FL}","Subhead":"{designation}","DisplayDescriptionInMobile":true,"DetailImageIsCircular":false,"PreserveIconStackSpacing":false,"AccessoryType":"disclosureIndicator","Tags":[],"AvatarStack":{"Avatars":[],"ImageIsCircular":true,"ImageHasBorder":false},"AvatarGrid":{"Avatars":[],"ImageIsCircular":true},"OnPress":"/Athena_PM_Mobility/Actions/My_List_Tile/navToReleveCreatePage.action","Selected":false},"DataPaging":{"ShowLoadingIndicator":false,"PageSize":50},"HighlightSelectedItem":false,"Selection":{"ExitOnLastDeselect":true,"LongPressToEnable":"None","Mode":"None"}}]}],"_Type":"Page","_Name":"PointMesureList","Caption":"Liste des points de mesure","PrefersLargeCaption":false,"ActionBar":{"Items":[{"_Name":"ActionBarItem0","Caption":"","Icon":"sap-icon://connected","Position":"Left","IsIconCircular":false,"Visible":true,"Style":"/Athena_PM_Mobility/Rules/ConnectivityStatus.js"},{"_Name":"ActionBarItem1","Caption":"","Icon":"sap-icon://synchronize","Position":"Right","IsIconCircular":false,"Visible":true,"Style":"icon"}],"_Name":"ActionBar1"}}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Pages/My_List_Tile/Pointage_create.page":
/*!**************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Pages/My_List_Tile/Pointage_create.page ***!
  \**************************************************************************************/
/***/ ((module) => {

module.exports = {"Controls":[{"_Type":"Control.Type.FormCellContainer","_Name":"FormCellContainer0","Sections":[{"Controls":[{"_Type":"Control.Type.FormCell.SimpleProperty","_Name":"FormCellSimpleProperty0","IsEditable":true,"IsVisible":true,"Caption":"$(L,'Matricule')","KeyboardType":"Number","AlternateInput":"Barcode","Enabled":true},{"_Type":"Control.Type.FormCell.SimpleProperty","_Name":"FormCellSimpleProperty2","IsEditable":true,"IsVisible":true,"Caption":"$(L,'Nom')","KeyboardType":"Default","Enabled":true},{"_Type":"Control.Type.FormCell.SimpleProperty","_Name":"FormCellSimpleProperty4","IsEditable":true,"IsVisible":true,"Caption":"$(L,'travail_realise')","KeyboardType":"Default","Enabled":true},{"Value":"H","_Type":"Control.Type.FormCell.SimpleProperty","_Name":"FormCellSimpleProperty3","IsEditable":false,"IsVisible":true,"Caption":"$(L,'unit')","Enabled":true},{"_Type":"Control.Type.FormCell.DatePicker","_Name":"FormCellDatePicker0","IsEditable":true,"IsVisible":true,"Caption":"$(L,'Date')","Mode":"Date"}],"Visible":true}]}],"_Type":"Page","_Name":"Pointage_create","Caption":"$(L,'Ajout_pointage')","ActionBar":{"Items":[{"_Name":"ActionBarItem0","Caption":"","Icon":"sap-icon://connected","Position":"Left","IsIconCircular":false,"Visible":true,"Style":"/Athena_PM_Mobility/Rules/ConnectivityStatus.js"},{"_Name":"ActionBarItem1","Caption":"","Icon":"sap-icon://synchronize","Position":"Right","IsIconCircular":false,"Visible":true,"Style":"icon"}],"_Name":"ActionBar1"},"ToolBar":{"Items":[{"_Type":"Control.Type.ToolbarItem","_Name":"ToolbarItem0","Caption":"$(L,'cancel')","Enabled":true,"Visible":true,"Clickable":true,"Style":"","OnPress":"/Athena_PM_Mobility/Actions/ClosePage.action"},{"_Type":"Control.Type.ToolbarItem","_Name":"FlexibleSpace1","Enabled":true,"Visible":true,"Clickable":true,"SystemItem":"FlexibleSpace"},{"_Type":"Control.Type.ToolbarItem","_Name":"ToolbarItem1","Caption":"$(L,'save')","Enabled":true,"Visible":true,"Clickable":true,"Style":"","OnPress":"/Athena_PM_Mobility/Rules/My_List_Tile/CreatePointage.js"}],"Visible":true}}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Pages/My_List_Tile/PreventiveActionsTile.page":
/*!********************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Pages/My_List_Tile/PreventiveActionsTile.page ***!
  \********************************************************************************************/
/***/ ((module) => {

module.exports = {"Controls":[{"_Type":"Control.Type.SectionedTable","_Name":"SectionedTable0","Sections":[{"Controls":[{"_Type":"Control.Type.FormCell.SegmentedControl","_Name":"FormCellSegmentedControl0","IsEditable":true,"IsVisible":true,"Caption":"Statut","ApportionsSegmentWidthsByContent":false,"Segments":["$(L,'Done')","$(L,'Partly_done')","$(L,'Not_Done')"]}],"Visible":true,"EmptySection":{"FooterVisible":false},"_Type":"Section.Type.FormCell","_Name":"SectionFormCell0"},{"Header":{"_Name":"SectionHeader1","UseTopPadding":false,"Caption":"$(L,'doc_title')"},"Footer":{"_Name":"SectionFooter1","Caption":"$(L,'Saisir_mesure')","FooterStyle":"attribute","Visible":true,"OnPress":"/Athena_PM_Mobility/Actions/My_List_Tile/naToPointMesureList.action","UseBottomPadding":false},"_Type":"Section.Type.ObjectTable","Target":"/Athena_PM_Mobility/Rules/My_List_Tile/Sous_OP_Data.js","_Name":"SectionObjectTable1","Visible":true,"EmptySection":{"FooterVisible":false},"ObjectCell":{"ContextMenu":{"Items":[],"PerformFirstActionWithFullSwipe":true},"Title":"{ActionNum} - {ActionDesc}","Description":"{repere}","DisplayDescriptionInMobile":true,"PreserveIconStackSpacing":false,"AccessoryType":"none","AccessoryButtonIcon":"/Athena_PM_Mobility/Images/done.png","Tags":[{"Color":"Grey","Text":"{Casier}"}],"AvatarStack":{"Avatars":[],"ImageIsCircular":true,"ImageHasBorder":false},"AvatarGrid":{"Avatars":[],"ImageIsCircular":true},"OnPress":"/Athena_PM_Mobility/Rules/My_List_Tile/SaisirPointMesure.js","OnAccessoryButtonPress":"/Athena_PM_Mobility/Rules/My_List_Tile/OnPressStatusIcon.js","Selected":false},"DataPaging":{"ShowLoadingIndicator":false,"PageSize":50},"HighlightSelectedItem":false,"Selection":{"ExitOnLastDeselect":true,"LongPressToEnable":"None","Mode":"None"}},{"Header":{"_Name":"SectionHeader0","UseTopPadding":false,"Caption":"$(L,'material_table_title')"},"_Type":"Section.Type.ObjectTable","Target":"/Athena_PM_Mobility/Rules/My_List_Tile/MaterialData.js","_Name":"SectionObjectTable0","Visible":true,"EmptySection":{"FooterVisible":false},"ObjectCell":{"ContextMenu":{"Items":[],"PerformFirstActionWithFullSwipe":true},"Title":"{Article}","Subhead":"{designation}","Description":"{res}","DisplayDescriptionInMobile":true,"StatusText":"{cons} {Unit}","PreserveIconStackSpacing":false,"AccessoryType":"none","Tags":[],"AvatarStack":{"Avatars":[],"ImageIsCircular":true,"ImageHasBorder":false},"AvatarGrid":{"Avatars":[],"GridMax":1,"ImageIsCircular":true},"Selected":false},"DataPaging":{"ShowLoadingIndicator":false,"PageSize":50},"HighlightSelectedItem":false,"Selection":{"ExitOnLastDeselect":true,"LongPressToEnable":"None","Mode":"None"}},{"Controls":[{"Header":{"_Name":"SectionHeader3","UseTopPadding":false,"Caption":"$(L,'material_table_title')"},"_Type":"Control.Type.FormCell.Note","_Name":"FormCellNote1","IsEditable":true,"IsVisible":true,"PlaceHolder":"Entrez le commentaire ici ...","Enabled":true},{"Value":true,"_Type":"Control.Type.FormCell.Switch","_Name":"FormCellSwitch0","IsEditable":true,"IsVisible":true,"Caption":"$(L,'Impact_Quality')","OnValueChange":"/Athena_PM_Mobility/Rules/My_List_Tile/PreventiveSwitchAction.js"},{"_Type":"Control.Type.FormCell.Note","_Name":"FormCellNote0","IsEditable":true,"IsVisible":true,"PlaceHolder":"Entrer Plan d'Action ici ...","Enabled":true},{"_Type":"Control.Type.FormCell.SegmentedControl","_Name":"FormCellSegmentedControl1","IsEditable":true,"IsVisible":true,"Caption":"$(L,'Support')","OnValueChange":"/Athena_PM_Mobility/Rules/My_List_Tile/switchSegmentedPreventive.js","ApportionsSegmentWidthsByContent":false,"Segments":["$(L,'Avis')","$(L,'change_control')","$(L,'Anomalie')"]},{"_Type":"Control.Type.FormCell.SimpleProperty","_Name":"FormCellSimpleProperty0","IsEditable":false,"IsVisible":true,"Caption":"$(L,'N')","KeyboardType":"Number","AlternateInput":"Barcode","Enabled":true}],"Header":{"_Name":"SectionHeader2","UseTopPadding":false,"Caption":"$(L,'Comment_Note')"},"Visible":true,"EmptySection":{"FooterVisible":false},"_Type":"Section.Type.FormCell","_Name":"SectionFormCell1"}]}],"_Type":"Page","_Name":"PreventiveActionsTile","Caption":"$(L,'Preventive_Actions_Tile')","PrefersLargeCaption":true,"ActionBar":{"Items":[{"_Name":"ActionBarItem0","Caption":"","Icon":"sap-icon://connected","Position":"Left","IsIconCircular":false,"Visible":true,"Style":"/Athena_PM_Mobility/Rules/ConnectivityStatus.js"},{"_Name":"ActionBarItem2","Caption":"","Icon":"sap-icon://save","Position":"Right","IsIconCircular":false,"Visible":true,"Style":"icon","OnPress":"/Athena_PM_Mobility/Rules/My_List_Tile/Pre_Actions_Save.js"},{"_Name":"ActionBarItem1","Caption":"","Icon":"sap-icon://synchronize","Position":"Right","IsIconCircular":false,"Visible":true,"OnPress":"/Athena_PM_Mobility/Actions/Service/SyncStartedMessage.action"}],"_Name":"ActionBar1"}}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Pages/My_List_Tile/Releve_create.page":
/*!************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Pages/My_List_Tile/Releve_create.page ***!
  \************************************************************************************/
/***/ ((module) => {

module.exports = {"Controls":[{"_Type":"Control.Type.FormCellContainer","_Name":"FormCellContainer0","Sections":[{"Controls":[{"Value":"L1000B-L741-CVBLOC1-AEAUDPN","_Type":"Control.Type.FormCell.SimpleProperty","_Name":"FormCellSimpleProperty0","IsEditable":false,"IsVisible":true,"Caption":"$(L,'FunLoc')","Enabled":true},{"Value":"Temperature FL","_Type":"Control.Type.FormCell.SimpleProperty","_Name":"FormCellSimpleProperty2","IsEditable":false,"IsVisible":true,"Caption":"Point de mesure","Enabled":true},{"_Type":"Control.Type.FormCell.SimpleProperty","_Name":"FormCellSimpleProperty4","IsEditable":true,"IsVisible":true,"Caption":"$(L,'Mesure')","KeyboardType":"Number","Enabled":true},{"Value":"C°","_Type":"Control.Type.FormCell.SimpleProperty","_Name":"FormCellSimpleProperty1","IsEditable":false,"IsVisible":true,"Caption":"$(L,'unite')","Enabled":true}],"Visible":true}]}],"_Type":"Page","_Name":"Releve_create","Caption":"$(L,'Saisir_mesure')","ActionBar":{"Items":[{"_Name":"ActionBarItem0","Caption":"","Icon":"sap-icon://connected","Position":"Left","IsIconCircular":false,"Visible":true,"Style":"/Athena_PM_Mobility/Rules/ConnectivityStatus.js"},{"_Name":"ActionBarItem1","Caption":"","Icon":"sap-icon://synchronize","Position":"Right","IsIconCircular":false,"Visible":true,"Style":"icon","OnPress":"/Athena_PM_Mobility/Actions/Service/SyncStartedMessage.action"}],"_Name":"ActionBar1"},"ToolBar":{"Items":[{"_Type":"Control.Type.ToolbarItem","_Name":"ToolbarItem0","Caption":"$(L,'cancel')","Enabled":true,"Visible":true,"Clickable":true,"Style":"","OnPress":"/Athena_PM_Mobility/Actions/ClosePage.action"},{"_Type":"Control.Type.ToolbarItem","_Name":"FlexibleSpace1","Enabled":true,"Visible":true,"Clickable":true,"SystemItem":"FlexibleSpace"},{"_Type":"Control.Type.ToolbarItem","_Name":"ToolbarItem1","Caption":"$(L,'save')","Enabled":true,"Visible":true,"Clickable":true,"Style":"","OnPress":"/Athena_PM_Mobility/Rules/My_List_Tile/Create_releve.js"}],"Visible":true}}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Pages/My_List_Tile/Report_Tile.page":
/*!**********************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Pages/My_List_Tile/Report_Tile.page ***!
  \**********************************************************************************/
/***/ ((module) => {

module.exports = {"Controls":[{"_Type":"Control.Type.FormCellContainer","_Name":"FormCellContainer0","Sections":[{"Controls":[{"Value":false,"_Type":"Control.Type.FormCell.Switch","_Name":"FormCellSwitch0","IsEditable":true,"IsVisible":true,"Caption":"$(L,'None')"},{"_Type":"Control.Type.FormCell.Note","_Name":"FormCellNote0","IsEditable":true,"IsVisible":true,"PlaceHolder":"$(L,'Report_Note')","Enabled":true}],"Visible":true}]}],"_Type":"Page","_Name":"Report_Tile","Caption":"$(L,'Report_Tile')","ActionBar":{"Items":[{"_Name":"ActionBarItem0","Caption":"","Icon":"sap-icon://connected","Position":"Left","IsIconCircular":false,"Visible":true,"Style":"/Athena_PM_Mobility/Rules/ConnectivityStatus.js"},{"_Name":"ActionBarItem2","Caption":"","Icon":"sap-icon://save","Position":"Right","IsIconCircular":false,"Visible":true,"OnPress":"/Athena_PM_Mobility/Rules/My_List_Tile/Save_Report.js"},{"_Name":"ActionBarItem1","Caption":"","Icon":"sap-icon://synchronize","Position":"Right","IsIconCircular":false,"Visible":true,"Style":"icon","OnPress":"/Athena_PM_Mobility/Actions/Service/SyncStartedMessage.action"}],"_Name":"ActionBar1"}}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Pages/My_List_Tile/ShowDocMesList.page":
/*!*************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Pages/My_List_Tile/ShowDocMesList.page ***!
  \*************************************************************************************/
/***/ ((module) => {

module.exports = {"Controls":[{"_Type":"Control.Type.SectionedTable","_Name":"SectionedTable0","Sections":[{"_Type":"Section.Type.ObjectTable","Target":"/Athena_PM_Mobility/Rules/My_List_Tile/Doc_mesure_Data.js","_Name":"SectionObjectTable1","Visible":true,"EmptySection":{"FooterVisible":false},"ObjectCell":{"ContextMenu":{"Items":[],"PerformFirstActionWithFullSwipe":true},"Title":"{FL}","Subhead":"{repere}","Footnote":"{valeur}","Description":"{designation}","DisplayDescriptionInMobile":true,"StatusText":"{Mesure} - {Unit}","PreserveIconStackSpacing":false,"AccessoryType":"none","Tags":[{"Color":"Grey","Text":"{libelle}"}],"AvatarStack":{"Avatars":[],"ImageIsCircular":true,"ImageHasBorder":false},"AvatarGrid":{"Avatars":[],"ImageIsCircular":true},"Selected":false},"DataPaging":{"ShowLoadingIndicator":false,"PageSize":50},"HighlightSelectedItem":false,"Selection":{"Mode":"None","LongPressToEnable":"None","ExitOnLastDeselect":false}}]}],"_Type":"Page","_Name":"ShowDocMesList","Caption":"$(L,'doc_title')","PrefersLargeCaption":true,"ActionBar":{"Items":[{"_Name":"ActionBarItem0","Caption":"","Icon":"sap-icon://connected","Position":"Left","IsIconCircular":false,"Visible":true,"Style":"/Athena_PM_Mobility/Rules/ConnectivityStatus.js"},{"_Name":"ActionBarItem1","Caption":"","Icon":"sap-icon://synchronize","Position":"Right","IsIconCircular":false,"Visible":true,"Style":"icon","OnPress":"/Athena_PM_Mobility/Actions/Service/SyncStartedMessage.action"}],"_Name":"ActionBar1"},"ToolBar":{"Items":[{"_Type":"Control.Type.ToolbarItem","_Name":"ToolbarItem0","Caption":"$(L,'Saisir_mesure')","Enabled":true,"Visible":true,"Clickable":true,"Style":"","OnPress":"/Athena_PM_Mobility/Actions/My_List_Tile/navToReleveCreatePage.action"}],"Visible":true}}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Pages/My_List_Tile/ShowPointageList.page":
/*!***************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Pages/My_List_Tile/ShowPointageList.page ***!
  \***************************************************************************************/
/***/ ((module) => {

module.exports = {"Controls":[{"_Type":"Control.Type.SectionedTable","_Name":"SectionedTable0","Sections":[{"_Type":"Section.Type.ObjectTable","Target":"/Athena_PM_Mobility/Rules/My_List_Tile/TimeTileData.js","_Name":"SectionObjectTable0","Visible":true,"EmptySection":{"Caption":"$(L,'No_data_found')","FooterVisible":true},"ObjectCell":{"ContextMenu":{"Items":[],"PerformFirstActionWithFullSwipe":true},"Title":"{Matricule} - {Non_Salarie}","DisplayDescriptionInMobile":false,"StatusText":"{travail_realise} {Unit}","PreserveIconStackSpacing":false,"AccessoryType":"none","Tags":[{"Color":"Grey","Text":"{Date}"}],"AvatarStack":{"Avatars":[],"ImageIsCircular":true,"ImageHasBorder":false},"AvatarGrid":{"Avatars":[],"ImageIsCircular":true},"Selected":false},"DataPaging":{"ShowLoadingIndicator":false,"PageSize":50},"HighlightSelectedItem":false,"Selection":{"Mode":"None","LongPressToEnable":"None","ExitOnLastDeselect":false}}]}],"_Type":"Page","_Name":"ShowPointageList","Caption":"$(L,'Pointage')","PrefersLargeCaption":false,"ActionBar":{"Items":[{"_Name":"ActionBarItem0","Caption":"","Icon":"sap-icon://connected","Position":"Left","IsIconCircular":false,"Visible":true,"Style":"/Athena_PM_Mobility/Rules/ConnectivityStatus.js"},{"_Name":"ActionBarItem1","Caption":"","Icon":"sap-icon://synchronize","Position":"Right","IsIconCircular":false,"Visible":true,"Style":"icon"}],"_Name":"ActionBar1"},"ToolBar":{"Items":[{"_Type":"Control.Type.ToolbarItem","_Name":"ToolbarItem0","Caption":"$(L,'Ajout_pointage')","Enabled":true,"Visible":true,"Clickable":true,"Style":"","OnPress":"/Athena_PM_Mobility/Actions/My_List_Tile/navToPointageCreatePage.action"}],"Visible":true}}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Pages/My_List_Tile/TimeTile.page":
/*!*******************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Pages/My_List_Tile/TimeTile.page ***!
  \*******************************************************************************/
/***/ ((module) => {

module.exports = {"Controls":[{"_Type":"Control.Type.SectionedTable","_Name":"SectionedTable0","Sections":[{"Controls":[{"Value":false,"_Type":"Control.Type.FormCell.Switch","_Name":"FormCellSwitch0","IsEditable":true,"IsVisible":true,"Caption":"$(L,'Non_declared')"}],"Visible":true,"EmptySection":{"FooterVisible":false},"_Type":"Section.Type.FormCell","_Name":"SectionFormCell0"},{"KeyAndValues":[{"LinkColor":"Caption","Value":"6","_Name":"KeyValue0","KeyName":"$(L,'sum_time')","Visible":true}],"MaxItemCount":1,"_Type":"Section.Type.KeyValue","_Name":"SectionKeyValue0","Visible":true,"EmptySection":{"FooterVisible":false},"Layout":{"NumberOfColumns":1}},{"Header":{"_Name":"SectionHeader0","UseTopPadding":false,"Caption":"$(L,'Pointage')"},"_Type":"Section.Type.ObjectTable","Target":"/Athena_PM_Mobility/Rules/My_List_Tile/TimeTileData.js","_Name":"SectionObjectTable0","Visible":true,"EmptySection":{"Caption":"$(L,'No_data_found')","FooterVisible":true},"ObjectCell":{"ContextMenu":{"Items":[],"PerformFirstActionWithFullSwipe":true},"Title":"{Matricule} - {Non_Salarie}","DisplayDescriptionInMobile":false,"StatusText":"{travail_realise} {Unit}","PreserveIconStackSpacing":false,"AccessoryType":"none","Tags":[{"Color":"Grey","Text":"{Date}"}],"AvatarStack":{"Avatars":[],"ImageIsCircular":true,"ImageHasBorder":false},"AvatarGrid":{"Avatars":[],"ImageIsCircular":true},"Selected":false},"DataPaging":{"ShowLoadingIndicator":false,"PageSize":50},"HighlightSelectedItem":false,"Selection":{"ExitOnLastDeselect":true,"LongPressToEnable":"None","Mode":"None"}}]}],"_Type":"Page","_Name":"TimeTile","Caption":"$(L,'Time_tile')","PrefersLargeCaption":false,"ActionBar":{"Items":[{"_Name":"ActionBarItem0","Caption":"","Icon":"sap-icon://connected","Position":"Left","IsIconCircular":false,"Visible":true,"Style":"/Athena_PM_Mobility/Rules/ConnectivityStatus.js"},{"_Name":"ActionBarItem2","Caption":"","Icon":"sap-icon://save","Position":"Right","IsIconCircular":false,"Visible":true,"Style":"icon","OnPress":"/Athena_PM_Mobility/Rules/My_List_Tile/Save_Time.js"},{"_Name":"ActionBarItem1","Caption":"","Icon":"sap-icon://synchronize","Position":"Right","IsIconCircular":false,"Visible":true,"Style":"icon","OnPress":"/Athena_PM_Mobility/Actions/Service/SyncStartedMessage.action"}],"_Name":"ActionBar1"},"ToolBar":{"Items":[{"_Type":"Control.Type.ToolbarItem","_Name":"ToolbarItem0","Caption":"$(L,'Ajout_pointage')","Enabled":true,"Visible":true,"Clickable":true,"Style":"","OnPress":"/Athena_PM_Mobility/Actions/My_List_Tile/navToPointageCreatePage.action"}],"Visible":true}}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Pages/Operation_Selection_Tile/Filters.page":
/*!******************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Pages/Operation_Selection_Tile/Filters.page ***!
  \******************************************************************************************/
/***/ ((module) => {

module.exports = {"Controls":[{"_Type":"Control.Type.FormCellContainer","_Name":"FormCellContainer0","Sections":[{"Controls":[{"validationProperties":{"SeparatorIsHidden":false},"_Type":"Control.Type.FormCell.ListPicker","_Name":"FormCellListPicker0","IsEditable":true,"IsVisible":true,"Styles":{"Caption":"Caption"},"AllowMultipleSelection":true,"AllowEmptySelection":true,"Caption":"$(L,'OrderType')","DataPaging":{"ShowLoadingIndicator":true,"LoadingIndicatorText":"$(L,'LoadingIndicator')","PageSize":10},"PickerPrompt":"$(L,'PickerPrompt')","IsSelectedSectionEnabled":true,"AllowDefaultValueIfOneItem":false,"Search":{"Enabled":true,"Placeholder":"$(L,'SearchHolder')"},"PickerItems":"/Athena_PM_Mobility/Rules/Operation_Selection_Tile/OrderTypeData.js"},{"_Type":"Control.Type.FormCell.ListPicker","_Name":"FormCellListPicker1","IsEditable":true,"IsVisible":true,"Styles":{"Caption":"Caption"},"AllowMultipleSelection":true,"AllowEmptySelection":true,"Caption":"$(L,'OrderNum')","DataPaging":{"ShowLoadingIndicator":true,"LoadingIndicatorText":"$(L,'LoadingIndicator')","PageSize":10},"PickerPrompt":"$(L,'PickerPrompt')","IsSelectedSectionEnabled":true,"AllowDefaultValueIfOneItem":false,"Search":{"Enabled":true,"Placeholder":"$(L,'SearchHolder')","BarcodeScanner":true},"PickerItems":"/Athena_PM_Mobility/Rules/Operation_Selection_Tile/OrderNumData.js"},{"validationProperties":{"SeparatorIsHidden":true,"ValidationViewIsHidden":true},"_Type":"Control.Type.FormCell.ListPicker","_Name":"FormCellListPicker3","IsEditable":true,"IsVisible":true,"Styles":{"Caption":"Caption"},"AllowMultipleSelection":true,"AllowEmptySelection":false,"Caption":"$(L,'PlannerGroup')","DataPaging":{"ShowLoadingIndicator":true,"LoadingIndicatorText":"$(L,'LoadingIndicator')","PageSize":10},"PickerPrompt":"$(L,'PickerPrompt')","IsSelectedSectionEnabled":true,"AllowDefaultValueIfOneItem":false,"Search":{"Enabled":true,"Placeholder":"$(L,'SearchHolder')"},"PickerItems":"/Athena_PM_Mobility/Rules/Operation_Selection_Tile/PlannerGroupData.js"},{"_Type":"Control.Type.FormCell.ListPicker","_Name":"FormCellListPicker2","IsEditable":true,"IsVisible":true,"Styles":{"Caption":"Caption"},"AllowMultipleSelection":true,"AllowEmptySelection":true,"Caption":"$(L,'FunLoc')","DataPaging":{"ShowLoadingIndicator":true,"LoadingIndicatorText":"$(L,'LoadingIndicator')","PageSize":10},"PickerPrompt":"$(L,'PickerPrompt')","IsSelectedSectionEnabled":true,"AllowDefaultValueIfOneItem":false,"Search":{"Enabled":true,"Placeholder":"$(L,'SearchHolder')"},"PickerItems":"/Athena_PM_Mobility/Rules/Operation_Selection_Tile/FunLocationData.js"},{"_Type":"Control.Type.FormCell.ListPicker","_Name":"FormCellListPicker4","IsEditable":true,"IsVisible":true,"Styles":{"Caption":"Caption"},"AllowMultipleSelection":true,"AllowEmptySelection":true,"Caption":"$(L,'PostResponsable')","DataPaging":{"ShowLoadingIndicator":false,"PageSize":50},"PickerPrompt":"$(L,'PickerPrompt')","IsSelectedSectionEnabled":true,"AllowDefaultValueIfOneItem":false,"Search":{"Enabled":true,"Placeholder":"$(L,'SearchHolder')"},"PickerItems":"/Athena_PM_Mobility/Rules/Operation_Selection_Tile/PostResponsableData.js"},{"Value":"/Athena_PM_Mobility/Rules/My_List_Tile/SetValueDateFrom.js","_Type":"Control.Type.FormCell.DatePicker","_Name":"FormCellDatePicker0","IsEditable":true,"IsVisible":true,"Styles":{"Caption":"Caption"},"Caption":"$(L,'Apartir')","Mode":"Date"},{"Value":"/Athena_PM_Mobility/Rules/My_List_Tile/SetValueDateTo.js","_Type":"Control.Type.FormCell.DatePicker","_Name":"FormCellDatePicker1","IsEditable":true,"IsVisible":true,"Styles":{"Caption":"Caption"},"Caption":"$(L,'jusqua')","Mode":"Date"}],"Visible":true}]}],"_Type":"Page","_Name":"Filters","Caption":"$(L,'Filter_page')","ActionBar":{"Items":[{"_Name":"ActionBarItem0","Caption":"","Icon":"sap-icon://connected","Position":"Left","IsIconCircular":false,"Visible":true,"Style":"/Athena_PM_Mobility/Rules/ConnectivityStatus.js"},{"_Name":"ActionBarItem1","Caption":"","Icon":"sap-icon://synchronize","Position":"Right","IsIconCircular":false,"Visible":true,"Style":"icon"}],"_Name":"ActionBar1"},"ToolBar":{"Items":[{"Position":"Left","_Type":"Control.Type.ToolbarItem","_Name":"ToolbarItem0","Caption":"$(L,'FilterButton')","Enabled":true,"Visible":true,"Clickable":true,"ItemType":"Normal","Style":"button","OnPress":"/Athena_PM_Mobility/Rules/Operation_Selection_Tile/Gr_Planner_Validation.js"}],"Visible":true}}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Pages/Operation_Selection_Tile/SelectionOperations.page":
/*!******************************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Pages/Operation_Selection_Tile/SelectionOperations.page ***!
  \******************************************************************************************************/
/***/ ((module) => {

module.exports = {"Controls":[{"_Type":"Control.Type.SectionedTable","_Name":"SectionedTable0","Sections":[{"_Type":"Section.Type.ObjectTable","Target":{"Service":"/Athena_PM_Mobility/Services/PM_Mobility_Athena.service","EntitySet":"OperationSet"},"_Name":"SectionObjectTable0","Visible":true,"EmptySection":{"Caption":"Aucune opération trouvée","FooterVisible":true,"Style":"EmptyKeyValueSectionCaption"},"ObjectCell":{"ContextMenu":{"Items":[],"PerformFirstActionWithFullSwipe":true},"Title":"{OrderNum} - {OrderDesc}","Subhead":"{OpNum} - {OpDesc}","Footnote":"{OrderType}","Description":"{CodeFL}","DisplayDescriptionInMobile":true,"StatusText":"{WorkCenter}","SubstatusText":"{SDateFrom}","PreserveIconStackSpacing":false,"AccessoryType":"none","Tags":[],"AvatarStack":{"Avatars":[{"Image":"/Athena_PM_Mobility/Images/OIP.jpg","ImageText":"⚙️","Style":"icon3"}],"ImageIsCircular":true,"ImageHasBorder":false,"OverflowToGrid":{"Enabled":false,"ImageIsCircular":false}},"AvatarGrid":{"Avatars":[],"ImageIsCircular":true},"Styles":{"SubstatusText":"/Athena_PM_Mobility/Rules/Operation_Selection_Tile/StyleStartDate.js","Icons":"avatar_back"},"Selected":false},"Search":{"Enabled":true,"Placeholder":"$(L,'SearchHolder')"},"DataPaging":{"ShowLoadingIndicator":false,"LoadingIndicatorText":""},"HighlightSelectedItem":false,"Selection":{"Mode":"Multiple","LongPressToEnable":"None","ExitOnLastDeselect":false}}]}],"_Type":"Page","_Name":"SelectionOperations","Caption":"$(L,'Operation_list')","PrefersLargeCaption":true,"ActionBar":{"Items":[{"_Name":"ActionBarItem0","Caption":"","Icon":"sap-icon://connected","Position":"Left","IsIconCircular":false,"Visible":true,"Style":"/Athena_PM_Mobility/Rules/ConnectivityStatus.js"},{"_Name":"ActionBarItem1","Caption":"","Icon":"sap-icon://synchronize","Position":"Right","IsIconCircular":false,"Visible":true,"Style":"icon","OnPress":"/Athena_PM_Mobility/Actions/Service/SyncStartedMessage.action"}],"_Name":"ActionBar1"},"ToolBar":{"Items":[{"_Type":"Control.Type.ToolbarItem","_Name":"ToolbarItem0","Caption":"$(L,'OperationButton')","Enabled":true,"Visible":true,"Clickable":true,"ItemType":"Normal","Style":"button","OnPress":"/Athena_PM_Mobility/Rules/Operation_Selection_Tile/LockOperations.js"},{"_Type":"Control.Type.ToolbarItem","_Name":"FlexibleSpace1","Enabled":true,"Visible":true,"Clickable":true,"SystemItem":"FlexibleSpace"},{"_Type":"Control.Type.ToolbarItem","_Name":"ToolbarItem1","Caption":"$(L,'WorkOrderButton')","Enabled":true,"Visible":true,"Clickable":true,"ItemType":"Normal","Style":"Caption","OnPress":"/Athena_PM_Mobility/Rules/Operation_Selection_Tile/LockOperations.js"}],"Visible":true}}

/***/ }),

/***/ "./build.definitions/Application.app":
/*!*******************************************!*\
  !*** ./build.definitions/Application.app ***!
  \*******************************************/
/***/ ((module) => {

module.exports = {"MainPage":"/Athena_PM_Mobility/Pages/Main.page","OnLaunch":["/Athena_PM_Mobility/Actions/Service/InitializeOffline.action"],"OnWillUpdate":"/Athena_PM_Mobility/Rules/OnWillUpdate.js","OnDidUpdate":"/Athena_PM_Mobility/Actions/Service/InitializeOffline.action","Styles":"/Athena_PM_Mobility/Styles/Styles.css","Version":"/Athena_PM_Mobility/Globals/AppDefinition_Version.global","Localization":"/Athena_PM_Mobility/i18n/i18n.properties","_SchemaVersion":"6.3","_Name":"Athena_PM_Mobility","StyleSheets":{"Styles":{"css":"/Athena_PM_Mobility/Styles/Styles.light.css","ios":"/Athena_PM_Mobility/Styles/Styles.light.nss","android":"/Athena_PM_Mobility/Styles/Styles.light.json"}},"SDKStyles":{"ios":"/Athena_PM_Mobility/Styles/Styles.light.nss","android":"/Athena_PM_Mobility/Styles/Styles.light.json"}}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/AppUpdate.action":
/*!***********************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/AppUpdate.action ***!
  \***********************************************************************/
/***/ ((module) => {

module.exports = {"_Type":"Action.Type.ApplicationUpdate","ActionResult":{"_Name":"AppUpdate"},"OnFailure":"/Athena_PM_Mobility/Rules/AppUpdateFailure.js","OnSuccess":"/Athena_PM_Mobility/Rules/AppUpdateSuccess.js"}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/AppUpdateFailureMessage.action":
/*!*************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/AppUpdateFailureMessage.action ***!
  \*************************************************************************************/
/***/ ((module) => {

module.exports = {"Message":"Failed to update application - {#ActionResults:AppUpdate/error}","Duration":7,"Animated":true,"_Type":"Action.Type.BannerMessage"}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/AppUpdateProgressBanner.action":
/*!*************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/AppUpdateProgressBanner.action ***!
  \*************************************************************************************/
/***/ ((module) => {

module.exports = {"Animated":true,"CompletionTimeout":3,"Message":"Checking for Updates...","OnSuccess":"/Athena_PM_Mobility/Actions/AppUpdate.action","_Type":"Action.Type.ProgressBanner"}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/AppUpdateSuccessMessage.action":
/*!*************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/AppUpdateSuccessMessage.action ***!
  \*************************************************************************************/
/***/ ((module) => {

module.exports = {"Animated":true,"Duration":2,"Message":"Update application complete","_Type":"Action.Type.ToastMessage"}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/ClosePage.action":
/*!***********************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/ClosePage.action ***!
  \***********************************************************************/
/***/ ((module) => {

module.exports = {"_Type":"Action.Type.ClosePage"}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/Conn_Off_Message.action":
/*!******************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/Conn_Off_Message.action ***!
  \******************************************************************************/
/***/ ((module) => {

module.exports = {"_Type":"Action.Type.ToastMessage","ActionResult":{"_Name":"Conn_Off_Message"},"Message":"Pas d'accès internet! la transmision de données est interdite pour le moment.","Animated":true}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/Conn_On_Message.action":
/*!*****************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/Conn_On_Message.action ***!
  \*****************************************************************************/
/***/ ((module) => {

module.exports = {"_Type":"Action.Type.ToastMessage","ActionResult":{"_Name":"Conn_On_Message"},"Message":"la connexion est rétablie!"}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/ErrorArchive/ErrorArchive_SyncFailure.action":
/*!***************************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/ErrorArchive/ErrorArchive_SyncFailure.action ***!
  \***************************************************************************************************/
/***/ ((module) => {

module.exports = {"_Type":"Action.Type.BannerMessage","Message":"Upload failed!","Duration":0,"Animated":false,"OnActionLabelPress":"/Athena_PM_Mobility/Actions/ErrorArchive/NavToErrorArchive_List.action","ActionLabel":"View Errors"}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/ErrorArchive/NavToErrorArchive_Detail.action":
/*!***************************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/ErrorArchive/NavToErrorArchive_Detail.action ***!
  \***************************************************************************************************/
/***/ ((module) => {

module.exports = {"_Type":"Action.Type.Navigation","PageToOpen":"/Athena_PM_Mobility/Pages/ErrorArchive/ErrorArchive_Detail.page","NavigationType":"Inner"}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/ErrorArchive/NavToErrorArchive_List.action":
/*!*************************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/ErrorArchive/NavToErrorArchive_List.action ***!
  \*************************************************************************************************/
/***/ ((module) => {

module.exports = {"_Type":"Action.Type.Navigation","PageToOpen":"/Athena_PM_Mobility/Pages/ErrorArchive/ErrorArchive_List.page","NavigationType":"Inner"}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/Logout.action":
/*!********************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/Logout.action ***!
  \********************************************************************/
/***/ ((module) => {

module.exports = {"SkipReset":false,"_Type":"Action.Type.Logout"}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/LogoutMessage.action":
/*!***************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/LogoutMessage.action ***!
  \***************************************************************************/
/***/ ((module) => {

module.exports = {"_Type":"Action.Type.Message","Message":"Êtes-vous sûr de vouloir continuer ?","Title":"Se déconnecter","OKCaption":"Oui","OnOK":"/Athena_PM_Mobility/Rules/ResetAppSettingsAndLogout.js","CancelCaption":"Non"}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/CreatePointage.action":
/*!*****************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/CreatePointage.action ***!
  \*****************************************************************************************/
/***/ ((module) => {

module.exports = {"_Type":"Action.Type.ToastMessage","OnSuccess":"/Athena_PM_Mobility/Actions/ClosePage.action","Message":"Pointage créé avec succès","Animated":true}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/CreateReleve.action":
/*!***************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/CreateReleve.action ***!
  \***************************************************************************************/
/***/ ((module) => {

module.exports = {"_Type":"Action.Type.ToastMessage","ActionResult":{"_Name":"CreateReservation"},"OnSuccess":"/Athena_PM_Mobility/Actions/ClosePage.action","Message":"Relevé crée avec succès","Animated":true}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/CreateReservation.action":
/*!********************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/CreateReservation.action ***!
  \********************************************************************************************/
/***/ ((module) => {

module.exports = {"_Type":"Action.Type.ToastMessage","ActionResult":{"_Name":"CreateReservation"},"OnSuccess":"/Athena_PM_Mobility/Actions/ClosePage.action","Message":"Réservation créée avec succès","Animated":true}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/DeleteConfirmation.action":
/*!*********************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/DeleteConfirmation.action ***!
  \*********************************************************************************************/
/***/ ((module) => {

module.exports = {"_Type":"Action.Type.Message","Message":"Vous voulez Supprimer l'entité actuelle ?","Title":"Confirmation de la suppression","OKCaption":"$(L,'oui')","CancelCaption":"$(L,'cancel')"}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/DetailDatesValidation.action":
/*!************************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/DetailDatesValidation.action ***!
  \************************************************************************************************/
/***/ ((module) => {

module.exports = {"_Type":"Action.Type.Message","ActionResult":{"_Name":"DetailDatesValidation"},"Message":"veuillez séléctionner une date valide ","OKCaption":"$(L,'oui')"}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/Op_Selection_Control.action":
/*!***********************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/Op_Selection_Control.action ***!
  \***********************************************************************************************/
/***/ ((module) => {

module.exports = {"_Type":"Action.Type.Message","ActionResult":{"_Name":"Op_Selection_Control"},"Message":"Veuillez sélectionner une ou plusieurs lignes","OKCaption":"$(L,'oui')"}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/OperationUnlockMessage.action":
/*!*************************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/OperationUnlockMessage.action ***!
  \*************************************************************************************************/
/***/ ((module) => {

module.exports = {"_Type":"Action.Type.Message","ActionResult":{"_Name":"OperationUnlockMessage"},"Message":"Opérations déverrouillées avec succès","OKCaption":"$(L,'oui')","OnOK":"/Athena_PM_Mobility/Actions/ClosePage.action","CancelCaption":"$(L,'cancel')"}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/PointMesureExecutionMessage.action":
/*!******************************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/PointMesureExecutionMessage.action ***!
  \******************************************************************************************************/
/***/ ((module) => {

module.exports = {"_Type":"Action.Type.Message","ActionResult":{"_Name":"PointMesureExecutionMessage"},"Message":"Cette opération a été executé avec succès","OKCaption":"$(L,'oui')"}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/PointMesureNavigationMessage.action":
/*!*******************************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/PointMesureNavigationMessage.action ***!
  \*******************************************************************************************************/
/***/ ((module) => {

module.exports = {"_Type":"Action.Type.Message","ActionResult":{"_Name":"PointMesureNavigationMessage"},"Message":"Confirmez-vous l'exécution de cette opération","OKCaption":"$(L,'oui')","OnOK":"/Athena_PM_Mobility/Rules/My_List_Tile/RefreshList.js","CancelCaption":"$(L,'cancel')"}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/Prev_ActionsSaveSuccessMessage.action":
/*!*********************************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/Prev_ActionsSaveSuccessMessage.action ***!
  \*********************************************************************************************************/
/***/ ((module) => {

module.exports = {"_Type":"Action.Type.ToastMessage","ActionResult":{"_Name":"ReportSaveSuccessMessage"},"OnSuccess":"/Athena_PM_Mobility/Actions/ClosePage.action","Message":"Action Préventive créé avec succès","Animated":true}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/ReleveDeleteConfirmation.action":
/*!***************************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/ReleveDeleteConfirmation.action ***!
  \***************************************************************************************************/
/***/ ((module) => {

module.exports = {"_Type":"Action.Type.Message","Message":"Vous voulez Supprimer l'entité actuelle ?","Title":"Confirmation de la suppression","OKCaption":"$(L,'oui')","CancelCaption":"$(L,'cancel')"}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/ReportSaveSuccessMessage.action":
/*!***************************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/ReportSaveSuccessMessage.action ***!
  \***************************************************************************************************/
/***/ ((module) => {

module.exports = {"_Type":"Action.Type.ToastMessage","ActionResult":{"_Name":"ReportSaveSuccessMessage"},"OnSuccess":"/Athena_PM_Mobility/Actions/ClosePage.action","Message":"Compte Rendu créé avec succès","Animated":true}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/ReportTileVlidationMessage.action":
/*!*****************************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/ReportTileVlidationMessage.action ***!
  \*****************************************************************************************************/
/***/ ((module) => {

module.exports = {"_Type":"Action.Type.Message","ActionResult":{"_Name":"ReportTileVlidationMessage"},"Message":"Veuillez remplir tous les champs ou cocher aucun","OKCaption":"$(L,'oui')"}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/TimeSaveSuccessMessage.action":
/*!*************************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/TimeSaveSuccessMessage.action ***!
  \*************************************************************************************************/
/***/ ((module) => {

module.exports = {"_Type":"Action.Type.ToastMessage","ActionResult":{"_Name":"ReportSaveSuccessMessage"},"OnSuccess":"/Athena_PM_Mobility/Actions/ClosePage.action","Message":"Pointage créé avec succès","Animated":true}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/lenvalidationMessage.action":
/*!***********************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/lenvalidationMessage.action ***!
  \***********************************************************************************************/
/***/ ((module) => {

module.exports = {"_Type":"Action.Type.Message","Message":"Veuillez saisir un numéro de notification valide!","OKCaption":"$(L,'oui')"}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/naToPointMesureList.action":
/*!**********************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/naToPointMesureList.action ***!
  \**********************************************************************************************/
/***/ ((module) => {

module.exports = {"_Type":"Action.Type.Navigation","ActionResult":{"_Name":"naToPointMesureList"},"PageToOpen":"/Athena_PM_Mobility/Pages/My_List_Tile/PointMesureList.page"}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/navToConclusionTile.action":
/*!**********************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/navToConclusionTile.action ***!
  \**********************************************************************************************/
/***/ ((module) => {

module.exports = {"_Type":"Action.Type.Navigation","ActionResult":{"_Name":"navToConclusionTile"},"PageToOpen":"/Athena_PM_Mobility/Pages/My_List_Tile/ConclusionTile.page","ModalPageFullscreen":false}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/navToDetailPage.action":
/*!******************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/navToDetailPage.action ***!
  \******************************************************************************************/
/***/ ((module) => {

module.exports = {"_Type":"Action.Type.Navigation","ActionResult":{"_Name":"navToDetailPage"},"PageToOpen":"/Athena_PM_Mobility/Pages/My_List_Tile/Detail.page"}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/navToHeaderTilePage.action":
/*!**********************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/navToHeaderTilePage.action ***!
  \**********************************************************************************************/
/***/ ((module) => {

module.exports = {"_Type":"Action.Type.Navigation","ActionResult":{"_Name":"navToHeaderTilePage"},"PageToOpen":"/Athena_PM_Mobility/Pages/My_List_Tile/HeaderTile.page"}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/navToPointageCreatePage.action":
/*!**************************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/navToPointageCreatePage.action ***!
  \**************************************************************************************************/
/***/ ((module) => {

module.exports = {"_Type":"Action.Type.Navigation","ActionResult":{"_Name":"navToPointageCreatePage"},"PageToOpen":"/Athena_PM_Mobility/Pages/My_List_Tile/Pointage_create.page"}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/navToPointageListPage.action":
/*!************************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/navToPointageListPage.action ***!
  \************************************************************************************************/
/***/ ((module) => {

module.exports = {"_Type":"Action.Type.Navigation","ActionResult":{"_Name":"navToPointageListPage"},"PageToOpen":"/Athena_PM_Mobility/Pages/My_List_Tile/ShowPointageList.page"}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/navToPreventiveActionsTile.action":
/*!*****************************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/navToPreventiveActionsTile.action ***!
  \*****************************************************************************************************/
/***/ ((module) => {

module.exports = {"_Type":"Action.Type.Navigation","ActionResult":{"_Name":"navToPreventiveActionsTile"},"PageToOpen":"/Athena_PM_Mobility/Pages/My_List_Tile/PreventiveActionsTile.page"}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/navToReleveCreatePage.action":
/*!************************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/navToReleveCreatePage.action ***!
  \************************************************************************************************/
/***/ ((module) => {

module.exports = {"_Type":"Action.Type.Navigation","ActionResult":{"_Name":"navToReleveCreatePage"},"PageToOpen":"/Athena_PM_Mobility/Pages/My_List_Tile/Releve_create.page","ModalPage":true,"ModalPageFullscreen":false,"NavigationType":"Cross"}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/navToReportTile.action":
/*!******************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/navToReportTile.action ***!
  \******************************************************************************************/
/***/ ((module) => {

module.exports = {"_Type":"Action.Type.Navigation","ActionResult":{"_Name":"navToReportTile"},"PageToOpen":"/Athena_PM_Mobility/Pages/My_List_Tile/Report_Tile.page"}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/navToShowDocMesPage.action":
/*!**********************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/navToShowDocMesPage.action ***!
  \**********************************************************************************************/
/***/ ((module) => {

module.exports = {"_Type":"Action.Type.Navigation","ActionResult":{"_Name":"navToShowDocMesPage"},"PageToOpen":"/Athena_PM_Mobility/Pages/My_List_Tile/ShowDocMesList.page"}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/navToTileTile.action":
/*!****************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/navToTileTile.action ***!
  \****************************************************************************************/
/***/ ((module) => {

module.exports = {"_Type":"Action.Type.Navigation","ActionResult":{"_Name":"navToTileTile"},"PageToOpen":"/Athena_PM_Mobility/Pages/My_List_Tile/TimeTile.page"}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/undefinedvalidationMessage.action":
/*!*****************************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/undefinedvalidationMessage.action ***!
  \*****************************************************************************************************/
/***/ ((module) => {

module.exports = {"_Type":"Action.Type.Message","Message":"Veuillez saisir un numéro de notification!","OKCaption":"$(L,'oui')","OnOK":"/Athena_PM_Mobility/Rules/My_List_Tile/undefinedValidationcontrol.js"}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/validationMessage.action":
/*!********************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/validationMessage.action ***!
  \********************************************************************************************/
/***/ ((module) => {

module.exports = {"_Type":"Action.Type.Message","Message":"Veuillez saisir un numéro de notification inférieure à 12 caractères!","OKCaption":"$(L,'oui')"}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/OnWillUpdate.action":
/*!**************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/OnWillUpdate.action ***!
  \**************************************************************************/
/***/ ((module) => {

module.exports = {"_Type":"Action.Type.Message","Message":"A new version of the application is now ready to apply. Do you want to update to this version?","Title":"New Version Available!","OKCaption":"Now","CancelCaption":"Later","ActionResult":{"_Name":"OnWillUpdate"}}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/OperationSelectionVerifyConn.action":
/*!******************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/OperationSelectionVerifyConn.action ***!
  \******************************************************************************************/
/***/ ((module) => {

module.exports = {"_Type":"Action.Type.Message","ActionResult":{"_Name":"OperationSelectionVerifyConn"},"Message":"vous êtes hors connexion! vous ne pouvez pas utiliser cette application","OKCaption":"$(L,'oui')"}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/Operation_Selection_Tile/Gr_Plan_Control_Message.action":
/*!**************************************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/Operation_Selection_Tile/Gr_Plan_Control_Message.action ***!
  \**************************************************************************************************************/
/***/ ((module) => {

module.exports = {"_Type":"Action.Type.Message","ActionResult":{"_Name":"Gr_Plan_Control_Message"},"Message":"Veuillez sélectionner un groupe gestionnaire ou un poste responsable !","OKCaption":"$(L,'oui')","OnOK":"/Athena_PM_Mobility/Rules/Operation_Selection_Tile/ValidationMessage.js"}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/Operation_Selection_Tile/Op_validation_Control_Message.action":
/*!********************************************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/Operation_Selection_Tile/Op_validation_Control_Message.action ***!
  \********************************************************************************************************************/
/***/ ((module) => {

module.exports = {"_Type":"Action.Type.Message","ActionResult":{"_Name":"Op_validation_Control_Message"},"Message":"Veuillez sélectionner une ou plusieurs lignes","OKCaption":"$(L,'oui')"}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/Operation_Selection_Tile/OperationDownloadMessage.action":
/*!***************************************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/Operation_Selection_Tile/OperationDownloadMessage.action ***!
  \***************************************************************************************************************/
/***/ ((module) => {

module.exports = {"_Type":"Action.Type.Message","ActionResult":{"_Name":"OperationDownloadMessage"},"Message":"Opérations téléchargées avec succès","OKCaption":"$(L,'oui')","OnOK":"/Athena_PM_Mobility/Actions/ClosePage.action","CancelCaption":"$(L,'cancel')"}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/Operation_Selection_Tile/Poste_Control_Message.action":
/*!************************************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/Operation_Selection_Tile/Poste_Control_Message.action ***!
  \************************************************************************************************************/
/***/ ((module) => {

module.exports = {"_Type":"Action.Type.Message","ActionResult":{"_Name":"Poste_Control_Message"},"Message":"Veuillez sélectionner un poste technique ou un poste responsable!","OKCaption":"$(L,'oui')"}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/Operation_Selection_Tile/navToOperationsSelectionPage.action":
/*!*******************************************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/Operation_Selection_Tile/navToOperationsSelectionPage.action ***!
  \*******************************************************************************************************************/
/***/ ((module) => {

module.exports = {"_Type":"Action.Type.Navigation","ActionResult":{"_Name":"navToOperationsSelectionPage"},"PageToOpen":"/Athena_PM_Mobility/Pages/Operation_Selection_Tile/SelectionOperations.page"}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/Service/CloseOffline.action":
/*!**********************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/Service/CloseOffline.action ***!
  \**********************************************************************************/
/***/ ((module) => {

module.exports = {"_Type":"Action.Type.OfflineOData.Close","Service":"/Athena_PM_Mobility/Services/PM_Mobility_Athena.service","Force":true,"ActionResult":{"_Name":"close"},"OnSuccess":"/Athena_PM_Mobility/Actions/Service/CloseOfflineSuccessMessage.action","OnFailure":"/Athena_PM_Mobility/Actions/Service/CloseOfflineFailureMessage.action"}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/Service/CloseOfflineFailureMessage.action":
/*!************************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/Service/CloseOfflineFailureMessage.action ***!
  \************************************************************************************************/
/***/ ((module) => {

module.exports = {"Message":"Failure closing data service - {#ActionResults:close/error}","NumberOfLines":1,"Duration":3,"Animated":true,"IsIconHidden":true,"_Type":"Action.Type.ToastMessage"}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/Service/CloseOfflineSuccessMessage.action":
/*!************************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/Service/CloseOfflineSuccessMessage.action ***!
  \************************************************************************************************/
/***/ ((module) => {

module.exports = {"Message":"Data service closed successfully","NumberOfLines":1,"Duration":3,"Animated":true,"IsIconHidden":true,"_Type":"Action.Type.ToastMessage"}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/Service/DownloadOffline.action":
/*!*************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/Service/DownloadOffline.action ***!
  \*************************************************************************************/
/***/ ((module) => {

module.exports = {"Service":"/Athena_PM_Mobility/Services/PM_Mobility_Athena.service","DefiningRequests":[{"Name":"ReportSet","Query":"ReportSet"}],"_Type":"Action.Type.OfflineOData.Download","ActionResult":{"_Name":"sync"},"OnFailure":"/Athena_PM_Mobility/Actions/Service/SyncFailureMessage.action","OnSuccess":"/Athena_PM_Mobility/Rules/ErrorArchive/ErrorArchive_CheckForSyncError.js"}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/Service/DownloadStartedMessage.action":
/*!********************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/Service/DownloadStartedMessage.action ***!
  \********************************************************************************************/
/***/ ((module) => {

module.exports = {"Message":"Download in progress...","CompletionMessage":"Download Successful","CompletionTimeout":7,"OnSuccess":"/Athena_PM_Mobility/Actions/Service/DownloadOffline.action","_Type":"Action.Type.ProgressBanner"}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/Service/InitializeOffline.action":
/*!***************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/Service/InitializeOffline.action ***!
  \***************************************************************************************/
/***/ ((module) => {

module.exports = {"_Type":"Action.Type.ODataService.Initialize","ActionResult":{"_Name":"init"},"OnFailure":"/Athena_PM_Mobility/Actions/Service/InitializeOfflineFailureMessage.action","OnSuccess":"/Athena_PM_Mobility/Actions/Service/InitializeOfflineSuccessMessage.action","ShowActivityIndicator":true,"ActivityIndicatorText":"Downloading...","Service":"/Athena_PM_Mobility/Services/PM_Mobility_Athena.service","DefiningRequests":[{"Name":"ReportSet","Query":"ReportSet"}]}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/Service/InitializeOfflineFailureMessage.action":
/*!*****************************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/Service/InitializeOfflineFailureMessage.action ***!
  \*****************************************************************************************************/
/***/ ((module) => {

module.exports = {"Message":"Failed to initialize application data service - {#ActionResults:init/error}","Duration":7,"Animated":true,"_Type":"Action.Type.BannerMessage"}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/Service/InitializeOfflineSuccessMessage.action":
/*!*****************************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/Service/InitializeOfflineSuccessMessage.action ***!
  \*****************************************************************************************************/
/***/ ((module) => {

module.exports = {"Animated":true,"Duration":2,"Message":"Application data service initialized","IsIconHidden":true,"_Type":"Action.Type.ToastMessage"}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/Service/SyncFailureMessage.action":
/*!****************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/Service/SyncFailureMessage.action ***!
  \****************************************************************************************/
/***/ ((module) => {

module.exports = {"Message":"Sync offline data service failure - {#ActionResults:sync/error}","Duration":7,"Animated":true,"_Type":"Action.Type.BannerMessage"}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/Service/SyncStartedMessage.action":
/*!****************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/Service/SyncStartedMessage.action ***!
  \****************************************************************************************/
/***/ ((module) => {

module.exports = {"Message":"Upload in progress...","CompletionMessage":"Sync completed","CompletionTimeout":7,"OnSuccess":"/Athena_PM_Mobility/Actions/Service/UploadOffline.action","OnFailure":"/Athena_PM_Mobility/Actions/Service/SyncFailureMessage.action","_Type":"Action.Type.ProgressBanner"}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/Service/SyncSuccessMessage.action":
/*!****************************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/Service/SyncSuccessMessage.action ***!
  \****************************************************************************************/
/***/ ((module) => {

module.exports = {"Animated":true,"Duration":2,"Message":"Sync offline data service complete","_Type":"Action.Type.ToastMessage"}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/Service/UploadOffline.action":
/*!***********************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/Service/UploadOffline.action ***!
  \***********************************************************************************/
/***/ ((module) => {

module.exports = {"Service":"/Athena_PM_Mobility/Services/PM_Mobility_Athena.service","_Type":"Action.Type.OfflineOData.Upload","ActionResult":{"_Name":"sync"},"OnSuccess":"/Athena_PM_Mobility/Actions/Service/DownloadStartedMessage.action","OnFailure":"/Athena_PM_Mobility/Actions/Service/SyncFailureMessage.action"}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/navToFiltersPage.action":
/*!******************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/navToFiltersPage.action ***!
  \******************************************************************************/
/***/ ((module) => {

module.exports = {"_Type":"Action.Type.Navigation","ActionResult":{"_Name":"navToFiltersPage"},"PageToOpen":"/Athena_PM_Mobility/Pages/Operation_Selection_Tile/Filters.page"}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Actions/navToMyListTile.action":
/*!*****************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Actions/navToMyListTile.action ***!
  \*****************************************************************************/
/***/ ((module) => {

module.exports = {"_Type":"Action.Type.Navigation","ActionResult":{"_Name":"navToMyListTile"},"PageToOpen":"/Athena_PM_Mobility/Pages/My_List_Tile/My_List.page"}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Globals/AppDefinition_Version.global":
/*!***********************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Globals/AppDefinition_Version.global ***!
  \***********************************************************************************/
/***/ ((module) => {

module.exports = {"Value":"1.0.0","_Type":"String"}

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Services/PM_Mobility_Athena.service":
/*!**********************************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Services/PM_Mobility_Athena.service ***!
  \**********************************************************************************/
/***/ ((module) => {

module.exports = {"DestinationName":"PM_Mobility_Athena","OfflineEnabled":true,"SourceType":"Mobile","RestService":false}

/***/ }),

/***/ "./build.definitions/version.mdkbundlerversion":
/*!*****************************************************!*\
  !*** ./build.definitions/version.mdkbundlerversion ***!
  \*****************************************************/
/***/ ((module) => {

module.exports = "1.1\n"

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Images/OIP.jpg":
/*!*************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Images/OIP.jpg ***!
  \*************************************************************/
/***/ ((module) => {

module.exports = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAAAAAAAD/4QAuRXhpZgAATU0AKgAAAAgAAkAAAAMAAAABAAAAAEABAAEAAAABAAAAAAAAAAD/2wBDAAoHBwkHBgoJCAkLCwoMDxkQDw4ODx4WFxIZJCAmJSMgIyIoLTkwKCo2KyIjMkQyNjs9QEBAJjBGS0U+Sjk/QD3/2wBDAQsLCw8NDx0QEB09KSMpPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT3/wAARCAHaAdoDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD2WiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAoo4oyPUUAFFGR6ijI9RQAUUZHqKMj1FABRRkeoooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiikY4Un0FAGLqM0huiFZgF4wDVbzJv77fnU8nzzM3qabsoAi3y/32/Ol3Tf32/OpNlO2UAQb5f77fnR5k399vzqXZRsoAjSWUODvbAPrXQxNujVvUVglK17F99svtxQBZooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAoJAGScAVUutShtQQTuf+6Kxrm/nujjJVOwHFAGld6vHFlYfnf17VRh1KdbnzJCSp6r2FVEjqUJQB0cUqzRh0OQafWFZXJtX9UPUVuI4kUMpyDQAtFFFABUdy+yBj7VJVa+P7nb60AZoSl2U/FLigCPZS4qTFGKAItlGypcUmKAIilXtNb5WT0qtiprI7Jsf3qANCiiigAooooACQOT0rG1LUmL+XbsQAeWHeptQvCcxRH6kVmbKALtprBXCXAyOzCtaKVJk3IwYe1cw6URTS2zho2Ix27UAdVRWZaazHLhZvkb17GtMEMAQQQaACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKhuiy20jIcMBkUAE91FbIWkcD2rEu9YlnykHyJ6+tZxke4ctIxZu+e1PRKAFAJOWJJ9+akAoAqUCgACU8JSgVIBQA0JVq0uDbvtb7h/SogKdszQBsAggEdDRVG1uDH8jn5exParLXMa/xZ+lAEtVLs5dR6UNff3V/OoyWlfc1ADMUuKfijFADMUuKfijFAEeKMVJikxQBHilj+SYH0NPxTSD1oA0KKpi9IwGWpku4374+tAE1U7262AxofmPU+lSXFyETCHLHpis/YTknqaAINnc9TTSKsEUwigCsRTCKsEVGRQBVdKmttRnsyMEsndTQRULigDobPVIboAZCv3U1drjCCDkEgjuK39CnlntmaR9yg4BNAGpRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUEBgQehoooA46SI2+oTRHoWyKmQVa1+38q8juB0b5TUKjgUAOAqQCkAqUCgAAqQCgCngUAAFOApwFOAoATZmgRCngU4CgBoQDtTsUuKXFACYoxTsU7FADMUYp+DRg0AMxSYqTBoxQBHikxT8UYoAiKD0ppiU1NimkUAQ+WBQRUpFNIoAgIphFTkVGRQBCRUZFTkUwigCsRUTirJFRuKAKN1kRkDqeBXTaRbi20+JcYJG41zyxG51CKIdjk11wAAAHQUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQBR1i38+wc4yyfMKxrU74x6jg10zAMpB6EYrmkiNteSwnscigCcCpQKQCpAKAFAqQCmgVIBQAoFOAoAp4FACAU7FOApkssVuheeREUckk4oAeBS4rl9V+Iug6ZlftKzuOqpXIal8aSSV02zK+jPzTSbE5JHrIQ01nSP77qv1NfP978TfEN8TmZYwemwYrGm8Qa1eH576fJ7BsVSptkOokfST6lZR/fu4l+rVH/bGmf8AP9D/AN9V81GTU5fvTTt9Wpnl3/8Ael/Oq9lIXtUfTI1bTn4W9hJ9mqZLmCT7kyN9DXzCBqCch5QfY09NS1a3IK3lwuPRqHSkgVVH1DjIyMEe1JivnG18c69ZEbLuRsdnOa6LTfjHq1vhb2JJVH90c1LgylUTPa8UwiuF0z4vaPeYF1G9ux4JbpXXWGt6bqiBrK7jkyOgPNS01uUmnsWiKQipSPy9RTCKQyIimEVMRTCKAICKYRU5FREUAQkVC/AJ9KsEVWuiUjIHU8CgCbQofMuZbg/w/KK3qp6Xb/Z7BARhiMmrlABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUyWVYYmkc4VRk0AUdV1VdNRMLvdj932qvbeI7eXHmqYyfxrnb+8a+vHlJ+XOF+lMQUhHcRXUMwykin8amriIiyEFWIPsa0rbVrmLGW3gdjTGdLRWZBrUT4EilSfSrv2uHyy4dcAetAEkkixIWY4ArHmkW4nMgXHYUlxctdP6IOgoQUAOAqQCmoKlAoAcBTwKQCleRIYzJM6pGoyWY4xQA8A1V1HVrLSYDLe3CRqoyQTzXC+LPirbWBe10cCaboZD0H0ry2/wBS1HX7ky3k7yEnIycAVcabZnKokej+IPjEi7odFh3HoJjXnupeI9Z1yQtdXUjbjwFOBUUVgkeC/wAzDqO1aNlptzeOI7SBmBPYZxXbDC6XlojmniNbLUx001nOZmwfU85qxHYwpww3ntiu90z4dzzAPfyiNeu0GursPB+j2IGYRM4/iatG6EOl2QlVn5I8kttNnchYLV2z0+XNatv4P1e5wVtMA9yMV7DBFb24AggRB7CpvNb2x7CpeKa+GKRSoX3Z5XD8OtWkGWAT8asj4Z6gRzOBXpXmN60hkPrUfWqj7FewgeaP8NtQHSUGqVx8P9ViyRGrgV6sZD60nmH1prEz62E6EOh4vc+GtTtwfMszgegzWRLpipkPburepGK96eUnqFP1FU7mzs7kET26Nn2xVe3T+KKJ9k18LPBZNMXHyuC390imRve6dIGhlkjYcjYa9ev/AAZpl1kw5hY9MVy+peDLyzy0BEsftyaPZ0p7OzDmnDdXINB+K2r6YVjv8XUI4weCK9O8P+PNH8QKFjnWKc9Uc4xXiF1pqglZI2icdeMZrPktZ7Vw6FgQchkOMVhUw0o620NYV09D6hwCAQcg9CO9MIrxHwv8UNQ0cpBqBNzbDgk8la9e0XxBp/iC0E1hOrEjJQnkVyuLR0RkmXSKjIqYimEUiiAionQcEjODmp3FRkUAaVrdJcIAOGHUVYrnwWicOhwRWtbX0c0eWYKw6g0AWqKpT6rBFkAlj7Vl3GtXEmRGNg7EUAb7yogJZgMeprOuNdtIcgNuYdhXOzSyzHMjs341XcUAdFZeI1urwRPH5angMT1rbrzwlkcMvDKciu00e/F9ZKxPzrw1AF+iiigAooooAKKKKACiiigAooooAKKKKACiiigArnfE2pbFW0jPLfeI7VtX12tlaPM5xtHFcFLM1zcPM5+ZjmgBUFWEFQpU6UhEqCp0FQpU6UAPRBUyJTUqVKYyRBipUFMQVIKAHgVKBTQKyfEniiz8MWBmuGDSkYjjB5JotcTdtWXdX1qy0Gya5vpVRQMhSeWrxbxZ4/1DxJMYLdmhtM4VVOC31rJ1zX9Q8U6gZrl2K5+VM8KKjt7ZYecZb19K6qNBzZz1aySILexGN0n/AHz3rRht3lcRwIST0UDrU9jYy304jjBOereldzpOlW+mRjaoeUjliM16CjCitFdnG5Oo9djN0XwYH2zai2B1CCu1s4beyjCW0SoBxkDrVNJD1JqdJK56kpT3ZrG0C+JCeSaeHzVNJakEg9ay5S+ctiSneZVPzad5tLlHzlrzKTdVXzfekM3vS5Q5i0ZKYZKr+f700yiqSE5E5eoi4qMyCmGQVSiS5iu9QmQjoaHeoneqUSecp6jp1pfoRPEu4/xAc1x2q+G5bLMlv+8i7gc4rtnNVpH6+ncGtYScfQl2keW3NismSo2OO3SobDUb/QL0TWkrROpzgHhq7rV9FiugZbcBJRyQO9cnc23JjmXkHHNE6EaivHRjjVcHZ7Hqvg74i2mvoltfssF6BjngNXZuK+Y5YZbOYSRsylTlWBxivUfAfxHFz5em6y4EnSOY9686pTcXZnbCopI9GIqNxU5wQCCCCMgjvULisjUhcVA6dcd6svUL0AVigFRuKsOKgegCu4qFxVh6gakIrOKuaNfmwvRk/unOD7VVaoHFAHo4IYAg5BGQaWsXw3qf2q18hz+9i9e4rapjCiiigAooooAKKKKACiiigAooooAKKKzNd1IabYMwP7xxhaAMDxNqX2m6+zRt8kfXHc1kx1CHZ3LMcljk1PHSETLU61ClTpQBMlTJUSVMlAEy1KlRLUy0xkqVKgqNKh1HUoNI0+S8umCxxjPPegCv4k8R23hrTGubhgZSMRp6n/CvCNW1a88Sam9zcuzFj8q54UVP4k8QXPijVnmkLeUDiNPQVHbwrEgVep6n1rsw9BzZy1qtkLDCIk2r1PU+tXLa2a4kCIOvU+lRonQCug023FvGGP326+1eooqCsjznJyeppWFvHZQhEHzHq3rWlG9Z8ZqzG9ZON9WP2ltEaCSVMklZ4lxS/aQO9ZuNhqbZpial+0Ad6yvtPvUE2pw2wzNKq+2ayfkarzNz7T70faSa5KXxQHcpaQvK3YgUgm1+8/1dv5anuRUtW30LTvtqdb9oPrSfaR6j865VND12bl7nbmnjwrqp5N+c/WovBbtFJTe0WdN9o96aZjXNHw3rMedt6T9ajNn4htumJcU04vZoTUlumdR9p96T7R71yn9t39rxfWjADqQKtW+vW1xgB9jehrRaambfQ6Dzh600yCs0XIPIII9QaeLn3rRNMzd0W3eoJDTfNB71G5zWqjcz52hkhNZGq2K3SF1AEi+netSQ1WkqkmndDU09GcfLF1R1+oNZNzbNbuGUkDOQw7V1uq2oz5qj61jSxgggjIPWlVpKpG/U0p1HB26HdfDvx95wTSdVk+ccRSE9favSHH69CO9fM88L2swdGIwcqw7V7D8PPGK61ZiwvHAvIhhST94V5FSm4uzPSpzTR2TioWqd+9QuKyNSF6gerD1A9AED1A9WGqBqQiu9QPVl6rvQA6xvWsL2OZTwDgj1r0CCZbiFZUOVYZFeayd66TwnqnWymbnqlAHVUUUUxhRRRQAUUUUAFFFFABRRRQAVm63o6avabCxWReUb0NaVFAHl0sU+nXRtrxSrg8N2NWo+1dtq+jW+r25SVQJB91x1FcRcWtxpFz5F0Dtz8r9jSEWEqdKgjIIBFWFoAmTtUyVEnapkoAmSpkqJKnWmMkGACSQABkk1458RfFjaxqBsLVj9lhODg/eNdr8Q/Eg0TRjbQPi5uBtGD90V47ZxGRzK/POST3NbUqbk0kY1JpIs2tuIkyfvn9KuIlMQVYjSvap01BJI8upUbepYsod8wJHA61tR1n2aYGfWr8daNXZzudkWkNTCTFVN+KikuPeoloiYttl03OKgnvkhQs7YFZlxfbPlQFpG4CjmtXRfCc+oyLPqG7B5WMVyVJqKu2ddKm5OyRRS51DVX8vT4mCd2IxW1pvgYzEPfO0zk5K+ldxpvh6K1hUMqogHCgVsRiKIbY1AFcM8Q3pHRHoQw8VrLVnPaf4SitkAWJIx7jNa8Wi28fXJ+nFXw+adWDberOhJLRECWNsnSMfjT/s0H/PNfyqSikMhNrAf+Wa/gKik0y2k/hI+hq3RQBi3PhyKUHG057EZrl9W8CW8mW8kxv13LXoVIeeCAR71SlKLumTKEZKzVzxS60XVNHJaBjPEOSDTLbVllOxwY5BwVPFew3WlQXIOAFY9/WuJ8Q+DI5suqeXKOQ6966aeIvpL7zkqYa2sfuMJLj3qYTZrBkN1pU5gvlO3OFf1q5HcAgEHINd8JHn1ItadTRc5qF6akuRQ5roSujnu0yvMgdCp6EVgTxbHK+hroJKy76P58jvVJW0NFO5kTQrIhU9+/pVCzurjR9SjuYGKyxHII7itaRKo3tv5ibgPmX9a5MTR5lzLdHZQq2dme5eG9ei8Q6PFdRkeZjEi+hrRavFPh/4kbQ9ZWGRj9muDtZSehr2slXAZSCrDII715ElZnpxd0QvVd6sPUD1JRC9V2qw9QPSEQPVeSrD1SmkZ5BDApeVjgAc0AQXEuCEQFpGOAo5zXVeGfDr2uLy9J84jKr/dqXw/4ZWyxdXgD3B5APRa6OmMKKKKACiiigAooooAKKKKACiiigAooooAKq3+nQalAYrhQQRwfSrVFAHn97YXGiz7JAXgY/K9TRMrgEHINdpc20V3A0UyhkYc5rjHtVsr2WKNt0Sng0hE6VOlQJU6UATpUjypbwyTSHEcY3MajSuV+I+tnTNBNvC2JbjggHtVJXdgbsjzTxTrEniDxDNNklFbbGPamwxhECjoKpWMXVz06A1pxivVwlKy5jzq8+hIg6VZjSoo0q1GlegkedUkW7cYQVZBwKgi+4KdI+BTehhe7CWXFUZrhiRHGC0jHAApLibHTqeAK6nwj4baSRbidMytyoI+7XDXqqC1O3DUXN2J/CvhJt6z3K75m9edtehW1rFYoMAF8cmpLa2S1hCKOccn1okGa8mc3N3Z7UIKCsiKSZnb0FLG/SonFIDioLLyPUgNVY3qwDQA/NFJRQAtFJRmgAopM0maAFzTHCyIVcAg8c0hNML0Ac74g8NRXlsw2bkI9ORXmV7Yz6JdeVJlomPytXt4lH3W5B45rnPFHh+K8tmOwGNh2H3a3o1nB2exz1qCqK63POYpgcc1aSTIrKmt5dMvGt5s4z8retWoZa9ilJNXR4lWDi7MtNVG8TIFXcgiqtyOK6EjFSsZciVWkSr8iVVkSpkjppyMO6iaKbKnGTkEdq9m+H+vjWdBSKRv31uNpBPUV5NeReZGfUc5rS8B602keIY1LYiuDsbPavGxNPlbsetQndI9req71Ycg8jkHkVXeuM6iF6ryd6naqtwGKEL1PFIRWcy3U4t7VS8jccdq6zRPD8WmJ5kmJLg8lj2qTQtNt7KzWSMBpHGWfvWpTGFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRkCgCK5lENu8h/hGa4veXkZifvHNdHrt7Gli0aupZuMA1zMfQUhFlKnSoEqdKYyxHjjPTvXjXxD1U6l4keJWylv8gx3r1rUroWWlXE7HAVDivBTI97qEkzcszFjmtacbyMqkrIt28YRFA9MmrkYqvEMnNW4x0r3KUbJJHk1ZXdyeIVbjFQRjpVpBXQkcNRkicCoLiTrUjviqcoaaRYl6sccVnUlZBSjzM0fD2mHUr0SyKTEh4Hqa9d0mwWztgSBvYflXOeD9IWJIxt+VBk+5rs68CvUdST7H0VCkqcF36hTHFPpprE3K8gqA8VbkSqzigAQ1YjeqlTgiJN8zhF9SaALYNLmsafxJYW2RuaTH93mq//AAmdl/zwm/KgDoc0maw4vFtjKcFJE9yMVp297b3gzBKrewNAE5NML013xUZegB5eoi9NL0zNADi9TxOsyGJ+QRjmqtKhKEEdqAON8Y6BvDbV+dfmRvWuHt5GBKtwynBFe16rarfWBYD51GRXkOvWRstQ8xRhJDz9a7sJVs+V/I8/G0brnXzJI3yKjm5qOGTinnmvahqjw5aMqyCqkoq/IKqyjrRJGtORnSoOc9KypN0FyGX5SpyCO1bUo61mXqdG/CuDFQur9j08PLWx7b4a1Iat4et7jOSF2n8KvvXB/CvUd0FxZMeE5UV3cleO1Z2PSi7q5C1V5O9TyVXkqRnS+H7jzbIx/wDPM4rVrlvD10sN08bsFVhnJrqFdXGVII9jTGLRRRQAUUUUAFFFFABRRRQAUUUUAFRT3MNsm6aRUHualriPiE5V7PBYZz0NAG9ceKtMhyBMHYdgKzpfGqciG3Y+jE8VwiMTVlCaQjpZfFV9LwhRFPtzVSTUrq4PzzN+BxWahqZDQBbEjP8AeYn6nNTRmqyGpozQBaQ1YjNVYzVmM9KAOe+Id99l8MSRqcPKcCvJ7JDy/wCFd38U7o4s4B3yTXD2oKIPRua7MMryRzV3oy9EKtxCq8VW4h0r2Yo8qoyxGKsoKhjFTjpWyOGbIZjwan0C2+06h5jDIXpVS4Pymun8HWe94xjlm3GuDG1OWDt1O7AU+aav01PRdIthbWCDHzMMmr1AAQBR0AwKK8Q98KKKKAGEVBIpPSrBqrf3S2NsZOrnhRQBTvr+LTU6b5m6KOcVQh0rUNbcTXcjRRHovrVzR9JNzIb2+G5icqprogABgDAoAybXw1p9rgiLc3cnvV4WFqBgW8eP92rFFAFC40OwuVKvAoB9OKxLvwrJbEy6ZKykchM9a6qigDlbDWnMn2TUV2Sg4DHitOQFDz0PQjvT9Y0eLUYSyqFmUZVhxms7Sbl5A1ldcSpwpPegC3mkpSCCQeo4oAoAKcBShKlCUAPtj1Q9DXA+M9Mx5qgdPmWu/QYINYvi22ElskuPY1UW4yTXQmcVKLT6nklux4B6jg1cTkVUlj8m8kT3zVqPpX0dGXNFNHy9eLjJpjZBVWQdauSCqsgrRoVNlGUdaz7lAUPtyK0pR1qjMmciuasrpo9Ci7NGl4BvfsfiWFCcLLwa9ek7+/NeEaTMbXWLeQcbXAr3TeHjjYd1Brw6isz16b0I5KrOamkNQPWRZCxI5BIPtSC9uIjlZnGO2aRzVdzQBpR+Jb+HAEisvuM1ci8atHxNbl/dTiuakPWq0hNAHfW/jDT5ceaxiPvzWra6la3uPs8yPnsDzXkjufatTwnIx8RWq7mxk8Z4oA9RooopjCiiigAooooAK4X4j/fsvoa7quE+JH37L6GgDkoz0qyhqnGasoaQi2hqdDVZD0qdDQBaQ1NGaqoasRmgC0hqzGelVENWYz0+tAHmXxJmMmtrH2QcVzsH3I/pW18QDnxPKPQCsS36LXoYRa/I4673NCLtVyLtVOKrsXavWieXULUdT9qhj7VKfu1qjiluVLjqB6nFeg+CLcechx91a4FxmZR716T4GT5ZT/d4ryMweyPYyxaNnXUUUV5h6wUUU3NADqxbiM6jq6xf8s4zn61r54P0qnpEeZppD1BxQBqqoRQqjAA4FLRRQAUUUUAFFFFABWBrdsbe6ivIRg5wcVv1U1OIS2T8cgZFAFV8SBJB/EOaAlNssmzUHqvFWQlADAlSBKcBTsUAIBVPWoRcaZIP7oyKv1DdDfZyr6rQB4pq0Yj1Akd+DRF90VNrY/0zP+0RUMX3RX0GDd6aPm8crVWhXqvIKsv0qvJ3rrZzUyjL3qjN3rQlrPm71z1NjvpGeuRcxn0cGvcNOlMumW7+qivEH/1w9jXsugPv0G2P+zXh11Znr0WXJDVeQ9amkNV5DXObETmq7mpHNQuaAIZD1qvIetTSGq0hoAhc1peET/xUtr9TWU5rU8If8jLa/U0Aer0UUUxhRRRQAUUUUAFcH8Svv2X413lcD8Sz89l9DQByEZqyhqnGelWkNIRaQ1MhqshqZDQBbQ1OhqqhqZDQBbQ1ZjPIqmhqzGelAHl/jz/kZ5j7Csa37Vu+O0/4qGRvUVhRcYr0cLv8jjrdTQiq7F2qjEavRdq9WB5dQtx9qm7VBHVgdK2RxS3K+P3y/WvSfApBjuPqK83k4cH3rvfAkuTNH3YZrx8xVmmexlbupI7XI9RTqynLIThjwajNxKOjmvMPWNc0wmsk3sw/izTTfyj0oA10fJI9qbpQwJR/tVnWt+z3IVwAG4zWjanyrpk6BuaAL9FFFABRRRQAUUUUAFQ3f/HrJ9KmqrfybYdv97igCvZJ+4+pqwBVK4uTYwRhQCzdqr/2nKf4RQBrYp1ZQvpT6U4XMp/ioA0uKjuCPs0nP8JqmJGPVjS3D+Vptw5PRaAPJdYObo/75qCPpUl+d90T/tE01BX0GCVqSPm8e71WD9Kryd6sSVWkrrZzUypL3rPuO9Xp6z7g9a5qj0PQolM8yD617B4eONBth/s15ABmRfcgV7Boo8vRrdfRa8SvuerRLUhqvIakkNQSGuc3InNQOakc1A5oAikNVpDU0hqtIaAIZDWt4QP/ABU9r9TWM5rW8Gn/AIqe1+poA9booopjCiiigAooooAK4D4m/fsfxrv65Xxr4audfSBrRwHizwT1oA83jPSrMZ6VLceFtc07JmtgyjuhzmqgNxF/rraVMeq4pCLqGp0NZ8d1EeNwB9DVqOQHoRQBdQ1MhqohqeM0AXENWYz0qihqzGaAOF8fQ7NQikx94VzAwCv0ruPHdv5kEMoH3eCa4dwRg13YZ6o5ay1ZchNX4j0rNhPStCI9K9eD0PLqoux1ZT7tVIzVhDW8TgmhsorqPBN4IdWjUn5WXFc24yKn0y5NrewyA42sCa8/MKd4XXQ78sqWqcr6o9VuU2SEfjVV6tyuLm1iuF5Drniqb14h75G1RGpTUZFADASjhh1BzWyknnwpOn3l6iscip7O5NtJzzG3BFAHSQyiWMMOven1mxyGIiWE7o26ir0U6SrkHn0oAkooooAKKKRnCAliBQApIAJPQVnM32mcsfuLTppmuTsThO5rPvbpUTyID/vMKAIL2b7Rckj7q8Co0FNAqUCgB6VKlRoKmWgB4ql4mufsmgnnBk4FX4xvcD3rk/H98DPFZo33BuOKaV3ZCbsrs4uQ+ZNmnimIMsTUvavpqMOSCXZHylefPUb7sjkqrIasSGqsh61bCmipMetZ9wetXZj1rOlPNctV2R6NFCQpvnjX1YV7Bar5VlCnoory3R7fztVt0x1Oa9UJwij0GK8Ss7s9WktGMkNVnNSyGq7msTUY561Xc09zUMjgdSKAI5DVWQ0+W5jTq4/OqpleT/UwvJ6bRmgBHNbHgz/kZ7T6ms620PV9ROLe0Zc9N4xXV+FPBepadqsN7fMiiM/dBzQB6FRRRTGFFFFABRRRQAUUUUAFQzWdvcjE0KOPcVNRQBjXPhPSbkH/AEREY/xKMVk3Hw8szlre4lRuwJ4rr6KAPMdX8PXWhIkryLJEzbeO1Vo3zg13ni22FxoMxxloxuFee275QZ6gYNIReQ1YR6poanR6AKviS3+1aPIMZK8ivOLiM+Xx2NerSIJYJEPO4Yrzm+szFNNERjaeK6KDszCtHqZtu/StCF+lZUZ2OV9DitCF+lexTZ51WJpRnpVmM1SiPSrUZrqizzqiLPao8YP1p6GgiipBTi4vqZ0punNSXQ9E8GaiL/SWtXP7yLoD6VekQo5U9jXnmgaq2karHNk+Wxw49q9OuAtxClzCQUcZ4r5mpBwk4vdH1VKoqkVJbMoEU0iptlJsqDQr7KTZVny6Qx0AJbXL2xx1Q9VNX45IpvmjfY3oaobKTZ3HH0oA10mnj/2xTvtsveOslZpU4DnHvSm5m/vUAahup24CY96gkI5a4lHHbNUHuJj/ABkfSq77nOWJP1oAt3N/vBjgG1ehPrVQCjFOAoAcBUgFAFSBKAACpQKQCpY4y5AHegByOttBJcSYCxrnmvKNWvm1HUppyThm+X6V2XjrWltbVdOt2HmPy2O1cEgrtwNH2lS72Rw4+t7KnZbsegoel6VG5r39j5xasikNVZT1qeQ1Smes5M6qcSpcP1qmPnkqa4frSWsZILH8K4K8rJnpUYm/4QtfN1XzCOIxXdyPXPeEbXybNpiMFzityQ15FR3Z6VNWRHIagd6e71XkfrUFC2llPq2oCztiFcjcWPauit/h3G2Dd3T59EpngO2Et1cXOPufKDXc0Ac/a+CdIt8bofOx/f5rVt9LsrXHkW0SY6YFW6KYwwB0FFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFAEVzEtxbyRMMhlIryeSF7W8mhcYKscV3HiHxTHp4NvasHnI5I/h/+vXCyTNNM0kjbnY5JNIROj1Oj1TR6mR6AL0b1zPiGz8u6EoHyt1roI3qDU7cXNqeOR0q4OzuTNXVjze+iMNznHDc06GTpWnqtmZbYkD505rEhfBx3HBr1aM9DgqRujXifpVyN6zIZOlXonrvg7nm1Il5DUvWq0ZqZDWqZxyVgcZrtPBPiEY/sy8bj/lmxNcdTPmRw8ZKyKcgiuDG4X2i547o9DAYv2T5JbP8D1+W3Mbn0PSo/LrI8LeKYtVgWzvmCXKDAJ43V0LxFCc9K8M+gKvl0myp8UmygCApTdlWClN2UAQbaTZU+yjZQBXMdMMdWilNMdAFXFKBUhSkxQAqVMBUSVYjBOMCgBQKj1XUodD017iYjzCMKvrUt5eW2k2rXF24UKMhSeteX65rU2v35lckQqcItXTpupJRitzOrUjSi5SeiKlzdS395Jczkl3OQD2pAKQDFLX0VCiqMFE+ZxNd15uT+QhOKgkenu9QSPWzZnBEUr1QuJOtTzSdazppOtc9SVjuowIJSXcKOpOK1bWzJ8uIDljVPTbc3E5cj5VrrNEsvMufNYfKvSvLr1D06UOh0FnEttZxxgdBzQ706R6gd6887BjvVeZzsOOuOKkd6gc0Aeh+DbL7LocbkYeX5jW/XBeHPFJsitreHMJOFb+7/wDWru45EljV42DIw4I70xjqKKKACiiigAooooAKKKKACiiigAooooAKKKRnWNCzEKoHJPagAJCgknAHeuO8TeL1g3WensDJ0aQdqzvFXjQzF7PTnxGOGkHeuM8wk5zknkk96Qi6ZWkcszFmY5JPenIaqoalQ0AWkepkeqgNSo9AFxHqwhBBB71SR6njegDHv7URTnj5WrjtTs2srw4HyMcivR7yAXEJ/vCuc1PTheWzJj94oyDXZQqdzmqQszmoZOlX4ZOlZA3QyFHGGU4Iq3DL716dOZw1aZsRvVlHrNilzircb11RZ59SFi6DS1Aj1MDmtEznasNwyOJI2KSKchhxXZ+HPHI+W01bjHAkNcfTHjDjBH0PpXn4rBKp70NH+Z6GEx7p+7PVfkezp5c0Ykt3V0YZBBzTSPWvKNM1/UdDceRK0kXdSc12+k+PNOv8JdjyJjxg1406coO0lY9ynVjUV4u6N/FNxUkTw3CBoJkcHpg5NOMTDsag0IMUYqUg+lJigCPFIUqXFHlsegNAFZ0qIpV/7PjlyFHqeKzr/XtJ0hCZ51Zx0VTnNAFiG1eTqMD1NU9Y8R2GgQsCwknxwoNclq/j68v8w6ankxHjd3Nc15bSOZZ3aSRjkknOK6KOGqVXotO5zV8VTor3nr2Lep6tea5cma6ciPPyoD0quBjAHQdKWivcw+GjRWm/Vnz+JxM67126IKY70O+Khd63bMIxuI71VlkxTpZMVRml681lKVjrp07kc0vWqL7pZAi8lj0p00vWtfw9pjSE3Uy8fwg1xVah6NOFi9Y2P2eBIwPnbrXUWNuLa2AxyeTVOytt0m8jgVoO9eXVld2O6nGyuEj1Xd6V3qu71iag71E5od6hd6AAvit7w74rl0mQQ3BL2zHv1Wubd6rvJigD3S1uor2BZrdw8bdCDU1eO+HvFNxodyOS9uxwyE9K9Y07UrfVLNLi1cMjD8qYy1RRRQAUUUUAFFFFABRRRQAUUUUAFcf8R57+30ZXtCRBn98R1xXYVXvrOK/spbadQ0ci7SDQB4HHPvAIPXmrEb0zV9Ml0HWZrKYcK2Vb1FRxvSEXUepgaqI9ToaALANSo9VgaeHoAto9To9U0epUegC+j1UuocHeo4PWno9SghgQehqotp3Qmk1ZnH+INILg3VuvzD7wHeueikxXpEkQBKsMq3HPeuP1/Q2tXNzbKTExyQO1d9KpdHJOFtGVYZelXYpenNYkUtXYpuld9OocVSmbKSVOj1mRT1ajkrpjK5wzp2LoepkFU0kq5E4IFU2Y8mo8RA1FLY7xnbz6ir0QBxV2GIHFY1OWS95XRtT5ov3XZmHbzahYODaXLxgdia2bPx1q9qQs6+co7mr6WMUvDID74o/sC2k6Fh9K8+eGova6PRp4qulrZliP4lx4H2i1YeuBU/8AwsvTe8EmfpWcfCcT9JPzpP8AhDk/56LWLwkOkjdYufWBoP8AEuz/AOWNs5PbIrPvPiLeSgi1tgvoSKUeD4h1kH4VIPDVtF1Zj+NNYWn1l9wni6nSP3nP3mv6zqOd90yKf4QcVSSxeR9z7nY8ksc11p0y2h+6mT71WlRUyAAB7V1U6FGLulf1OWria8lZuy8jEFqIxg8ewpDGBV2XAqnI4rui9LI86Su7siPFRO9JJJyaheSruSoXY53qtJLTZJfeqU1x1rOU0jpp07jpputUZZetNlmzmpNN06fVroRQg7c/M3pXJUqHfTp2JdH0p9VuhkHylPzN6128dusaLEgwqjAAqSzsYtNtVhjA4HJ9amjGzLHqentXn1qh2U4XfkSIBEgUfjUTvQ71Xd64zpHO9QO9DvULvQArmoneh3qB3oASR6rSPT5H61Wd6AAvg11/w5ub99YaO2Ym3xmQHoK4l9zusaAl3OABXtfgrQF0LREDLi4lG6Q0AdHRRRTGFFFFABRRRQAUUUUAFFFFABRRRQBxPxJ8O/2ppYvrdM3NuM4A6ivKYZd49xwa+inRZEZHAKsMEeorw/xnoR8Pa+4jX/Rrg74yOgpCZQjep0eqUb1YR6ALYNPBqsj1IDQBZD1Kj1VD1Ij0AW0ep0kqkj1Kj0AXDiQYP4GojGrgxSAEEYIPekSSpDiQc9exqoycWTKKkjjdf8OPZubi1UtETkqO1YccpFeoRuOY5gCDxz3rnde8I+Zm504YbqU9a76dW6OWcLbnNxT1ciuPeslxJbyGOZWR1OCCKkjmrrhUscs6SZuRzA4q1DcYI9Kwo7j3q1Hc+9dMaiZyTotHRw3A45rRt7oDGa5aK8Kd+KuxXo45oaTJSaOshvF45q/FdCuQjvsd6tR6j71i6dzRTsdal0vHNSfalrlk1L3p41L3rJ0TVVjpTdLUEl0vrWAdS96ifUT601RsJ1bmvNcrzzWdcXK81Qkvs96qS3o5ya2jCxi3cszXHWqE1wOeearS3uehqnJc9ea2ukZ8jZaeb3qrLce9V5Ln3qrJcE55rOVSxvCgTS3HXmqkk3Wo3lzW3oPhO61ZxLOGitxySRgmuWdQ64U0ihpWk3OsXIjhUiMH5mPavQrHTbbR7MRxAZx8zetWoba10i1EUCBQBjA6mqzuZTvf8FriqVbHTTpt+gZLne3TsKR5Ka8lQPJXI227s6kklZDneonemu9RO9IBXeoy9IXqJ3oAHeoJHpXeq8j0AJI9V3frQ70W1tLqN7DZ24JklbaMdqAOs+HPh46tqp1C4XNvAflyPvGvYenFZvh/R4tD0iGziAG0fMR3NaVMYUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAVz3jTw8niDQ5Iwv7+Mb4yO5HauhooA+b0LxO8MgIljO1gexq1G9dL8SvDbaZqa6laxkw3BwyqOjVzmnaTqmpkLZ2chJ6FlxSESo9O85R3yfQc102l/DLUbpQ2oXAt8dVHOa7HTPAWkadtcwmWUdWY9aAseZWdnf6iQLG0kkyeoGK1L3wtq+m2H2yZNyD7ygcrXrcUEUAxFEiD/ZXFLJGssZSRQyMMEHvTCx4jFMJACDUoetvxb4Sl0id76wUtascsoH3a52KdZACDSAuo9SpJVIPUokoAu7w4walhuWhIDfMnr6VRSSpkkqlJp3QnFNWZNqXh+w16EthVlxw68Vwmr+F9Q0hyShkiHR1Ga7mOVonDQttPp61p2+pxTDyrtBzxyMg10wr9Gc8qbWx46kpHr+NTJNXpmq+BNO1YGW1IhlbncORXFar4J1bTCzCIyxD+Id66o1DGUEzPS496mS5I71mP5kRIkR0I/vDFKJfetlUZk6SZspekd6sJf+9YIm96eJj61aqmbom+L/AN6eL4+tc+Lg+tL9pPrT9oifYm8b73pj3/vWJ9oPrTTce9HtEComs983Y1A90T1NZpm96aZaTqlKiXHufeonuD61V8wucLkn0HNaGneHtU1ZwLa2fB7sMVk6rNY0kik8vvU9jpt5qswjtIXck4LY6V3ej/DKOPEuqS7yOTGOMV1GdO0SER26Im0YAUcmsZVUaxj0RzGg+A4bHbcaiRLKOQvYVuXV9FbgRW4BIGAAOBVW61OW6Ygfu4z29apbwOlck619jojS6skdy7lnOWP6VG8lRvJUTyVzt3Nth7yVC700vUbyAZJNADnfHU1Ppek3uvzvHZrhVGS5HFN0jSLrxDeiG3UiEH55PSvW9I0i30axS2tlAAHzHHLGgDyS/wBB1fTCfPtHaMfxgZzWUbleQQVPcEYr31kVxhlDA9iM1j6n4S0nVc/aLVQT3T5aAseKvID0NV3evQdV+FJ+aTTbsjHSNh1rjtS8J67peTcWbNGOjJzmgDJeQAEmvRvhd4bI36xdJ8zfLECP1rh9A0W41zWYbPyXRd2X3DHFe+2dpFY2kVtAoWONQoAoAnooopjCiiigAooooAKKKKACiiigAooooAKKKKACiiigCK4tYbpNlxGsi+jCnRxRxAKiKoHQAYp9FABRRRQAUUUUAMkjWWMpIoZWGCCOteOeIbe2tdfuEshiEHIA7HvXrerXosNLuLk/8s1JrxKaczTySk5LsW5pCZIHp4eqwenh6ALQepBJVQPTw9AFwSVIHB61SElPElAGjb3U1sQYZCB/dPeta28SAYW6iGOmQM1zgkp4kq1NrqS4J7nTzadoWtoTNFEWb14IrEvfhbYXOXtLhoyeijpVUEA5GQfUVah1K7t8bJ2OOxNaqs1uZul2ZgXXwr1WLJtpEdR0yayJ/BGuW5Obctj+6M16ND4ovI+HVGHsOauw+Ll6SQt9QK0VddyHSZ47LoOqwnD2U3/fNQHTr4dbSb/vmvbx4ospf9ZCfxFO/tvSH+9EufcVSron2b7HiCaVqEhwtnMf+A1fh8H61cYK2jDPqMV7D/b+mR/cjX8BUcni23QYSJj6cUOuhqm+x5va/DLW7jBcRop65Nbtj8JUyDeXbZ7qvNb8vi2Y58mJR6ZFUJtev7jOZAg/2eKh1ylSZo2fhDQdIAZoo2df4nNT3Gv2VmPLtkBI4G0YFczJNJLzJKz/AFNRbwOnFZOs3sWqS6mpda3d3WQD5Sn071nFxkkklj1JOaiMlMMlZuTe5oopbEpkqMyVEZKYXqRkhkqMvTC9Rl6AJC9RPhyoJ+Unn6UhemF+vvQB7P4btbO20aD7Eiqjrkkd61a5L4e6n9s0drdj80DbQD6V1tMYUUUUAFIQDwQCPcUtFAEEdlbxTmZIUWQjBYDFT0UUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQBxfxI1P7NpcdsjfNK3zD2rzIP0rc8f6sL/wASOsbfu4RsI9xXOJJSEy0HpwNVw9PD0ATh6cHqEGlBoAnD1IHqsHp2+gCyJKcJKqh6fvoAtCSnCSqu+l30AW/MpfMqp5lL5lAFvzBSbx6Cq3mUeZQBZ3j0FHmVW8yjzKALHm0hkqv5lNMlAE5kppkqHfTC9AE5kpheoi9NL0ASl6YXqMvSF6AHF6aXphemF6AJC9RPJTHkqF5KAOu8AasLLxCInbEUq7cepr16vnOzvTZ3sNwDjynDcV9BaZdi+023uQciVA3FAItUUUUxhRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABVXU7oWOmXFyTjy4y1Wqr31lDqFnJa3AJikG1gD1oA+drq9N5ezXBPMrlqRJK7HxL8LLqwLXGiMZoh/yxPUVwrGS2kMVxG0cinBDDFIReSSpRJVBJKmSSgC6HpweqgkqUSUAWQ9LvquHqS3imvrqO1tULyyHAA7UAT20NzfT+TZwtNLjO1Rmi4jubJ9t3bvE3TBFet+E/DEPh6wGQGupBmRyP0rYnsba6BFxBHJnruUE0BY8KFwp7/nxTxJXqd78P9FvSW8ho3PQqelee+JtDHhzU0gRy0UgypNAWM/zKXdUO+jfQBNuo8yot9G+gCXdRuqLfSb6AJd9G+ot9LDE11dRW8Zw0jYzQApmUdSKYJmlcJCjO56ACvTbD4baTGiPdB5ZMDPzYro7TQ9PsUC29rEMdyuTQFjxa5sdQsoFnurSSKJjgMR1qDeCMg17rf6db6nZSWtzGGicYxjpXi/iTQrjwzqBikBa2c/u5MdaAsUC9NL1GZB61EZKAJjJUbyVC8lRPJQBK8lQPJTC9RvIAcdT2A5JoAeXzxXtPwy1P+0PDQQt88Lbce1eb+HfAeq+IXWRlNtaE5Mjjk17B4b8L2fhmz8m03Fm5diepoA2qKKKYwooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKwPEPg3S/EMLfaIFSbHyyqMEVv0UAeDeI/AGq+Hi0sKtdWgPDIORXNpNyQeGHBB6ivptlDqVYAqeoNcX4n+Gmm60GmswLW5xxsGFJ96Qjx1JalEnvUut+G9U8OTMl9AxiBwJlGQazklaQqkYLSMcKo5zQBfR3lkSGBS8rnCqOc17F4H8IJodmLq6UNeyjJJ521m/D7wONMhXUtTQNduMopHCD/GvQM0wCijNGaBhXnnxTtcpaXeP9XlSa9DzXK/ES1+1+FZto+ZGDCgDyUPS76qJLkCn+ZSEWN9G+oPMo8ygCffSb6h8yk8ygCffWz4Ntvtfiu0BGUQ5audMnvXb/AAptvO1W7uGHyoo2mgD1aijNGaYwrO1vRrbXNPktblAQw+Vscqa0c0ZoA+etc0m58Oak9pdA7c/u3/vCs0y1734p8M23iXTWgmULMB+7k7g14Nq2m3eh6hJZXqFXU8MR94UhEJkpjSAck4FOs7W61KcQWEDzSk4wozivSvDHwnClLnXH3HqIV/rQBwei+HtT8QziOxgbYesjDC/nXq3hn4ZafpASe+Aurkcjd0U12NnZW9hAIbSFYox0VRxU9MY1EWNQqqFUdABgU6iigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKTNNJoAcTSb6jL1C8pFAFkyCm+aKpvcVC9yRQBo+aKPPFZRvDUZvT60AbPnrR5w9awzfe9NN+aAN7zh60faF9a546ifWk/tI+tAG5dJbXsJhuokljYYKsM1zWneA9E0zWzqMEeW6hG5AqY6kfWmHUz60AdP9pX1FMN0vrXLvqxHeoX1dvWgDrDeL60w3yj+KuNk1pvWqsutt/eoA7k6kg/iFUdWvIrrSbuFiDujIH1riZNccfxGqkmvtyC3B4NAHEEtBI8bdVYg0vm1FfyD+0JmzwzZFQeaPWkIuebR5tU/NHrR5o9aALnm0nm1U80etHmj1oAtGXg16n8MdtroDTPgSSOfyryB5MjAPJrvNI1oWenxQocADJFAHrAv0P8Qpwvl9a86j19jj5qsJrzcfNTGd+L1fWlF4vrXDJrbf3qkGtt/eoA7b7UvrWL4l8N6d4phRLxQJEOQ44NZA1o+tSpq59aANzRdF0zQLZYbCBVKjBcjLH8a1PtC+tcomrE96lTUz60AdP5w9aXzh61zo1EnvUovz60Abvmj1pfNFYgvT61ILz3oA1/MFHmCssXR9aeLk0AaPmUu+qImNSCWgC2Gpc1CklPBoAkopAaWgAooooAKKKKACiiigAooooAKKKKACiiigBCKaRT6TFAEJFQSKTVwimlBQBmvEahaJq1TFTDCPSgDHMLVGbdvSts249Kb9mHpQBgm2ao3tmrofso9KT7IPSgDnDat71GbV/Q10/wBiX0pPsQ9KAOXNm/vUb2b+9dX9hHpSGwX0oA497OT3qF7GQ9jXZnTl9KadNX0oA4Z7CT0NQPpkh7Gu+OmL/dFJ/ZS/3aAPOpNIlOeDVC40Cd84Br1P+yU/uikOkIf4RQB4xceEriQljnNVX8JXA7mvcDoqH+EflUL6DGf4R+VAHiB8MXI7mm/8I3ce9e0v4ejP8AqP/hHE/ufpQB43/wAI3ce9KPDdx717GPDif3P0pw8PR/3P0oA8ej8NzZBIPFadtpE6Y4NeoDw+n9wflUo0GP8Auj8qAPPItMl44NW49Nl9DXeJoqD+EflUo0hB/DQBwiadL6GpU06X0Ndx/ZK/3ad/ZS/3aAOKSxk9DUyWUnoa7AaYv92lGmr6CgDlEspPQ1Olm/oa6YacvpUgsV9KAOdS1b3qVLZvet77EPSnizHpQBiJbt71IIW962Baj0pfsw9KAMoRNUojatH7OPSl8kelAFJIzU6IRVgRD0pwjFAESA1MBS4pwFACCnUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRiiigBMUYpaKAExRilooATFGBS0UAJgUuKKKAExRilooATFG2looATbRtpaKAE20baWigBNtG0elLRQA3YPSk8segp9FADPLHoKPLHoKfRQAzy/YUuwelOooAbsHpRt9qdRQAm2jbS0UAJto20tFACYpcUUUAGKMUUUAGKMUUUAJijFLRQAmKXFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFLRQAlFLRQAlFLRQAlFLRQAlFLRQAlFLRQAlFLRQAlFLRQAlFLRQAlFLRQAlFLRQAlFLRQAlFLRQAlFLRQAlFLRQAlFLRQAlFLRQAlFLRQAlFLRQAlFLRQAlFLRQAlFLRQAlFLRQAlFLRQAlFLRQAlFLRQAlFLRQAlFLRQAlFLRQAlFLRQB//Z"

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Images/done.png":
/*!**************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Images/done.png ***!
  \**************************************************************/
/***/ ((module) => {

module.exports = "data:image/png;base64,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"

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/Styles/Styles.light.json":
/*!***********************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/Styles/Styles.light.json ***!
  \***********************************************************************/
/***/ ((module) => {

"use strict";
module.exports = JSON.parse('{"ActionBar":{"font-color":"white","background-color":"#405a70","bartintcolor":"#405a70"},"icon":{"font-color":"white","font-size":"20mm"},"icon_conn":{"font-color":"#024f19","font-size":"20mm"},"icon_no_conn":{"font-color":"red","font-size":"20mm"},"icon-done":{"font-color":"#024f19","font-size":"8mm"},"icon-partially-done":{"font-color":"#fca80c","font-size":"8mm"},"icon-not-done":{"font-color":"red","font-size":"8mm"},"title":{"text-align":"center"},"button_back":{"background-color":"#405a70","font-color":"white"},"icon3":{"font-size":"40mm","background-color":"white"},"description":{"font-weight":"bold"},"avatar_back":{"background-color":"white"},"text":{"font-color":"green"},"date":{"font-color":"red"},"DeleteMenuItem":{"font-color":"white"},"Caption":{"font-size":"20mm","font-color":"black"},"button":{"font-color":"greenyellow","font-size":"20mm"},"statusDone":{"font-color":"#024f19"},"statusNotDone":{"font-color":"red"},"statusPartlyDone":{"font-color":"orange"},"buttonLeft":{"text-align":"left"},"buttonRight":{"text-align":"right"},"font-icon-class":{"font-size":"40","font-color":"red"},"Caption2":{"font-color":"black"}}');

/***/ }),

/***/ "./build.definitions/Athena_PM_Mobility/jsconfig.json":
/*!************************************************************!*\
  !*** ./build.definitions/Athena_PM_Mobility/jsconfig.json ***!
  \************************************************************/
/***/ ((module) => {

"use strict";
module.exports = JSON.parse('{"include":["Rules/**/*",".typings/**/*"]}');

/***/ }),

/***/ "./build.definitions/application-index.js":
/*!************************************************!*\
  !*** ./build.definitions/application-index.js ***!
  \************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

let application_app = __webpack_require__(/*! ./Application.app */ "./build.definitions/Application.app")
let athena_pm_mobility_actions_appupdate_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/AppUpdate.action */ "./build.definitions/Athena_PM_Mobility/Actions/AppUpdate.action")
let athena_pm_mobility_actions_appupdatefailuremessage_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/AppUpdateFailureMessage.action */ "./build.definitions/Athena_PM_Mobility/Actions/AppUpdateFailureMessage.action")
let athena_pm_mobility_actions_appupdateprogressbanner_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/AppUpdateProgressBanner.action */ "./build.definitions/Athena_PM_Mobility/Actions/AppUpdateProgressBanner.action")
let athena_pm_mobility_actions_appupdatesuccessmessage_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/AppUpdateSuccessMessage.action */ "./build.definitions/Athena_PM_Mobility/Actions/AppUpdateSuccessMessage.action")
let athena_pm_mobility_actions_closepage_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/ClosePage.action */ "./build.definitions/Athena_PM_Mobility/Actions/ClosePage.action")
let athena_pm_mobility_actions_conn_off_message_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/Conn_Off_Message.action */ "./build.definitions/Athena_PM_Mobility/Actions/Conn_Off_Message.action")
let athena_pm_mobility_actions_conn_on_message_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/Conn_On_Message.action */ "./build.definitions/Athena_PM_Mobility/Actions/Conn_On_Message.action")
let athena_pm_mobility_actions_errorarchive_errorarchive_syncfailure_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/ErrorArchive/ErrorArchive_SyncFailure.action */ "./build.definitions/Athena_PM_Mobility/Actions/ErrorArchive/ErrorArchive_SyncFailure.action")
let athena_pm_mobility_actions_errorarchive_navtoerrorarchive_detail_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/ErrorArchive/NavToErrorArchive_Detail.action */ "./build.definitions/Athena_PM_Mobility/Actions/ErrorArchive/NavToErrorArchive_Detail.action")
let athena_pm_mobility_actions_errorarchive_navtoerrorarchive_list_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/ErrorArchive/NavToErrorArchive_List.action */ "./build.definitions/Athena_PM_Mobility/Actions/ErrorArchive/NavToErrorArchive_List.action")
let athena_pm_mobility_actions_logout_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/Logout.action */ "./build.definitions/Athena_PM_Mobility/Actions/Logout.action")
let athena_pm_mobility_actions_logoutmessage_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/LogoutMessage.action */ "./build.definitions/Athena_PM_Mobility/Actions/LogoutMessage.action")
let athena_pm_mobility_actions_my_list_tile_createpointage_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/My_List_Tile/CreatePointage.action */ "./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/CreatePointage.action")
let athena_pm_mobility_actions_my_list_tile_createreleve_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/My_List_Tile/CreateReleve.action */ "./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/CreateReleve.action")
let athena_pm_mobility_actions_my_list_tile_createreservation_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/My_List_Tile/CreateReservation.action */ "./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/CreateReservation.action")
let athena_pm_mobility_actions_my_list_tile_deleteconfirmation_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/My_List_Tile/DeleteConfirmation.action */ "./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/DeleteConfirmation.action")
let athena_pm_mobility_actions_my_list_tile_detaildatesvalidation_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/My_List_Tile/DetailDatesValidation.action */ "./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/DetailDatesValidation.action")
let athena_pm_mobility_actions_my_list_tile_lenvalidationmessage_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/My_List_Tile/lenvalidationMessage.action */ "./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/lenvalidationMessage.action")
let athena_pm_mobility_actions_my_list_tile_natopointmesurelist_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/My_List_Tile/naToPointMesureList.action */ "./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/naToPointMesureList.action")
let athena_pm_mobility_actions_my_list_tile_navtoconclusiontile_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/My_List_Tile/navToConclusionTile.action */ "./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/navToConclusionTile.action")
let athena_pm_mobility_actions_my_list_tile_navtodetailpage_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/My_List_Tile/navToDetailPage.action */ "./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/navToDetailPage.action")
let athena_pm_mobility_actions_my_list_tile_navtoheadertilepage_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/My_List_Tile/navToHeaderTilePage.action */ "./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/navToHeaderTilePage.action")
let athena_pm_mobility_actions_my_list_tile_navtopointagecreatepage_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/My_List_Tile/navToPointageCreatePage.action */ "./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/navToPointageCreatePage.action")
let athena_pm_mobility_actions_my_list_tile_navtopointagelistpage_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/My_List_Tile/navToPointageListPage.action */ "./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/navToPointageListPage.action")
let athena_pm_mobility_actions_my_list_tile_navtopreventiveactionstile_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/My_List_Tile/navToPreventiveActionsTile.action */ "./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/navToPreventiveActionsTile.action")
let athena_pm_mobility_actions_my_list_tile_navtorelevecreatepage_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/My_List_Tile/navToReleveCreatePage.action */ "./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/navToReleveCreatePage.action")
let athena_pm_mobility_actions_my_list_tile_navtoreporttile_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/My_List_Tile/navToReportTile.action */ "./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/navToReportTile.action")
let athena_pm_mobility_actions_my_list_tile_navtoshowdocmespage_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/My_List_Tile/navToShowDocMesPage.action */ "./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/navToShowDocMesPage.action")
let athena_pm_mobility_actions_my_list_tile_navtotiletile_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/My_List_Tile/navToTileTile.action */ "./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/navToTileTile.action")
let athena_pm_mobility_actions_my_list_tile_op_selection_control_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/My_List_Tile/Op_Selection_Control.action */ "./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/Op_Selection_Control.action")
let athena_pm_mobility_actions_my_list_tile_operationunlockmessage_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/My_List_Tile/OperationUnlockMessage.action */ "./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/OperationUnlockMessage.action")
let athena_pm_mobility_actions_my_list_tile_pointmesureexecutionmessage_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/My_List_Tile/PointMesureExecutionMessage.action */ "./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/PointMesureExecutionMessage.action")
let athena_pm_mobility_actions_my_list_tile_pointmesurenavigationmessage_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/My_List_Tile/PointMesureNavigationMessage.action */ "./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/PointMesureNavigationMessage.action")
let athena_pm_mobility_actions_my_list_tile_prev_actionssavesuccessmessage_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/My_List_Tile/Prev_ActionsSaveSuccessMessage.action */ "./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/Prev_ActionsSaveSuccessMessage.action")
let athena_pm_mobility_actions_my_list_tile_relevedeleteconfirmation_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/My_List_Tile/ReleveDeleteConfirmation.action */ "./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/ReleveDeleteConfirmation.action")
let athena_pm_mobility_actions_my_list_tile_reportsavesuccessmessage_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/My_List_Tile/ReportSaveSuccessMessage.action */ "./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/ReportSaveSuccessMessage.action")
let athena_pm_mobility_actions_my_list_tile_reporttilevlidationmessage_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/My_List_Tile/ReportTileVlidationMessage.action */ "./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/ReportTileVlidationMessage.action")
let athena_pm_mobility_actions_my_list_tile_timesavesuccessmessage_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/My_List_Tile/TimeSaveSuccessMessage.action */ "./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/TimeSaveSuccessMessage.action")
let athena_pm_mobility_actions_my_list_tile_undefinedvalidationmessage_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/My_List_Tile/undefinedvalidationMessage.action */ "./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/undefinedvalidationMessage.action")
let athena_pm_mobility_actions_my_list_tile_validationmessage_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/My_List_Tile/validationMessage.action */ "./build.definitions/Athena_PM_Mobility/Actions/My_List_Tile/validationMessage.action")
let athena_pm_mobility_actions_navtofilterspage_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/navToFiltersPage.action */ "./build.definitions/Athena_PM_Mobility/Actions/navToFiltersPage.action")
let athena_pm_mobility_actions_navtomylisttile_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/navToMyListTile.action */ "./build.definitions/Athena_PM_Mobility/Actions/navToMyListTile.action")
let athena_pm_mobility_actions_onwillupdate_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/OnWillUpdate.action */ "./build.definitions/Athena_PM_Mobility/Actions/OnWillUpdate.action")
let athena_pm_mobility_actions_operation_selection_tile_gr_plan_control_message_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/Operation_Selection_Tile/Gr_Plan_Control_Message.action */ "./build.definitions/Athena_PM_Mobility/Actions/Operation_Selection_Tile/Gr_Plan_Control_Message.action")
let athena_pm_mobility_actions_operation_selection_tile_navtooperationsselectionpage_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/Operation_Selection_Tile/navToOperationsSelectionPage.action */ "./build.definitions/Athena_PM_Mobility/Actions/Operation_Selection_Tile/navToOperationsSelectionPage.action")
let athena_pm_mobility_actions_operation_selection_tile_op_validation_control_message_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/Operation_Selection_Tile/Op_validation_Control_Message.action */ "./build.definitions/Athena_PM_Mobility/Actions/Operation_Selection_Tile/Op_validation_Control_Message.action")
let athena_pm_mobility_actions_operation_selection_tile_operationdownloadmessage_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/Operation_Selection_Tile/OperationDownloadMessage.action */ "./build.definitions/Athena_PM_Mobility/Actions/Operation_Selection_Tile/OperationDownloadMessage.action")
let athena_pm_mobility_actions_operation_selection_tile_poste_control_message_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/Operation_Selection_Tile/Poste_Control_Message.action */ "./build.definitions/Athena_PM_Mobility/Actions/Operation_Selection_Tile/Poste_Control_Message.action")
let athena_pm_mobility_actions_operationselectionverifyconn_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/OperationSelectionVerifyConn.action */ "./build.definitions/Athena_PM_Mobility/Actions/OperationSelectionVerifyConn.action")
let athena_pm_mobility_actions_service_closeoffline_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/Service/CloseOffline.action */ "./build.definitions/Athena_PM_Mobility/Actions/Service/CloseOffline.action")
let athena_pm_mobility_actions_service_closeofflinefailuremessage_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/Service/CloseOfflineFailureMessage.action */ "./build.definitions/Athena_PM_Mobility/Actions/Service/CloseOfflineFailureMessage.action")
let athena_pm_mobility_actions_service_closeofflinesuccessmessage_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/Service/CloseOfflineSuccessMessage.action */ "./build.definitions/Athena_PM_Mobility/Actions/Service/CloseOfflineSuccessMessage.action")
let athena_pm_mobility_actions_service_downloadoffline_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/Service/DownloadOffline.action */ "./build.definitions/Athena_PM_Mobility/Actions/Service/DownloadOffline.action")
let athena_pm_mobility_actions_service_downloadstartedmessage_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/Service/DownloadStartedMessage.action */ "./build.definitions/Athena_PM_Mobility/Actions/Service/DownloadStartedMessage.action")
let athena_pm_mobility_actions_service_initializeoffline_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/Service/InitializeOffline.action */ "./build.definitions/Athena_PM_Mobility/Actions/Service/InitializeOffline.action")
let athena_pm_mobility_actions_service_initializeofflinefailuremessage_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/Service/InitializeOfflineFailureMessage.action */ "./build.definitions/Athena_PM_Mobility/Actions/Service/InitializeOfflineFailureMessage.action")
let athena_pm_mobility_actions_service_initializeofflinesuccessmessage_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/Service/InitializeOfflineSuccessMessage.action */ "./build.definitions/Athena_PM_Mobility/Actions/Service/InitializeOfflineSuccessMessage.action")
let athena_pm_mobility_actions_service_syncfailuremessage_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/Service/SyncFailureMessage.action */ "./build.definitions/Athena_PM_Mobility/Actions/Service/SyncFailureMessage.action")
let athena_pm_mobility_actions_service_syncstartedmessage_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/Service/SyncStartedMessage.action */ "./build.definitions/Athena_PM_Mobility/Actions/Service/SyncStartedMessage.action")
let athena_pm_mobility_actions_service_syncsuccessmessage_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/Service/SyncSuccessMessage.action */ "./build.definitions/Athena_PM_Mobility/Actions/Service/SyncSuccessMessage.action")
let athena_pm_mobility_actions_service_uploadoffline_action = __webpack_require__(/*! ./Athena_PM_Mobility/Actions/Service/UploadOffline.action */ "./build.definitions/Athena_PM_Mobility/Actions/Service/UploadOffline.action")
let athena_pm_mobility_globals_appdefinition_version_global = __webpack_require__(/*! ./Athena_PM_Mobility/Globals/AppDefinition_Version.global */ "./build.definitions/Athena_PM_Mobility/Globals/AppDefinition_Version.global")
let athena_pm_mobility_i18n_i18n_properties = __webpack_require__(/*! ./Athena_PM_Mobility/i18n/i18n.properties */ "./build.definitions/Athena_PM_Mobility/i18n/i18n.properties")
let athena_pm_mobility_images_done_png = __webpack_require__(/*! ./Athena_PM_Mobility/Images/done.png */ "./build.definitions/Athena_PM_Mobility/Images/done.png")
let athena_pm_mobility_images_oip_jpg = __webpack_require__(/*! ./Athena_PM_Mobility/Images/OIP.jpg */ "./build.definitions/Athena_PM_Mobility/Images/OIP.jpg")
let athena_pm_mobility_jsconfig_json = __webpack_require__(/*! ./Athena_PM_Mobility/jsconfig.json */ "./build.definitions/Athena_PM_Mobility/jsconfig.json")
let athena_pm_mobility_pages_errorarchive_errorarchive_detail_page = __webpack_require__(/*! ./Athena_PM_Mobility/Pages/ErrorArchive/ErrorArchive_Detail.page */ "./build.definitions/Athena_PM_Mobility/Pages/ErrorArchive/ErrorArchive_Detail.page")
let athena_pm_mobility_pages_errorarchive_errorarchive_list_page = __webpack_require__(/*! ./Athena_PM_Mobility/Pages/ErrorArchive/ErrorArchive_List.page */ "./build.definitions/Athena_PM_Mobility/Pages/ErrorArchive/ErrorArchive_List.page")
let athena_pm_mobility_pages_main_page = __webpack_require__(/*! ./Athena_PM_Mobility/Pages/Main.page */ "./build.definitions/Athena_PM_Mobility/Pages/Main.page")
let athena_pm_mobility_pages_my_list_tile_conclusiontile_page = __webpack_require__(/*! ./Athena_PM_Mobility/Pages/My_List_Tile/ConclusionTile.page */ "./build.definitions/Athena_PM_Mobility/Pages/My_List_Tile/ConclusionTile.page")
let athena_pm_mobility_pages_my_list_tile_correctiveactionstile_page = __webpack_require__(/*! ./Athena_PM_Mobility/Pages/My_List_Tile/CorrectiveActionsTile.page */ "./build.definitions/Athena_PM_Mobility/Pages/My_List_Tile/CorrectiveActionsTile.page")
let athena_pm_mobility_pages_my_list_tile_detail_page = __webpack_require__(/*! ./Athena_PM_Mobility/Pages/My_List_Tile/Detail.page */ "./build.definitions/Athena_PM_Mobility/Pages/My_List_Tile/Detail.page")
let athena_pm_mobility_pages_my_list_tile_headertile_page = __webpack_require__(/*! ./Athena_PM_Mobility/Pages/My_List_Tile/HeaderTile.page */ "./build.definitions/Athena_PM_Mobility/Pages/My_List_Tile/HeaderTile.page")
let athena_pm_mobility_pages_my_list_tile_my_list_page = __webpack_require__(/*! ./Athena_PM_Mobility/Pages/My_List_Tile/My_List.page */ "./build.definitions/Athena_PM_Mobility/Pages/My_List_Tile/My_List.page")
let athena_pm_mobility_pages_my_list_tile_pointage_create_page = __webpack_require__(/*! ./Athena_PM_Mobility/Pages/My_List_Tile/Pointage_create.page */ "./build.definitions/Athena_PM_Mobility/Pages/My_List_Tile/Pointage_create.page")
let athena_pm_mobility_pages_my_list_tile_pointmesurelist_page = __webpack_require__(/*! ./Athena_PM_Mobility/Pages/My_List_Tile/PointMesureList.page */ "./build.definitions/Athena_PM_Mobility/Pages/My_List_Tile/PointMesureList.page")
let athena_pm_mobility_pages_my_list_tile_preventiveactionstile_page = __webpack_require__(/*! ./Athena_PM_Mobility/Pages/My_List_Tile/PreventiveActionsTile.page */ "./build.definitions/Athena_PM_Mobility/Pages/My_List_Tile/PreventiveActionsTile.page")
let athena_pm_mobility_pages_my_list_tile_releve_create_page = __webpack_require__(/*! ./Athena_PM_Mobility/Pages/My_List_Tile/Releve_create.page */ "./build.definitions/Athena_PM_Mobility/Pages/My_List_Tile/Releve_create.page")
let athena_pm_mobility_pages_my_list_tile_report_tile_page = __webpack_require__(/*! ./Athena_PM_Mobility/Pages/My_List_Tile/Report_Tile.page */ "./build.definitions/Athena_PM_Mobility/Pages/My_List_Tile/Report_Tile.page")
let athena_pm_mobility_pages_my_list_tile_showdocmeslist_page = __webpack_require__(/*! ./Athena_PM_Mobility/Pages/My_List_Tile/ShowDocMesList.page */ "./build.definitions/Athena_PM_Mobility/Pages/My_List_Tile/ShowDocMesList.page")
let athena_pm_mobility_pages_my_list_tile_showpointagelist_page = __webpack_require__(/*! ./Athena_PM_Mobility/Pages/My_List_Tile/ShowPointageList.page */ "./build.definitions/Athena_PM_Mobility/Pages/My_List_Tile/ShowPointageList.page")
let athena_pm_mobility_pages_my_list_tile_timetile_page = __webpack_require__(/*! ./Athena_PM_Mobility/Pages/My_List_Tile/TimeTile.page */ "./build.definitions/Athena_PM_Mobility/Pages/My_List_Tile/TimeTile.page")
let athena_pm_mobility_pages_operation_selection_tile_filters_page = __webpack_require__(/*! ./Athena_PM_Mobility/Pages/Operation_Selection_Tile/Filters.page */ "./build.definitions/Athena_PM_Mobility/Pages/Operation_Selection_Tile/Filters.page")
let athena_pm_mobility_pages_operation_selection_tile_selectionoperations_page = __webpack_require__(/*! ./Athena_PM_Mobility/Pages/Operation_Selection_Tile/SelectionOperations.page */ "./build.definitions/Athena_PM_Mobility/Pages/Operation_Selection_Tile/SelectionOperations.page")
let athena_pm_mobility_rules_appupdatefailure_js = __webpack_require__(/*! ./Athena_PM_Mobility/Rules/AppUpdateFailure.js */ "./build.definitions/Athena_PM_Mobility/Rules/AppUpdateFailure.js")
let athena_pm_mobility_rules_appupdatesuccess_js = __webpack_require__(/*! ./Athena_PM_Mobility/Rules/AppUpdateSuccess.js */ "./build.definitions/Athena_PM_Mobility/Rules/AppUpdateSuccess.js")
let athena_pm_mobility_rules_connectivitystatus_js = __webpack_require__(/*! ./Athena_PM_Mobility/Rules/ConnectivityStatus.js */ "./build.definitions/Athena_PM_Mobility/Rules/ConnectivityStatus.js")
let athena_pm_mobility_rules_errorarchive_errorarchive_checkforsyncerror_js = __webpack_require__(/*! ./Athena_PM_Mobility/Rules/ErrorArchive/ErrorArchive_CheckForSyncError.js */ "./build.definitions/Athena_PM_Mobility/Rules/ErrorArchive/ErrorArchive_CheckForSyncError.js")
let athena_pm_mobility_rules_my_list_tile_alerticon_js = __webpack_require__(/*! ./Athena_PM_Mobility/Rules/My_List_Tile/AlertIcon.js */ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/AlertIcon.js")
let athena_pm_mobility_rules_my_list_tile_conclusionedate_js = __webpack_require__(/*! ./Athena_PM_Mobility/Rules/My_List_Tile/ConclusionEDate.js */ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/ConclusionEDate.js")
let athena_pm_mobility_rules_my_list_tile_correctiveswitchaction_js = __webpack_require__(/*! ./Athena_PM_Mobility/Rules/My_List_Tile/CorrectiveSwitchAction.js */ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/CorrectiveSwitchAction.js")
let athena_pm_mobility_rules_my_list_tile_create_releve_js = __webpack_require__(/*! ./Athena_PM_Mobility/Rules/My_List_Tile/Create_releve.js */ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/Create_releve.js")
let athena_pm_mobility_rules_my_list_tile_createpointage_js = __webpack_require__(/*! ./Athena_PM_Mobility/Rules/My_List_Tile/CreatePointage.js */ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/CreatePointage.js")
let athena_pm_mobility_rules_my_list_tile_createreservation_js = __webpack_require__(/*! ./Athena_PM_Mobility/Rules/My_List_Tile/CreateReservation.js */ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/CreateReservation.js")
let athena_pm_mobility_rules_my_list_tile_doc_mesure_data_js = __webpack_require__(/*! ./Athena_PM_Mobility/Rules/My_List_Tile/Doc_mesure_Data.js */ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/Doc_mesure_Data.js")
let athena_pm_mobility_rules_my_list_tile_editmultiselectmode_js = __webpack_require__(/*! ./Athena_PM_Mobility/Rules/My_List_Tile/EditMultiSelectMode.js */ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/EditMultiSelectMode.js")
let athena_pm_mobility_rules_my_list_tile_materialdata_js = __webpack_require__(/*! ./Athena_PM_Mobility/Rules/My_List_Tile/MaterialData.js */ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/MaterialData.js")
let athena_pm_mobility_rules_my_list_tile_onpressstatusicon_js = __webpack_require__(/*! ./Athena_PM_Mobility/Rules/My_List_Tile/OnPressStatusIcon.js */ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/OnPressStatusIcon.js")
let athena_pm_mobility_rules_my_list_tile_ouvertureetime_js = __webpack_require__(/*! ./Athena_PM_Mobility/Rules/My_List_Tile/OuvertureETime.js */ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/OuvertureETime.js")
let athena_pm_mobility_rules_my_list_tile_ouverturesdate_js = __webpack_require__(/*! ./Athena_PM_Mobility/Rules/My_List_Tile/OuvertureSDate.js */ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/OuvertureSDate.js")
let athena_pm_mobility_rules_my_list_tile_ouverturestime_js = __webpack_require__(/*! ./Athena_PM_Mobility/Rules/My_List_Tile/OuvertureSTime.js */ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/OuvertureSTime.js")
let athena_pm_mobility_rules_my_list_tile_overflowbuttonsdata_js = __webpack_require__(/*! ./Athena_PM_Mobility/Rules/My_List_Tile/OverflowButtonsData.js */ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/OverflowButtonsData.js")
let athena_pm_mobility_rules_my_list_tile_pointmesurelist_js = __webpack_require__(/*! ./Athena_PM_Mobility/Rules/My_List_Tile/PointMesureList.js */ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/PointMesureList.js")
let athena_pm_mobility_rules_my_list_tile_pre_actions_save_js = __webpack_require__(/*! ./Athena_PM_Mobility/Rules/My_List_Tile/Pre_Actions_Save.js */ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/Pre_Actions_Save.js")
let athena_pm_mobility_rules_my_list_tile_preventiveswitchaction_js = __webpack_require__(/*! ./Athena_PM_Mobility/Rules/My_List_Tile/PreventiveSwitchAction.js */ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/PreventiveSwitchAction.js")
let athena_pm_mobility_rules_my_list_tile_refreshlist_js = __webpack_require__(/*! ./Athena_PM_Mobility/Rules/My_List_Tile/RefreshList.js */ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/RefreshList.js")
let athena_pm_mobility_rules_my_list_tile_releve_deleteconfirmation_js = __webpack_require__(/*! ./Athena_PM_Mobility/Rules/My_List_Tile/releve_DeleteConfirmation.js */ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/releve_DeleteConfirmation.js")
let athena_pm_mobility_rules_my_list_tile_reservation_deleteconfirmation_js = __webpack_require__(/*! ./Athena_PM_Mobility/Rules/My_List_Tile/Reservation_DeleteConfirmation.js */ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/Reservation_DeleteConfirmation.js")
let athena_pm_mobility_rules_my_list_tile_saisirpointmesure_js = __webpack_require__(/*! ./Athena_PM_Mobility/Rules/My_List_Tile/SaisirPointMesure.js */ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/SaisirPointMesure.js")
let athena_pm_mobility_rules_my_list_tile_save_report_js = __webpack_require__(/*! ./Athena_PM_Mobility/Rules/My_List_Tile/Save_Report.js */ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/Save_Report.js")
let athena_pm_mobility_rules_my_list_tile_save_time_js = __webpack_require__(/*! ./Athena_PM_Mobility/Rules/My_List_Tile/Save_Time.js */ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/Save_Time.js")
let athena_pm_mobility_rules_my_list_tile_savedetails_js = __webpack_require__(/*! ./Athena_PM_Mobility/Rules/My_List_Tile/SaveDetails.js */ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/SaveDetails.js")
let athena_pm_mobility_rules_my_list_tile_setvaluedatefrom_js = __webpack_require__(/*! ./Athena_PM_Mobility/Rules/My_List_Tile/SetValueDateFrom.js */ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/SetValueDateFrom.js")
let athena_pm_mobility_rules_my_list_tile_setvaluedateto_js = __webpack_require__(/*! ./Athena_PM_Mobility/Rules/My_List_Tile/SetValueDateTo.js */ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/SetValueDateTo.js")
let athena_pm_mobility_rules_my_list_tile_sous_op_data_js = __webpack_require__(/*! ./Athena_PM_Mobility/Rules/My_List_Tile/Sous_OP_Data.js */ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/Sous_OP_Data.js")
let athena_pm_mobility_rules_my_list_tile_sousopstatusicon_js = __webpack_require__(/*! ./Athena_PM_Mobility/Rules/My_List_Tile/SousOpStatusIcon.js */ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/SousOpStatusIcon.js")
let athena_pm_mobility_rules_my_list_tile_sousopstatusiconstyle_js = __webpack_require__(/*! ./Athena_PM_Mobility/Rules/My_List_Tile/SousOpStatusIconStyle.js */ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/SousOpStatusIconStyle.js")
let athena_pm_mobility_rules_my_list_tile_statusdonecheck_js = __webpack_require__(/*! ./Athena_PM_Mobility/Rules/My_List_Tile/statusDonecheck.js */ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/statusDonecheck.js")
let athena_pm_mobility_rules_my_list_tile_statusnotdonecheck_js = __webpack_require__(/*! ./Athena_PM_Mobility/Rules/My_List_Tile/statusNotDonecheck.js */ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/statusNotDonecheck.js")
let athena_pm_mobility_rules_my_list_tile_statuspartlydonecheck_js = __webpack_require__(/*! ./Athena_PM_Mobility/Rules/My_List_Tile/statusPartlyDonecheck.js */ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/statusPartlyDonecheck.js")
let athena_pm_mobility_rules_my_list_tile_statusstyle_js = __webpack_require__(/*! ./Athena_PM_Mobility/Rules/My_List_Tile/StatusStyle.js */ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/StatusStyle.js")
let athena_pm_mobility_rules_my_list_tile_styestartdate_js = __webpack_require__(/*! ./Athena_PM_Mobility/Rules/My_List_Tile/StyeStartDate.js */ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/StyeStartDate.js")
let athena_pm_mobility_rules_my_list_tile_switchsegmentedcorrective_js = __webpack_require__(/*! ./Athena_PM_Mobility/Rules/My_List_Tile/switchSegmentedCorrective.js */ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/switchSegmentedCorrective.js")
let athena_pm_mobility_rules_my_list_tile_switchsegmentedpreventive_js = __webpack_require__(/*! ./Athena_PM_Mobility/Rules/My_List_Tile/switchSegmentedPreventive.js */ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/switchSegmentedPreventive.js")
let athena_pm_mobility_rules_my_list_tile_timetiledata_js = __webpack_require__(/*! ./Athena_PM_Mobility/Rules/My_List_Tile/TimeTileData.js */ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/TimeTileData.js")
let athena_pm_mobility_rules_my_list_tile_undefinedvalidationcontrol_js = __webpack_require__(/*! ./Athena_PM_Mobility/Rules/My_List_Tile/undefinedValidationcontrol.js */ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/undefinedValidationcontrol.js")
let athena_pm_mobility_rules_my_list_tile_unlockoperations_js = __webpack_require__(/*! ./Athena_PM_Mobility/Rules/My_List_Tile/UnlockOperations.js */ "./build.definitions/Athena_PM_Mobility/Rules/My_List_Tile/UnlockOperations.js")
let athena_pm_mobility_rules_onwillupdate_js = __webpack_require__(/*! ./Athena_PM_Mobility/Rules/OnWillUpdate.js */ "./build.definitions/Athena_PM_Mobility/Rules/OnWillUpdate.js")
let athena_pm_mobility_rules_operation_selection_tile_funlocationdata_js = __webpack_require__(/*! ./Athena_PM_Mobility/Rules/Operation_Selection_Tile/FunLocationData.js */ "./build.definitions/Athena_PM_Mobility/Rules/Operation_Selection_Tile/FunLocationData.js")
let athena_pm_mobility_rules_operation_selection_tile_gr_planner_validation_js = __webpack_require__(/*! ./Athena_PM_Mobility/Rules/Operation_Selection_Tile/Gr_Planner_Validation.js */ "./build.definitions/Athena_PM_Mobility/Rules/Operation_Selection_Tile/Gr_Planner_Validation.js")
let athena_pm_mobility_rules_operation_selection_tile_lockoperations_js = __webpack_require__(/*! ./Athena_PM_Mobility/Rules/Operation_Selection_Tile/LockOperations.js */ "./build.definitions/Athena_PM_Mobility/Rules/Operation_Selection_Tile/LockOperations.js")
let athena_pm_mobility_rules_operation_selection_tile_ordernumdata_js = __webpack_require__(/*! ./Athena_PM_Mobility/Rules/Operation_Selection_Tile/OrderNumData.js */ "./build.definitions/Athena_PM_Mobility/Rules/Operation_Selection_Tile/OrderNumData.js")
let athena_pm_mobility_rules_operation_selection_tile_ordertypedata_js = __webpack_require__(/*! ./Athena_PM_Mobility/Rules/Operation_Selection_Tile/OrderTypeData.js */ "./build.definitions/Athena_PM_Mobility/Rules/Operation_Selection_Tile/OrderTypeData.js")
let athena_pm_mobility_rules_operation_selection_tile_plannergroupdata_js = __webpack_require__(/*! ./Athena_PM_Mobility/Rules/Operation_Selection_Tile/PlannerGroupData.js */ "./build.definitions/Athena_PM_Mobility/Rules/Operation_Selection_Tile/PlannerGroupData.js")
let athena_pm_mobility_rules_operation_selection_tile_postresponsabledata_js = __webpack_require__(/*! ./Athena_PM_Mobility/Rules/Operation_Selection_Tile/PostResponsableData.js */ "./build.definitions/Athena_PM_Mobility/Rules/Operation_Selection_Tile/PostResponsableData.js")
let athena_pm_mobility_rules_operation_selection_tile_selectiondata_js = __webpack_require__(/*! ./Athena_PM_Mobility/Rules/Operation_Selection_Tile/selectiondata.js */ "./build.definitions/Athena_PM_Mobility/Rules/Operation_Selection_Tile/selectiondata.js")
let athena_pm_mobility_rules_operation_selection_tile_stylestartdate_js = __webpack_require__(/*! ./Athena_PM_Mobility/Rules/Operation_Selection_Tile/StyleStartDate.js */ "./build.definitions/Athena_PM_Mobility/Rules/Operation_Selection_Tile/StyleStartDate.js")
let athena_pm_mobility_rules_operation_selection_tile_validationmessage_js = __webpack_require__(/*! ./Athena_PM_Mobility/Rules/Operation_Selection_Tile/ValidationMessage.js */ "./build.definitions/Athena_PM_Mobility/Rules/Operation_Selection_Tile/ValidationMessage.js")
let athena_pm_mobility_rules_operationselectionverifyconn_js = __webpack_require__(/*! ./Athena_PM_Mobility/Rules/OperationSelectionVerifyConn.js */ "./build.definitions/Athena_PM_Mobility/Rules/OperationSelectionVerifyConn.js")
let athena_pm_mobility_rules_resetappsettingsandlogout_js = __webpack_require__(/*! ./Athena_PM_Mobility/Rules/ResetAppSettingsAndLogout.js */ "./build.definitions/Athena_PM_Mobility/Rules/ResetAppSettingsAndLogout.js")
let athena_pm_mobility_services_pm_mobility_athena_service = __webpack_require__(/*! ./Athena_PM_Mobility/Services/PM_Mobility_Athena.service */ "./build.definitions/Athena_PM_Mobility/Services/PM_Mobility_Athena.service")
let athena_pm_mobility_styles_styles_css = __webpack_require__(/*! ./Athena_PM_Mobility/Styles/Styles.css */ "./build.definitions/Athena_PM_Mobility/Styles/Styles.css")
let athena_pm_mobility_styles_styles_less = __webpack_require__(/*! ./Athena_PM_Mobility/Styles/Styles.less */ "./build.definitions/Athena_PM_Mobility/Styles/Styles.less")
let athena_pm_mobility_styles_styles_light_css = __webpack_require__(/*! ./Athena_PM_Mobility/Styles/Styles.light.css */ "./build.definitions/Athena_PM_Mobility/Styles/Styles.light.css")
let athena_pm_mobility_styles_styles_light_json = __webpack_require__(/*! ./Athena_PM_Mobility/Styles/Styles.light.json */ "./build.definitions/Athena_PM_Mobility/Styles/Styles.light.json")
let athena_pm_mobility_styles_styles_light_nss = __webpack_require__(/*! ./Athena_PM_Mobility/Styles/Styles.light.nss */ "./build.definitions/Athena_PM_Mobility/Styles/Styles.light.nss")
let tsconfig_json = __webpack_require__(/*! ./tsconfig.json */ "./build.definitions/tsconfig.json")
let version_mdkbundlerversion = __webpack_require__(/*! ./version.mdkbundlerversion */ "./build.definitions/version.mdkbundlerversion")

module.exports = {
	application_app : application_app,
	athena_pm_mobility_actions_appupdate_action : athena_pm_mobility_actions_appupdate_action,
	athena_pm_mobility_actions_appupdatefailuremessage_action : athena_pm_mobility_actions_appupdatefailuremessage_action,
	athena_pm_mobility_actions_appupdateprogressbanner_action : athena_pm_mobility_actions_appupdateprogressbanner_action,
	athena_pm_mobility_actions_appupdatesuccessmessage_action : athena_pm_mobility_actions_appupdatesuccessmessage_action,
	athena_pm_mobility_actions_closepage_action : athena_pm_mobility_actions_closepage_action,
	athena_pm_mobility_actions_conn_off_message_action : athena_pm_mobility_actions_conn_off_message_action,
	athena_pm_mobility_actions_conn_on_message_action : athena_pm_mobility_actions_conn_on_message_action,
	athena_pm_mobility_actions_errorarchive_errorarchive_syncfailure_action : athena_pm_mobility_actions_errorarchive_errorarchive_syncfailure_action,
	athena_pm_mobility_actions_errorarchive_navtoerrorarchive_detail_action : athena_pm_mobility_actions_errorarchive_navtoerrorarchive_detail_action,
	athena_pm_mobility_actions_errorarchive_navtoerrorarchive_list_action : athena_pm_mobility_actions_errorarchive_navtoerrorarchive_list_action,
	athena_pm_mobility_actions_logout_action : athena_pm_mobility_actions_logout_action,
	athena_pm_mobility_actions_logoutmessage_action : athena_pm_mobility_actions_logoutmessage_action,
	athena_pm_mobility_actions_my_list_tile_createpointage_action : athena_pm_mobility_actions_my_list_tile_createpointage_action,
	athena_pm_mobility_actions_my_list_tile_createreleve_action : athena_pm_mobility_actions_my_list_tile_createreleve_action,
	athena_pm_mobility_actions_my_list_tile_createreservation_action : athena_pm_mobility_actions_my_list_tile_createreservation_action,
	athena_pm_mobility_actions_my_list_tile_deleteconfirmation_action : athena_pm_mobility_actions_my_list_tile_deleteconfirmation_action,
	athena_pm_mobility_actions_my_list_tile_detaildatesvalidation_action : athena_pm_mobility_actions_my_list_tile_detaildatesvalidation_action,
	athena_pm_mobility_actions_my_list_tile_lenvalidationmessage_action : athena_pm_mobility_actions_my_list_tile_lenvalidationmessage_action,
	athena_pm_mobility_actions_my_list_tile_natopointmesurelist_action : athena_pm_mobility_actions_my_list_tile_natopointmesurelist_action,
	athena_pm_mobility_actions_my_list_tile_navtoconclusiontile_action : athena_pm_mobility_actions_my_list_tile_navtoconclusiontile_action,
	athena_pm_mobility_actions_my_list_tile_navtodetailpage_action : athena_pm_mobility_actions_my_list_tile_navtodetailpage_action,
	athena_pm_mobility_actions_my_list_tile_navtoheadertilepage_action : athena_pm_mobility_actions_my_list_tile_navtoheadertilepage_action,
	athena_pm_mobility_actions_my_list_tile_navtopointagecreatepage_action : athena_pm_mobility_actions_my_list_tile_navtopointagecreatepage_action,
	athena_pm_mobility_actions_my_list_tile_navtopointagelistpage_action : athena_pm_mobility_actions_my_list_tile_navtopointagelistpage_action,
	athena_pm_mobility_actions_my_list_tile_navtopreventiveactionstile_action : athena_pm_mobility_actions_my_list_tile_navtopreventiveactionstile_action,
	athena_pm_mobility_actions_my_list_tile_navtorelevecreatepage_action : athena_pm_mobility_actions_my_list_tile_navtorelevecreatepage_action,
	athena_pm_mobility_actions_my_list_tile_navtoreporttile_action : athena_pm_mobility_actions_my_list_tile_navtoreporttile_action,
	athena_pm_mobility_actions_my_list_tile_navtoshowdocmespage_action : athena_pm_mobility_actions_my_list_tile_navtoshowdocmespage_action,
	athena_pm_mobility_actions_my_list_tile_navtotiletile_action : athena_pm_mobility_actions_my_list_tile_navtotiletile_action,
	athena_pm_mobility_actions_my_list_tile_op_selection_control_action : athena_pm_mobility_actions_my_list_tile_op_selection_control_action,
	athena_pm_mobility_actions_my_list_tile_operationunlockmessage_action : athena_pm_mobility_actions_my_list_tile_operationunlockmessage_action,
	athena_pm_mobility_actions_my_list_tile_pointmesureexecutionmessage_action : athena_pm_mobility_actions_my_list_tile_pointmesureexecutionmessage_action,
	athena_pm_mobility_actions_my_list_tile_pointmesurenavigationmessage_action : athena_pm_mobility_actions_my_list_tile_pointmesurenavigationmessage_action,
	athena_pm_mobility_actions_my_list_tile_prev_actionssavesuccessmessage_action : athena_pm_mobility_actions_my_list_tile_prev_actionssavesuccessmessage_action,
	athena_pm_mobility_actions_my_list_tile_relevedeleteconfirmation_action : athena_pm_mobility_actions_my_list_tile_relevedeleteconfirmation_action,
	athena_pm_mobility_actions_my_list_tile_reportsavesuccessmessage_action : athena_pm_mobility_actions_my_list_tile_reportsavesuccessmessage_action,
	athena_pm_mobility_actions_my_list_tile_reporttilevlidationmessage_action : athena_pm_mobility_actions_my_list_tile_reporttilevlidationmessage_action,
	athena_pm_mobility_actions_my_list_tile_timesavesuccessmessage_action : athena_pm_mobility_actions_my_list_tile_timesavesuccessmessage_action,
	athena_pm_mobility_actions_my_list_tile_undefinedvalidationmessage_action : athena_pm_mobility_actions_my_list_tile_undefinedvalidationmessage_action,
	athena_pm_mobility_actions_my_list_tile_validationmessage_action : athena_pm_mobility_actions_my_list_tile_validationmessage_action,
	athena_pm_mobility_actions_navtofilterspage_action : athena_pm_mobility_actions_navtofilterspage_action,
	athena_pm_mobility_actions_navtomylisttile_action : athena_pm_mobility_actions_navtomylisttile_action,
	athena_pm_mobility_actions_onwillupdate_action : athena_pm_mobility_actions_onwillupdate_action,
	athena_pm_mobility_actions_operation_selection_tile_gr_plan_control_message_action : athena_pm_mobility_actions_operation_selection_tile_gr_plan_control_message_action,
	athena_pm_mobility_actions_operation_selection_tile_navtooperationsselectionpage_action : athena_pm_mobility_actions_operation_selection_tile_navtooperationsselectionpage_action,
	athena_pm_mobility_actions_operation_selection_tile_op_validation_control_message_action : athena_pm_mobility_actions_operation_selection_tile_op_validation_control_message_action,
	athena_pm_mobility_actions_operation_selection_tile_operationdownloadmessage_action : athena_pm_mobility_actions_operation_selection_tile_operationdownloadmessage_action,
	athena_pm_mobility_actions_operation_selection_tile_poste_control_message_action : athena_pm_mobility_actions_operation_selection_tile_poste_control_message_action,
	athena_pm_mobility_actions_operationselectionverifyconn_action : athena_pm_mobility_actions_operationselectionverifyconn_action,
	athena_pm_mobility_actions_service_closeoffline_action : athena_pm_mobility_actions_service_closeoffline_action,
	athena_pm_mobility_actions_service_closeofflinefailuremessage_action : athena_pm_mobility_actions_service_closeofflinefailuremessage_action,
	athena_pm_mobility_actions_service_closeofflinesuccessmessage_action : athena_pm_mobility_actions_service_closeofflinesuccessmessage_action,
	athena_pm_mobility_actions_service_downloadoffline_action : athena_pm_mobility_actions_service_downloadoffline_action,
	athena_pm_mobility_actions_service_downloadstartedmessage_action : athena_pm_mobility_actions_service_downloadstartedmessage_action,
	athena_pm_mobility_actions_service_initializeoffline_action : athena_pm_mobility_actions_service_initializeoffline_action,
	athena_pm_mobility_actions_service_initializeofflinefailuremessage_action : athena_pm_mobility_actions_service_initializeofflinefailuremessage_action,
	athena_pm_mobility_actions_service_initializeofflinesuccessmessage_action : athena_pm_mobility_actions_service_initializeofflinesuccessmessage_action,
	athena_pm_mobility_actions_service_syncfailuremessage_action : athena_pm_mobility_actions_service_syncfailuremessage_action,
	athena_pm_mobility_actions_service_syncstartedmessage_action : athena_pm_mobility_actions_service_syncstartedmessage_action,
	athena_pm_mobility_actions_service_syncsuccessmessage_action : athena_pm_mobility_actions_service_syncsuccessmessage_action,
	athena_pm_mobility_actions_service_uploadoffline_action : athena_pm_mobility_actions_service_uploadoffline_action,
	athena_pm_mobility_globals_appdefinition_version_global : athena_pm_mobility_globals_appdefinition_version_global,
	athena_pm_mobility_i18n_i18n_properties : athena_pm_mobility_i18n_i18n_properties,
	athena_pm_mobility_images_done_png : athena_pm_mobility_images_done_png,
	athena_pm_mobility_images_oip_jpg : athena_pm_mobility_images_oip_jpg,
	athena_pm_mobility_jsconfig_json : athena_pm_mobility_jsconfig_json,
	athena_pm_mobility_pages_errorarchive_errorarchive_detail_page : athena_pm_mobility_pages_errorarchive_errorarchive_detail_page,
	athena_pm_mobility_pages_errorarchive_errorarchive_list_page : athena_pm_mobility_pages_errorarchive_errorarchive_list_page,
	athena_pm_mobility_pages_main_page : athena_pm_mobility_pages_main_page,
	athena_pm_mobility_pages_my_list_tile_conclusiontile_page : athena_pm_mobility_pages_my_list_tile_conclusiontile_page,
	athena_pm_mobility_pages_my_list_tile_correctiveactionstile_page : athena_pm_mobility_pages_my_list_tile_correctiveactionstile_page,
	athena_pm_mobility_pages_my_list_tile_detail_page : athena_pm_mobility_pages_my_list_tile_detail_page,
	athena_pm_mobility_pages_my_list_tile_headertile_page : athena_pm_mobility_pages_my_list_tile_headertile_page,
	athena_pm_mobility_pages_my_list_tile_my_list_page : athena_pm_mobility_pages_my_list_tile_my_list_page,
	athena_pm_mobility_pages_my_list_tile_pointage_create_page : athena_pm_mobility_pages_my_list_tile_pointage_create_page,
	athena_pm_mobility_pages_my_list_tile_pointmesurelist_page : athena_pm_mobility_pages_my_list_tile_pointmesurelist_page,
	athena_pm_mobility_pages_my_list_tile_preventiveactionstile_page : athena_pm_mobility_pages_my_list_tile_preventiveactionstile_page,
	athena_pm_mobility_pages_my_list_tile_releve_create_page : athena_pm_mobility_pages_my_list_tile_releve_create_page,
	athena_pm_mobility_pages_my_list_tile_report_tile_page : athena_pm_mobility_pages_my_list_tile_report_tile_page,
	athena_pm_mobility_pages_my_list_tile_showdocmeslist_page : athena_pm_mobility_pages_my_list_tile_showdocmeslist_page,
	athena_pm_mobility_pages_my_list_tile_showpointagelist_page : athena_pm_mobility_pages_my_list_tile_showpointagelist_page,
	athena_pm_mobility_pages_my_list_tile_timetile_page : athena_pm_mobility_pages_my_list_tile_timetile_page,
	athena_pm_mobility_pages_operation_selection_tile_filters_page : athena_pm_mobility_pages_operation_selection_tile_filters_page,
	athena_pm_mobility_pages_operation_selection_tile_selectionoperations_page : athena_pm_mobility_pages_operation_selection_tile_selectionoperations_page,
	athena_pm_mobility_rules_appupdatefailure_js : athena_pm_mobility_rules_appupdatefailure_js,
	athena_pm_mobility_rules_appupdatesuccess_js : athena_pm_mobility_rules_appupdatesuccess_js,
	athena_pm_mobility_rules_connectivitystatus_js : athena_pm_mobility_rules_connectivitystatus_js,
	athena_pm_mobility_rules_errorarchive_errorarchive_checkforsyncerror_js : athena_pm_mobility_rules_errorarchive_errorarchive_checkforsyncerror_js,
	athena_pm_mobility_rules_my_list_tile_alerticon_js : athena_pm_mobility_rules_my_list_tile_alerticon_js,
	athena_pm_mobility_rules_my_list_tile_conclusionedate_js : athena_pm_mobility_rules_my_list_tile_conclusionedate_js,
	athena_pm_mobility_rules_my_list_tile_correctiveswitchaction_js : athena_pm_mobility_rules_my_list_tile_correctiveswitchaction_js,
	athena_pm_mobility_rules_my_list_tile_create_releve_js : athena_pm_mobility_rules_my_list_tile_create_releve_js,
	athena_pm_mobility_rules_my_list_tile_createpointage_js : athena_pm_mobility_rules_my_list_tile_createpointage_js,
	athena_pm_mobility_rules_my_list_tile_createreservation_js : athena_pm_mobility_rules_my_list_tile_createreservation_js,
	athena_pm_mobility_rules_my_list_tile_doc_mesure_data_js : athena_pm_mobility_rules_my_list_tile_doc_mesure_data_js,
	athena_pm_mobility_rules_my_list_tile_editmultiselectmode_js : athena_pm_mobility_rules_my_list_tile_editmultiselectmode_js,
	athena_pm_mobility_rules_my_list_tile_materialdata_js : athena_pm_mobility_rules_my_list_tile_materialdata_js,
	athena_pm_mobility_rules_my_list_tile_onpressstatusicon_js : athena_pm_mobility_rules_my_list_tile_onpressstatusicon_js,
	athena_pm_mobility_rules_my_list_tile_ouvertureetime_js : athena_pm_mobility_rules_my_list_tile_ouvertureetime_js,
	athena_pm_mobility_rules_my_list_tile_ouverturesdate_js : athena_pm_mobility_rules_my_list_tile_ouverturesdate_js,
	athena_pm_mobility_rules_my_list_tile_ouverturestime_js : athena_pm_mobility_rules_my_list_tile_ouverturestime_js,
	athena_pm_mobility_rules_my_list_tile_overflowbuttonsdata_js : athena_pm_mobility_rules_my_list_tile_overflowbuttonsdata_js,
	athena_pm_mobility_rules_my_list_tile_pointmesurelist_js : athena_pm_mobility_rules_my_list_tile_pointmesurelist_js,
	athena_pm_mobility_rules_my_list_tile_pre_actions_save_js : athena_pm_mobility_rules_my_list_tile_pre_actions_save_js,
	athena_pm_mobility_rules_my_list_tile_preventiveswitchaction_js : athena_pm_mobility_rules_my_list_tile_preventiveswitchaction_js,
	athena_pm_mobility_rules_my_list_tile_refreshlist_js : athena_pm_mobility_rules_my_list_tile_refreshlist_js,
	athena_pm_mobility_rules_my_list_tile_releve_deleteconfirmation_js : athena_pm_mobility_rules_my_list_tile_releve_deleteconfirmation_js,
	athena_pm_mobility_rules_my_list_tile_reservation_deleteconfirmation_js : athena_pm_mobility_rules_my_list_tile_reservation_deleteconfirmation_js,
	athena_pm_mobility_rules_my_list_tile_saisirpointmesure_js : athena_pm_mobility_rules_my_list_tile_saisirpointmesure_js,
	athena_pm_mobility_rules_my_list_tile_save_report_js : athena_pm_mobility_rules_my_list_tile_save_report_js,
	athena_pm_mobility_rules_my_list_tile_save_time_js : athena_pm_mobility_rules_my_list_tile_save_time_js,
	athena_pm_mobility_rules_my_list_tile_savedetails_js : athena_pm_mobility_rules_my_list_tile_savedetails_js,
	athena_pm_mobility_rules_my_list_tile_setvaluedatefrom_js : athena_pm_mobility_rules_my_list_tile_setvaluedatefrom_js,
	athena_pm_mobility_rules_my_list_tile_setvaluedateto_js : athena_pm_mobility_rules_my_list_tile_setvaluedateto_js,
	athena_pm_mobility_rules_my_list_tile_sous_op_data_js : athena_pm_mobility_rules_my_list_tile_sous_op_data_js,
	athena_pm_mobility_rules_my_list_tile_sousopstatusicon_js : athena_pm_mobility_rules_my_list_tile_sousopstatusicon_js,
	athena_pm_mobility_rules_my_list_tile_sousopstatusiconstyle_js : athena_pm_mobility_rules_my_list_tile_sousopstatusiconstyle_js,
	athena_pm_mobility_rules_my_list_tile_statusdonecheck_js : athena_pm_mobility_rules_my_list_tile_statusdonecheck_js,
	athena_pm_mobility_rules_my_list_tile_statusnotdonecheck_js : athena_pm_mobility_rules_my_list_tile_statusnotdonecheck_js,
	athena_pm_mobility_rules_my_list_tile_statuspartlydonecheck_js : athena_pm_mobility_rules_my_list_tile_statuspartlydonecheck_js,
	athena_pm_mobility_rules_my_list_tile_statusstyle_js : athena_pm_mobility_rules_my_list_tile_statusstyle_js,
	athena_pm_mobility_rules_my_list_tile_styestartdate_js : athena_pm_mobility_rules_my_list_tile_styestartdate_js,
	athena_pm_mobility_rules_my_list_tile_switchsegmentedcorrective_js : athena_pm_mobility_rules_my_list_tile_switchsegmentedcorrective_js,
	athena_pm_mobility_rules_my_list_tile_switchsegmentedpreventive_js : athena_pm_mobility_rules_my_list_tile_switchsegmentedpreventive_js,
	athena_pm_mobility_rules_my_list_tile_timetiledata_js : athena_pm_mobility_rules_my_list_tile_timetiledata_js,
	athena_pm_mobility_rules_my_list_tile_undefinedvalidationcontrol_js : athena_pm_mobility_rules_my_list_tile_undefinedvalidationcontrol_js,
	athena_pm_mobility_rules_my_list_tile_unlockoperations_js : athena_pm_mobility_rules_my_list_tile_unlockoperations_js,
	athena_pm_mobility_rules_onwillupdate_js : athena_pm_mobility_rules_onwillupdate_js,
	athena_pm_mobility_rules_operation_selection_tile_funlocationdata_js : athena_pm_mobility_rules_operation_selection_tile_funlocationdata_js,
	athena_pm_mobility_rules_operation_selection_tile_gr_planner_validation_js : athena_pm_mobility_rules_operation_selection_tile_gr_planner_validation_js,
	athena_pm_mobility_rules_operation_selection_tile_lockoperations_js : athena_pm_mobility_rules_operation_selection_tile_lockoperations_js,
	athena_pm_mobility_rules_operation_selection_tile_ordernumdata_js : athena_pm_mobility_rules_operation_selection_tile_ordernumdata_js,
	athena_pm_mobility_rules_operation_selection_tile_ordertypedata_js : athena_pm_mobility_rules_operation_selection_tile_ordertypedata_js,
	athena_pm_mobility_rules_operation_selection_tile_plannergroupdata_js : athena_pm_mobility_rules_operation_selection_tile_plannergroupdata_js,
	athena_pm_mobility_rules_operation_selection_tile_postresponsabledata_js : athena_pm_mobility_rules_operation_selection_tile_postresponsabledata_js,
	athena_pm_mobility_rules_operation_selection_tile_selectiondata_js : athena_pm_mobility_rules_operation_selection_tile_selectiondata_js,
	athena_pm_mobility_rules_operation_selection_tile_stylestartdate_js : athena_pm_mobility_rules_operation_selection_tile_stylestartdate_js,
	athena_pm_mobility_rules_operation_selection_tile_validationmessage_js : athena_pm_mobility_rules_operation_selection_tile_validationmessage_js,
	athena_pm_mobility_rules_operationselectionverifyconn_js : athena_pm_mobility_rules_operationselectionverifyconn_js,
	athena_pm_mobility_rules_resetappsettingsandlogout_js : athena_pm_mobility_rules_resetappsettingsandlogout_js,
	athena_pm_mobility_services_pm_mobility_athena_service : athena_pm_mobility_services_pm_mobility_athena_service,
	athena_pm_mobility_styles_styles_css : athena_pm_mobility_styles_styles_css,
	athena_pm_mobility_styles_styles_less : athena_pm_mobility_styles_styles_less,
	athena_pm_mobility_styles_styles_light_css : athena_pm_mobility_styles_styles_light_css,
	athena_pm_mobility_styles_styles_light_json : athena_pm_mobility_styles_styles_light_json,
	athena_pm_mobility_styles_styles_light_nss : athena_pm_mobility_styles_styles_light_nss,
	tsconfig_json : tsconfig_json,
	version_mdkbundlerversion : version_mdkbundlerversion
}

/***/ }),

/***/ "./build.definitions/tsconfig.json":
/*!*****************************************!*\
  !*** ./build.definitions/tsconfig.json ***!
  \*****************************************/
/***/ ((module) => {

"use strict";
module.exports = JSON.parse('{"compilerOptions":{"target":"es2015","module":"esnext","moduleResolution":"node","lib":["es2018","dom"],"experimentalDecorators":true,"emitDecoratorMetadata":true,"removeComments":true,"inlineSourceMap":true,"noEmitOnError":false,"noEmitHelpers":true,"baseUrl":".","plugins":[{"transform":"@nativescript/webpack/dist/transformers/NativeClass","type":"raw"}]},"exclude":["node_modules"]}');

/***/ }),

/***/ "@nativescript/core":
/*!*************************************!*\
  !*** external "@nativescript/core" ***!
  \*************************************/
/***/ ((module) => {

"use strict";
module.exports = __WEBPACK_EXTERNAL_MODULE__nativescript_core__;

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module is referenced by other modules so it can't be inlined
/******/ 	var __webpack_exports__ = __webpack_require__("./build.definitions/application-index.js");
/******/ 	
/******/ 	return __webpack_exports__;
/******/ })()
;
});
//# sourceMappingURL=bundle.js.map