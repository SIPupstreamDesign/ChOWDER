// タイムラインモジュールの追加
import { $Env } from "./gui/timeline/env.js";
import * as fnc from "./gui/timeline/fnc.js";
import { setupTimeline } from "./gui/timeline/timeline.js";

// 初期レイヤ追加関数モジュールの追加
import { addInitialLayers } from "./layer/layer.js";

// widgetモジュールの追加
import { addWidget } from "./widget/widget.js";

import { GuiTools } from '../../../GUI/GuiTools_new.js';

import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';

window.onload = function () {
    // グローバル変数の登録
    window.$Env = $Env;
    window.fnc = fnc;

    let initPosition = {
        coord: new itowns.Coordinates("EPSG:4326", 138.06381, 35.66447, 5000000),
        range: 5000000,

        // 全点群表示領域
        // coord: new itowns.Coordinates("EPSG:4326", 140.43676255327975, 0.36394758889496964, 5000000),
        // range: 55000000,

        // 台風の目
        // coord: new itowns.Coordinates("EPSG:4326", 139.66590989763503, 23.623750600283355, 5000000),
        // range: 1000000,
    };

    const viewerDiv = document.getElementById("viewerDiv");
    const view = new itowns.GlobeView(viewerDiv, initPosition);

    // TODO: DRACOで圧縮されたプラトーデータを表示する
    itowns.enableDracoLoader('../../draco/');
    window.draco = new DRACOLoader();
    draco.setDecoderPath('../../draco/');

    // Setup loading screen and debug menu
    setupLoadingScreen(viewerDiv, view, itowns);
    window.menuGlobe = new GuiTools('menuDiv', view, 350);

    const antisun1 = new itowns.THREE.HemisphereLight(0xffffff, 0xbbbbbb, 2.0);
    view.tileLayer.object3d.children[0] = antisun1;

    // タイムラインの追加
    setupTimeline(view);

    // 初期レイヤの追加
    addInitialLayers(initialLayers, view);

    // ウィジェットの追加
    addWidget(view, initPosition);

    // chOWDERとの連携
    injectChOWDER(view, viewerDiv);
}