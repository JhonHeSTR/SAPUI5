sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
],
    /**
     * @param {typeof sap.ui.core.mvc.Controller} Controller
     */
    function (Controller, JSONModel) {
        "use strict";

        return Controller.extend("app.controller.MainView", {
            onInit: function () {
                let counter = 0;

                const oModel = new JSONModel({ counter });

                this.getView().setModel(oModel);
            },
            increment: function () {
                const oModel = this.getView().getModel();
                let counter = oModel.getProperty('/counter');
                oModel.setProperty('/counter', counter + 1);
                // console.log(oModel.getData()); // Muestra el contenido del Model
                // console.log(counter);
            },
            decrement: function () {
                const oModel = this.getView().getModel();
                let counter = oModel.getProperty('/counter');
                oModel.setProperty('/counter', counter - 1);
                // console.log(oModel.getData()); // Muestra el contenido del Model
                // console.log(counter);
            }
        });
    });
