export function addWidget(globeView, placement) {
    // ---------- NAVIGATION WIDGET : ----------
    globeView.widgets = new itowns_widgets.Navigation(globeView);
    // Example on how to add a new button to the widgets menu
    globeView.widgets.addButton(
        "rotate-up",
        '<p style="font-size: 20px">&#8595</p>',
        "rotate camera up",
        () => {
            globeView.controls.lookAtCoordinate({
                tilt: globeView.controls.getTilt() - 10,
                time: 500,
            });
        },
        "button-bar-rotation"
    );
    globeView.widgets.addButton(
        "rotate-down",
        '<p style="font-size: 20px">&#8593</p>',
        "rotate camera down",
        () => {
            globeView.controls.lookAtCoordinate({
                tilt: globeView.controls.getTilt() + 10,
                time: 500,
            });
        },
        "button-bar-rotation"
    );
    globeView.widgets.addButton("reset-position", "&#8634", "reset position", () => {
        globeView.controls.lookAtCoordinate(placement);
    });

    //---------- SCALE WIDGET : ----------
    globeView.widgets.scale = new itowns_widgets.Scale(globeView, {
        position: "bottom-right",
        translate: { x: -70 },
    });

    // ---------- MINIMAP WIDGET : ----------

    // Create a ColorLayer that shall be displayed on the minimap.
    // const minimapColorLayer = new itowns.ColorLayer("minimap", {
    //     // source: new itowns.VectorTilesSource({
    //     // style:
    //     //     "https://wxs.ign.fr/essentiels/static/vectorTiles/styles/PLAN.IGN/standard.json",
    //     // }),
    //     source: new itowns.TMSSource({
    //         url: "https://cyberjapandata.gsi.go.jp/xyz/std/${z}/${x}/${y}.png",
    //         crs: "EPSG:3857"
    //     }),
    //     addLabelLayer: false,
    // });

    // // Create a minimap.
    // const minimap = new itowns_widgets.Minimap(globeView, minimapColorLayer, {
    //     cursor: "+",
    //     size: 200,
    //     minScale: 1/30000,
    //     maxScale: 1/60000000,
    //     zoomRatio: 1 / 5
    // });

    // // ---------- INTERACTION WITH MINIMAP : ----------

    // // When double-clicking the minimap, travel to the cursor location.
    // const cursorCoordinates = new itowns.Coordinates(minimap.view.referenceCrs);
    // minimap.domElement.addEventListener("dblclick", (event) => {
    //   minimap.view.pickCoordinates(event, cursorCoordinates);
    //   globeView.controls.lookAtCoordinate({ coord: cursorCoordinates });
    // });

    // ミニマップの大きさを変更する
    // setupMinimapSize(minimap, "lerge", 400, globeView, minimapColorLayer);
    // setupMinimapSize(minimap, "middle", 200, globeView, minimapColorLayer);
    // setupMinimapSize(minimap, "small", 100, globeView, minimapColorLayer);
};