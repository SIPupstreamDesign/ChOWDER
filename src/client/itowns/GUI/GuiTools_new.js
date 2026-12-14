/**
 * Generated On: 2015-10-5
 * Class: GuiTools
 * Description: Classe pour créer un menu.
 */

/* global dat,viewerDiv, itowns */

import { DebugTilesPlugin } from './3DTilesRendererJS/plugins/three/DebugTilesPlugin.js';

dat.GUI.prototype.removeFolder = function removeFolder(name) {
  var folder = this.__folders[name];
  if (!folder) {
    return;
  }
  folder.close();
  this.__ul.removeChild(folder.domElement.parentNode);
  delete this.__folders[name];
  this.onResize();
};

dat.GUI.prototype.colorLayerFolder = function colorLayerFolder(name, value) {
  var folder = this.__folders[name];
  var title;
  if (!folder) {
    return;
  }
  title = folder.__ul.getElementsByClassName('title')[0];

  if (title.style) {
    title.style.background = value;
  }
};

dat.GUI.prototype.hasFolder = function hasFolder(name) {
  return this.__folders[name];
};

// dat.GUI.prototype.updateFolderValue = function updateFolderValue(controllerName, newValue) {
//   const controllers = this.__controllers;
//   controllers.forEach((controller) => {
//     if (controller.property === controllerName) {
//       controller.setValue(newValue); // 値を更新
//     }
//   });
// };

export function GuiTools(domId, view, w) {
  var width = w || 245;
  this.gui = new dat.GUI({ autoPlace: false, width: width });
  this.gui.domElement.id = domId;
  document.body.appendChild(this.gui.domElement);
  this.colorGui = this.gui.addFolder("レイヤー");
  this.colorGui.addFolder('globe');
  this.colorGui.addFolder('atmosphere');
  // this.elevationGui = this.gui.addFolder("標高");
  this.subLayerGui = this.gui.addFolder("レイヤー追加(上の「レイヤ一」に追加されます)");
  this.subLayerGui.domElement.classList.add('subLayerGui');
  // this.elevationGui.hide();
  // this.colorGui.hide();

  const ulElement = document.querySelector('#menuDiv > ul');
  ulElement.id = "scrollUl";

  if (view) {
    this.view = view;
    view.addEventListener('layers-order-changed', (function refreshColorGui() {
      var i;
      var colorLayers = view.getLayers(function filter(l) { return l.isColorLayer; });
      for (i = 0; i < colorLayers.length; i++) {
        this.removeLayersGUI(colorLayers[i].id);
      }

      this.addImageryLayersGUI(colorLayers);
    }).bind(this));


    setTimeout(() => {
      let globeLayer = view.getLayerById('globe');
      let folder = this.colorGui.hasFolder('globe');

      // visible
      folder.add({ visible: globeLayer.visible }, "visible").onChange(async function updateVisibility(value) {
        globeLayer.visible = value;
        view.notifyChange(globeLayer);

        // チャウダー側にデータを送信
        window.parentFrame.layerDataList = await window.parentFrame.getLayerDataList();
        window.parentFrame.iframeConnector.send("UpdateLayer", window.parentFrame.layerDataList);
      });

      // opacity
      folder.add({ opacity: globeLayer.opacity }, "opacity").min(0.0).max(1.0).onChange(async function updateOpacity(value) {
        globeLayer.opacity = value;
        view.notifyChange(globeLayer);

        // チャウダー側にデータを送信
        window.parentFrame.layerDataList = await window.parentFrame.getLayerDataList();
        window.parentFrame.iframeConnector.send("UpdateLayer", window.parentFrame.layerDataList);
      });

      // wireframe
      folder.add({ wireframe: globeLayer.wireframe }, "wireframe").onChange(async function updateWireframe(value) {
        globeLayer.wireframe = value;
        view.notifyChange(globeLayer);

        // チャウダー側にデータを送信
        window.parentFrame.layerDataList = await window.parentFrame.getLayerDataList();
        window.parentFrame.iframeConnector.send("UpdateLayer", window.parentFrame.layerDataList);
      });

      // offset
      updateOffset(folder, globeLayer, view);
    }, 3000);



    setTimeout(() => {
      let atmosphereLayer = view.getLayerById('atmosphere');
      let folder = this.colorGui.hasFolder('atmosphere');

      // visible
      folder.add({ visible: atmosphereLayer.visible }, "visible").onChange(async function updateVisibility(value) {
        atmosphereLayer.visible = value;
        view.notifyChange(atmosphereLayer);

        // チャウダー側にデータを送信
        window.parentFrame.layerDataList = await window.parentFrame.getLayerDataList();
        window.parentFrame.iframeConnector.send("UpdateLayer", window.parentFrame.layerDataList);
      });

      // opacity
      folder.add({ opacity: atmosphereLayer.opacity }, "opacity").min(0.0).max(1.0).onChange(async function updateOpacity(value) {
        atmosphereLayer.opacity = value;
        view.notifyChange(atmosphereLayer);

        // チャウダー側にデータを送信
        window.parentFrame.layerDataList = await window.parentFrame.getLayerDataList();
        window.parentFrame.iframeConnector.send("UpdateLayer", window.parentFrame.layerDataList);
      });

      // wireframe
      folder.add({ wireframe: atmosphereLayer.wireframe }, "wireframe").onChange(async function updateWireframe(value) {
        atmosphereLayer.wireframe = value;
        view.notifyChange(atmosphereLayer);

        // チャウダー側にデータを送信
        window.parentFrame.layerDataList = await window.parentFrame.getLayerDataList();
        window.parentFrame.iframeConnector.send("UpdateLayer", window.parentFrame.layerDataList);
      });

      // offset
      updateOffset(folder, atmosphereLayer, view);
    }, 3000);
  }
}

GuiTools.prototype.addLayerGUI = function fnAddLayerGUI(layer) {
  // setTimeout(() => {
  this.addImageryLayerGUI(layer);
  // }, 500);

  // if (layer.isColorLayer || layer.isC3DTilesLayer) {
  //     this.addImageryLayerGUI(layer);
  // } else if (layer.isElevationLayer) {
  //     this.addElevationLayerGUI(layer);
  // }
};

GuiTools.prototype.addLayersGUI = function fnAddLayersGUI() {
  function filterColor(l) { return l.isColorLayer; }
  function filterElevation(l) { return l.isElevationLayer; }
  this.addImageryLayersGUI(this.view.getLayers(filterColor));
  this.addElevationLayersGUI(this.view.getLayers(filterElevation));
  // eslint-disable-next-line no-console
  console.info('menu initialized');
};

GuiTools.prototype.addImageryLayerGUI = function addImageryLayerGUI(layer) {
  if (this.colorGui.hasFolder(layer.id)) {
    this.colorGui.removeFolder(layer.id);
  }

  let folder = this.colorGui.addFolder(layer.id);

  if (layer instanceof itowns.ElevationLayer) {
    folder.domElement.firstChild.firstElementChild.id = "";

    // frozen
    folder.add({ frozen: layer.frozen }, 'frozen').onChange(async function refreshFrozenGui(value) {
      if (id) {
        id.frozen = value;
        this.view.notifyChange(id);

        window.parentFrame.layerDataList = await window.parentFrame.getLayerDataList();
        window.parentFrame.iframeConnector.send("UpdateLayer", window.parentFrame.layerDataList);
      }
    });

    // scale
    folder.add({ scale: layer.scale }, 'scale').min(1.0).max(10.0).onChange((async function updateScale(value) {
      layer.scale = value;
      this.view.notifyChange(layer);

      window.parentFrame.layerDataList = await window.parentFrame.getLayerDataList();
      window.parentFrame.iframeConnector.send("UpdateLayer", window.parentFrame.layerDataList);
    }).bind(this));

    // zmin
    if (!layer.zmin) layer.zmin = 0;
    folder.add({ zmin: layer.zmin }, 'zmin').min(0.0).max(100.0).onChange(async function updateZmin(value) {
      layer.zmin = value;
      this.view.notifyChange(layer);

      window.parentFrame.layerDataList = await window.parentFrame.getLayerDataList();
      window.parentFrame.iframeConnector.send("UpdateLayer", window.parentFrame.layerDataList);
    }.bind(this));
  }

  else if (layer instanceof itowns.ColorLayer) {
    // visible
    folder.add({ visible: layer.visible }, "visible").onChange(async function updateVisibility(value) {
      layer.visible = value;
      this.view.notifyChange(layer);

      window.parentFrame.layerDataList = await window.parentFrame.getLayerDataList();
      window.parentFrame.iframeConnector.send("UpdateLayer", window.parentFrame.layerDataList);

      // レイヤパネルの色を変更
      if (layer.visible) {
        folder.domElement.firstChild.firstElementChild.id = "";
      } else {
        folder.domElement.firstChild.firstElementChild.id = "offDisplay";
      }
    }.bind(this));


    // opacity
    folder.add({ opacity: layer.opacity }, "opacity").min(0.0).max(1.0).onChange(async function updateOpacity(value) {
      layer.opacity = value;
      this.view.notifyChange(layer);

      window.parentFrame.layerDataList = await window.parentFrame.getLayerDataList();
      window.parentFrame.iframeConnector.send("UpdateLayer", window.parentFrame.layerDataList);

    }.bind(this));

    // frozen
    folder.add({ frozen: layer.frozen }, "frozen").onChange(async (value) => {
      layer.frozen = value;
      this.view.notifyChange(layer);

      window.parentFrame.layerDataList = await window.parentFrame.getLayerDataList();
      window.parentFrame.iframeConnector.send("UpdateLayer", window.parentFrame.layerDataList);
    });

  }

  else if (layer instanceof itowns.PotreeLayer || layer instanceof itowns.CopcLayer) {
    // visible
    folder.add({ visible: layer.visible }, "visible").onChange(async function updateVisibility(value) {
      layer.visible = value;
      this.view.notifyChange(layer);

      window.parentFrame.layerDataList = await window.parentFrame.getLayerDataList();
      window.parentFrame.iframeConnector.send("UpdateLayer", window.parentFrame.layerDataList);

      // レイヤパネルの色を変更
      if (layer.visible) {
        folder.domElement.firstChild.firstElementChild.id = "";
      } else {
        folder.domElement.firstChild.firstElementChild.id = "offDisplay";
      }
    }.bind(this));

    // opacity
    folder.add({ opacity: layer.opacity }, "opacity").min(0.0).max(1.0).onChange(async function updateOpacity(value) {
      layer.opacity = value;
      this.view.notifyChange(layer);

      window.parentFrame.layerDataList = await window.parentFrame.getLayerDataList();
      window.parentFrame.iframeConnector.send("UpdateLayer", window.parentFrame.layerDataList);
    }.bind(this));

    // frozen
    folder.add({ frozen: layer.frozen }, "frozen").onChange(async (value) => {
      layer.frozen = value;
      this.view.notifyChange(layer);

      window.parentFrame.layerDataList = await window.parentFrame.getLayerDataList();
      window.parentFrame.iframeConnector.send("UpdateLayer", window.parentFrame.layerDataList);
    });

    // sseThreshold(コントローラ側のみ適応)
    folder.add({ sseThreshold: layer.sseThreshold }, "sseThreshold").name("【コントローラ】sse").min(0.0).max(100.0).step(1).onChange(async (value) => {
      layer.sseThreshold = value;
      this.view.notifyChange(layer);

      window.parentFrame.layerDataList = await window.parentFrame.getLayerDataList();
      window.parentFrame.iframeConnector.send("UpdateLayer", window.parentFrame.layerDataList);
    });

    // sseThreshold(クライアント側にも適応)
    // if (!layer.clientSseThreshold) layer.clientSseThreshold = 16;
    folder.add({ clientSseThreshold: layer.clientSseThreshold }, "clientSseThreshold").name("【クライアント】sse").min(0.0).max(100.0).step(1).onChange(async (value) => {
      // layer.sseThreshold = value;
      layer.clientSseThreshold = value;
      this.view.notifyChange(layer);

      window.parentFrame.layerDataList = await window.parentFrame.getLayerDataList();
      window.parentFrame.iframeConnector.send("UpdateLayer", window.parentFrame.layerDataList);
    });

    // pointSize
    folder.add({ size: layer.material.minAttenuatedSize }, "size").name("Point Size").min(0.0).max(15.0).step(1).onChange(async (value) => {
      layer.material.minAttenuatedSize = value;
      layer.pointSize = value;
      this.view.notifyChange(layer);

      window.parentFrame.layerDataList = await window.parentFrame.getLayerDataList();
      window.parentFrame.iframeConnector.send("UpdateLayer", window.parentFrame.layerDataList);
    });
  }

  else if (layer instanceof itowns.OGC3DTilesLayer) {
    // visible
    // if (!layer.visible) layer.visible = true;
    folder.add({ visible: layer.visible }, "visible").onChange(async function updateVisibility(value) {
      layer.visible = value;
      layer.visibleFlag = value;
      this.view.notifyChange(layer);

      window.parentFrame.layerDataList = await window.parentFrame.getLayerDataList();
      window.parentFrame.iframeConnector.send("UpdateLayer", window.parentFrame.layerDataList);

      // レイヤパネルの色を変更
      if (layer.visible) {
        folder.domElement.firstChild.firstElementChild.id = "";
      } else {
        folder.domElement.firstChild.firstElementChild.id = "offDisplay";
      }
    }.bind(this));

    // opacity
    if (!layer.opacity) layer.opacity = 1.0;
    folder.add({ opacity: layer.opacity }, "opacity").min(0.0).max(1.0).onChange(async function updateOpacity(value) {
      layer.opacity = value;
      this.view.notifyChange(layer);

      window.parentFrame.layerDataList = await window.parentFrame.getLayerDataList();
      window.parentFrame.iframeConnector.send("UpdateLayer", window.parentFrame.layerDataList);
    }.bind(this));

    // frozen
    if (!layer.frozen) layer.frozen = false;
    folder.add({ frozen: layer.frozen }, "frozen").onChange(async (value) => {
      layer.frozen = value;
      this.view.notifyChange(layer);

      window.parentFrame.layerDataList = await window.parentFrame.getLayerDataList();
      window.parentFrame.iframeConnector.send("UpdateLayer", window.parentFrame.layerDataList);
    });

    // wireframe
    if (!layer.wireframe) layer.wireframe = false;
    folder.add({ wireframe: layer.wireframe }, "wireframe").onChange(async function updateWireframe(value) {
      layer.wireframe = value;
      this.view.notifyChange(layer);

      window.parentFrame.layerDataList = await window.parentFrame.getLayerDataList();
      window.parentFrame.iframeConnector.send("UpdateLayer", window.parentFrame.layerDataList);
    }.bind(this));

    // sseThreshold(コントローラ側のみ適応)
    folder.add({ sseThreshold: layer.sseThreshold }, "sseThreshold").name("【コントローラ】sse").min(0.0).max(100.0).step(1).onChange(async (value) => {
      layer.sseThreshold = value;
      // layer.sseFlag = false;
      this.view.notifyChange(layer);

      window.parentFrame.layerDataList = await window.parentFrame.getLayerDataList();
      window.parentFrame.iframeConnector.send("UpdateLayer", window.parentFrame.layerDataList);
    });

    // sseThreshold(クライアント側にも適応)
    // if (!layer.clientSseThreshold) layer.clientSseThreshold = 16;
    folder.add({ clientSseThreshold: layer.clientSseThreshold }, "clientSseThreshold").name("【クライアント】sse").min(0.0).max(100.0).step(1).onChange(async (value) => {
      // layer.sseThreshold = value;
      layer.clientSseThreshold = value;
      this.view.notifyChange(layer);

      window.parentFrame.layerDataList = await window.parentFrame.getLayerDataList();
      window.parentFrame.iframeConnector.send("UpdateLayer", window.parentFrame.layerDataList);
    });


    // ズームレベルに応じた3DTilesデータの表示・非表示を切り替える機能
    if (!layer?.minZoom) layer.maxZoom = 20;
    folder.add({ maxZoom: layer.maxZoom }, "maxZoom").name("最大ズーム").min(0.0).max(20.0).step(1).onChange(async (value) => {
      layer.maxZoom = value;
      this.view.notifyChange(layer);

      window.parentFrame.layerDataList = await window.parentFrame.getLayerDataList();
      window.parentFrame.iframeConnector.send("UpdateLayer", window.parentFrame.layerDataList);
    });

    if (!layer?.minZoom) layer.minZoom = 0;
    folder.add({ minZoom: layer.minZoom }, "minZoom").name("最小ズーム").min(0.0).max(20.0).step(1).onChange(async (value) => {
      layer.minZoom = value;
      this.view.notifyChange(layer);

      window.parentFrame.layerDataList = await window.parentFrame.getLayerDataList();
      window.parentFrame.iframeConnector.send("UpdateLayer", window.parentFrame.layerDataList);
    });

    // offset
    updateOffset(folder, layer, this.view);

    // ポイントサイズ(コントローラ側のみ適応)
    folder.add({ pntsMinAttenuatedSize: layer.pntsMinAttenuatedSize }, "pntsMinAttenuatedSize").name("【コントローラ】size").min(0.0).max(15.0).step(0.1).onChange(async (value) => {
      layer.pntsMinAttenuatedSize = value;
      this.view.notifyChange(layer);

      window.parentFrame.layerDataList = await window.parentFrame.getLayerDataList();
      window.parentFrame.iframeConnector.send("UpdateLayer", window.parentFrame.layerDataList);
    });

    // ポイントサイズ(クライアント側にも適応)
    if (!layer.clientPntsMinAttenuatedSize) layer.clientPntsMinAttenuatedSize = 1;
    folder.add({ clientPntsMinAttenuatedSize: layer.clientPntsMinAttenuatedSize }, "clientPntsMinAttenuatedSize").name("【クライアント】size").min(0.0).max(15.0).step(0.1).onChange(async (value) => {
      layer.clientPntsMinAttenuatedSize = value;
      this.view.notifyChange(layer);

      window.parentFrame.layerDataList = await window.parentFrame.getLayerDataList();
      window.parentFrame.iframeConnector.send("UpdateLayer", window.parentFrame.layerDataList);
    });

    // バウンディングボックスの表示
    createBVolume(folder, this.view, layer, window.parentFrame);

    // レイヤの領域にジャンプ
    folder.add({
      move: function moveLayerExtent() {
        const root = layer.tilesRenderer.root;

        zoomToTile(this.view, root);
      }.bind(this)
    }, 'move').name("レイヤ領域にジャンプ");
  }


  // レイヤのurlの表示
  folder.add({ url: layer.source.url }, "url").domElement.querySelector("input").readOnly = true;

  // レイヤの出典名の表示
  if (layer.source.attribution && layer.source.attribution.hasOwnProperty('name')) {
    folder.add({ attributionName: layer.source.attribution.name }, "attributionName").name("出典名").domElement.querySelector("input").readOnly = true;
  } else {
    folder.add({ attributionName: "" }, "attributionName").name("出典名").domElement.querySelector("input").readOnly = true;
  }

  // レイヤの出典先URLの表示
  if (layer.source.attribution && layer.source.attribution.hasOwnProperty('name')) {
    folder.add({ attributionUrl: layer.source.attribution.url }, "attributionUrl").name("出典先URL").domElement.querySelector("input").readOnly = true;
  } else {
    folder.add({ attributionUrl: "" }, "attributionUrl").name("出典先URL").domElement.querySelector("input").readOnly = true;
  }

  // レイヤ削除の制御
  setTimeout(() => {
    folder.add({
      delete: function updateDelete() {
        let result = window.confirm('レイヤを削除してもよろしいですか？');
        if (result) {
          let subLayerMenu = this.subLayerGui.__folders;
          let isLayerFound = false; // フラグを追加

          //「true」の処理
          for (let key in subLayerMenu) {
            for (let i = 0; i < subLayerMenu[key].__controllers.length; i++) {
              if (layer.id == subLayerMenu[key].__controllers[i].property) {
                subLayerMenu[key].__controllers[i].setValue(false);
                isLayerFound = true;
              }
            }
          }

          if (!isLayerFound) {
            this.view.removeLayer(layer.id);
            this.removeLayersGUI(layer.id);
            this.view.notifyChange(layer);
          }

          return true;
        } else {
          return false;
        }
      }.bind(this)
    }, 'delete');
  }, 3000);

  // レイヤパネルの色を変更
  if (layer.visible === false) {
    folder.domElement.firstChild.firstElementChild.id = "offDisplay";
  };

};

GuiTools.prototype.addElevationLayerGUI = function addElevationLayerGUI(layer) {
  if (this.elevationGui.hasFolder(layer.id)) { return; }
  this.elevationGui.show();
  var folder = this.elevationGui.addFolder(layer.id);
  folder.add({ frozen: layer.frozen }, 'frozen').onChange(function refreshFrozenGui(value) {
    layer.frozen = value;
  });
  folder.add({ scale: layer.scale }, 'scale').min(1.0).max(20000.0).onChange((function updateScale(value) {
    layer.scale = value;
    this.view.notifyChange(layer);
  }).bind(this));
};

GuiTools.prototype.addImageryLayersGUI = function addImageryLayersGUI(layers) {
  var i;
  var seq = itowns.ImageryLayers.getColorLayersIdOrderedBySequence(layers);
  var sortedLayers = layers.sort(function comp(a, b) {
    return seq.indexOf(a.id) < seq.indexOf(b.id);
  });
  for (i = 0; i < sortedLayers.length; i++) {
    this.addImageryLayerGUI(sortedLayers[i]);
  }
};

GuiTools.prototype.addElevationLayersGUI = function addElevationLayersGUI(layers) {
  var i;
  for (i = 0; i < layers.length; i++) {
    this.addElevationLayerGUI(layers[i]);
  }
};

GuiTools.prototype.removeLayersGUI = function removeLayersGUI(nameLayer) {
  this.colorGui.removeFolder(nameLayer);
};

GuiTools.prototype.addGUI = function addGUI(name, value, callback) {
  this[name] = value;
  this.gui.add(this, name).onChange(callback);
};

GuiTools.prototype.colorLayerFolder = function colorLayerFolder(nameLayer, value) {
  this.colorGui.colorLayerFolder(nameLayer, value);
};

// Recursive function that creates an HTML List from a javascript
// object
// eslint-disable-next-line no-unused-vars
function createHTMLListFromObject(jsObject) {
  var list = document.createElement('ul');
  // Change the padding (top: 0, right:0, bottom:0 and left:1.5)
  list.style.padding = '0 0 0 1.5rem';
  // For each property of the object
  Object.keys(jsObject).forEach(function _(property) {
    // create item
    var item = document.createElement('li');
    // append property name
    item.appendChild(document.createTextNode(property));

    if (jsObject[property] === null) {
      jsObject[property] = 'null';
    }

    if (typeof jsObject[property] === 'object') {
      // if property value is an object, then recurse to
      // create a list from it
      item.appendChild(
        createHTMLListFromObject(jsObject[property]));
    } else {
      // else append the value of the property to the item
      item.appendChild(document.createTextNode(': '));
      item.appendChild(
        document.createTextNode(jsObject[property]));
    }
    list.appendChild(item);
  });
  return list;
}

// レイヤー追加からのレイヤには「delete」を入れない
function deleteLayer(subLayer, layer) {
  // レイヤ追加との連動
  let layerFolders = subLayer.__folders;
  for (let key in layerFolders) {
    let layerFolderName = subLayer.__folders[key];
    for (let i = 0; i < layerFolderName.__controllers.length; i++) {
      if (layerFolderName.__controllers[i].property === layer.id) {
        return true;
      }
    };
  }
};

function createBVolume(gui, view, _3dTileslayer, parent) {
  const type = Object.keys(_3dTileslayer.tilesRenderer.root.boundingVolume)[0];

  // Add debug plugin
  const debugTilesPlugin = new DebugTilesPlugin();
  _3dTileslayer.tilesRenderer.registerPlugin(debugTilesPlugin);

  if (!_3dTileslayer.bVolume) _3dTileslayer.bVolume = false;

  switch (type) {
    case "box":
      gui.add({ displayBoxBounds: _3dTileslayer.bVolume }, 'displayBoxBounds').name('ボクセル').onChange(async (value) => {
        _3dTileslayer.bVolume = value;
        view.notifyChange(view.camera3D);

        parent.layerDataList = await parent.getLayerDataList();
        parent.iframeConnector.send("UpdateLayer", parent.layerDataList);
      });
      break;
    case "sphere":
      gui.add({ displaySphereBounds: _3dTileslayer.bVolume }, 'displaySphereBounds').name('ボクセル').onChange(async (value) => {
        _3dTileslayer.bVolume = value;
        view.notifyChange(view.camera3D);

        parent.layerDataList = await parent.getLayerDataList();
        parent.iframeConnector.send("UpdateLayer", parent.layerDataList);
      });
      break;
    case "region":
      gui.add({ displayRegionBounds: _3dTileslayer.bVolume }, 'displayRegionBounds').name('ボクセル').onChange(async (value) => {
        _3dTileslayer.bVolume = value;
        view.notifyChange(view.camera3D);

        parent.layerDataList = await parent.getLayerDataList();
        parent.iframeConnector.send("UpdateLayer", parent.layerDataList);
      });
      break;
  };

  // const bboxMesh = new itowns.THREE.Mesh();

  // const boundingVolumeID = `${_3dTileslayer.id}_bounding_volume_debug`;

  // function debugIdUpdate(context, layer, node) {
  //   const tile = node.userData.metadata;

  //   // Get helper from the node if it has already been computed
  //   let helper = node.userData.boundingVolumeHelper;

  //   // Hide bounding volumes if 3D Tiles layer is hidden
  //   if (helper) {
  //     helper.visible = !!(layer.visible && node.visible);
  //     return;
  //   }

  //   if (layer.visible && node.visible && tile.boundingVolume) {
  //     if (tile.boundingVolume.initialVolumeType === itowns.C3DTilesBoundingVolumeTypes.box) {
  //       bboxMesh.geometry.boundingBox = tile.boundingVolume.volume;
  //       helper = new itowns.THREE.BoxHelper(bboxMesh);
  //       helper.material.linewidth = 2;
  //       // compensate GLTF orientation correction based on gltfUpAxis only for b3dm tiles
  //       if (tile.content?.uri && tile.content?.uri.endsWith('b3dm')) {
  //         const gltfUpAxis = _3dTileslayer.tileset.asset.gltfUpAxis;
  //         if (gltfUpAxis === undefined || gltfUpAxis === 'Y') {
  //           helper.rotation.x = -Math.PI * 0.5;
  //         } else if (gltfUpAxis === 'X') {
  //           helper.rotation.z = -Math.PI * 0.5;
  //         }
  //         helper.updateMatrix();
  //       }
  //     } else if (tile.boundingVolume.initialVolumeType === itowns.C3DTilesBoundingVolumeTypes.sphere ||
  //       tile.boundingVolume.initialVolumeType === itowns.C3DTilesBoundingVolumeTypes.region) {
  //       const geometry = new itowns.THREE.SphereGeometry(tile.boundingVolume.volume.radius, 32, 32);
  //       const material = new itowns.THREE.MeshBasicMaterial({ wireframe: true, color: Math.random() * 0xffffff });
  //       helper = new itowns.THREE.Mesh(geometry, material);
  //     } else {
  //       console.warn(`[3D Tiles Debug]: Unknown bounding volume: ${tile.boundingVolume}`);
  //       return;
  //     }

  //     node.userData.boundingVolumeHelper = helper;

  //     node.parent.add(helper);
  //     helper.updateMatrixWorld(true);
  //   }
  // }

  // const boundingVolumeLayer = new itowns.GeometryLayer(boundingVolumeID, new itowns.THREE.Object3D(), {
  //   update: debugIdUpdate,
  //   visible: false,
  //   cacheLifeTime: Infinity,
  //   source: false,
  // });

  // itowns.View.prototype.addLayer.call(view, boundingVolumeLayer, _3dTileslayer, parent).then((l) => {
  //   gui.add(l, 'visible').name('Bounding boxes').onChange(async (value) => {

  //     let id = view.getLayerById(l.id);
  //     if (id) {
  //       id.visible = value;
  //       view.notifyChange(id);

  //       parent.layerDataList = await parent.getLayerDataList();
  //       parent.iframeConnector.send("UpdateLayer", parent.layerDataList);
  //     }

  //   });
  // });
};

// 特定のidを持つレイヤーの属性を変更する関数
function updateLayerById(layers, targetId, updates) {
  // 対象レイヤーを検索
  const targetLayer = layers.find(layer => layer.id === targetId);

  // レイヤーが見つかった場合、プロパティを更新
  if (targetLayer) {
    Object.assign(targetLayer, updates);
  } else {
    console.log(`指定されたid "${targetId}" のレイヤーが見つかりませんでした。`);
  }

  // 修正後のlayers全体を返す
  return layers;
};


function updateOffset(folder, layer, view) {
  let tuValue = layer.offset_small_uv ? layer.offset_small_uv.u : 0;
  let tvValue = layer.offset_small_uv ? layer.offset_small_uv.v : 0;
  let uValue = layer.offset_uvw ? layer.offset_uvw.u : 0;
  let vValue = layer.offset_uvw ? layer.offset_uvw.v : 0;
  let wValue = layer.offset_uvw ? layer.offset_uvw.w : 0;

  // offset tu
  folder.add({ offset_tu: tuValue }, "offset_tu").name("offset tu").min(-1000.0).max(1000.0).onChange(async function updateOffsetTu(value) {
    if (layer.offset_small_uv) {
      layer.offset_small_uv.u = value;
      view.notifyChange(layer);

      // チャウダー側にデータを送信
      window.parentFrame.layerDataList = await window.parentFrame.getLayerDataList();
      window.parentFrame.iframeConnector.send("UpdateLayer", window.parentFrame.layerDataList);
    } else {
      layer.offset_small_uv = {};
      layer.offset_small_uv.u = value;
      layer.offset_small_uv.v = 0;

      layer.offset_uvw = {};
      layer.offset_uvw.u = 0;
      layer.offset_uvw.v = 0;
      layer.offset_uvw.w = 0;

      view.notifyChange(layer);

      // チャウダー側にデータを送信
      window.parentFrame.layerDataList = await window.parentFrame.getLayerDataList();
      window.parentFrame.iframeConnector.send("UpdateLayer", window.parentFrame.layerDataList);
    }
  });

  // offset tv
  folder.add({ offset_tv: tvValue }, "offset_tv").name("offset tv").min(-1000.0).max(1000.0).onChange(async function updateOffsetTv(value) {
    if (layer.offset_small_uv) {
      layer.offset_small_uv.v = value;
      view.notifyChange(layer);

      // チャウダー側にデータを送信
      window.parentFrame.layerDataList = await window.parentFrame.getLayerDataList();
      window.parentFrame.iframeConnector.send("UpdateLayer", window.parentFrame.layerDataList);
    } else {
      layer.offset_small_uv = {};
      layer.offset_small_uv.u = 0;
      layer.offset_small_uv.v = value;

      layer.offset_uvw = {};
      layer.offset_uvw.u = 0;
      layer.offset_uvw.v = 0;
      layer.offset_uvw.w = 0;

      view.notifyChange(layer);

      // チャウダー側にデータを送信
      window.parentFrame.layerDataList = await window.parentFrame.getLayerDataList();
      window.parentFrame.iframeConnector.send("UpdateLayer", window.parentFrame.layerDataList);
    }
  });

  // offset u
  folder.add({ offset_u: uValue }, "offset_u").name("offset u").min(-1000.0).max(1000.0).onChange(async function updateOffsetU(value) {
    if (layer.offset_uvw) {
      layer.offset_uvw.u = value;
      view.notifyChange(layer);

      // チャウダー側にデータを送信
      window.parentFrame.layerDataList = await window.parentFrame.getLayerDataList();
      window.parentFrame.iframeConnector.send("UpdateLayer", window.parentFrame.layerDataList);
    } else {
      layer.offset_small_uv = {};
      layer.offset_small_uv.u = 0;
      layer.offset_small_uv.v = 0;

      layer.offset_uvw = {};
      layer.offset_uvw.u = value;
      layer.offset_uvw.v = 0;
      layer.offset_uvw.w = 0;

      view.notifyChange(layer);

      // チャウダー側にデータを送信
      window.parentFrame.layerDataList = await window.parentFrame.getLayerDataList();
      window.parentFrame.iframeConnector.send("UpdateLayer", window.parentFrame.layerDataList);
    }
  });

  // offset v
  folder.add({ offset_v: vValue }, "offset_v").name("offset v").min(-1000.0).max(1000.0).onChange(async function updateOffsetV(value) {
    if (layer.offset_uvw) {
      layer.offset_uvw.v = value;
      view.notifyChange(layer);

      // チャウダー側にデータを送信
      window.parentFrame.layerDataList = await window.parentFrame.getLayerDataList();
      window.parentFrame.iframeConnector.send("UpdateLayer", window.parentFrame.layerDataList);
    } else {
      layer.offset_small_uv = {};
      layer.offset_small_uv.u = 0;
      layer.offset_small_uv.v = 0;

      layer.offset_uvw = {};
      layer.offset_uvw.u = 0;
      layer.offset_uvw.v = value;
      layer.offset_uvw.w = 0;

      view.notifyChange(layer);

      // チャウダー側にデータを送信
      window.parentFrame.layerDataList = await window.parentFrame.getLayerDataList();
      window.parentFrame.iframeConnector.send("UpdateLayer", window.parentFrame.layerDataList);
    }
  });

  // offset w
  folder.add({ offset_w: wValue }, "offset_w").name("offset w").min(-1000.0).max(1000.0).onChange(async function updateOffsetW(value) {
    if (layer.offset_uvw) {
      layer.offset_uvw.w = value;
      view.notifyChange(layer);

      // チャウダー側にデータを送信
      window.parentFrame.layerDataList = await window.parentFrame.getLayerDataList();
      window.parentFrame.iframeConnector.send("UpdateLayer", window.parentFrame.layerDataList);
    } else {
      layer.offset_small_uv = {};
      layer.offset_small_uv.u = 0;
      layer.offset_small_uv.v = 0;

      layer.offset_uvw = {};
      layer.offset_uvw.u = 0;
      layer.offset_uvw.v = 0;
      layer.offset_uvw.w = value;

      view.notifyChange(layer);

      // チャウダー側にデータを送信
      window.parentFrame.layerDataList = await window.parentFrame.getLayerDataList();
      window.parentFrame.iframeConnector.send("UpdateLayer", window.parentFrame.layerDataList);
    }
  });
}

function zoomToSphere(view, tile, sphere) {
  const transform = tile.cached.transform;

  const center = new itowns.THREE.Vector3().fromArray(sphere).applyMatrix4(transform);
  const radius = sphere[3] * transform.getMaxScaleOnAxis();

  // Get the distance to sphere where the diameter cover the whole screen
  // This is similar to SSE computation where sse = screen height.
  const fov = view.camera3D.fov * itowns.THREE.MathUtils.DEG2RAD;
  const distance = radius * Math.tan(fov * 2);

  return {
    coord: new itowns.Coordinates('EPSG:4978').setFromVector3(center),
    range: distance + radius,
  };
}

function zoomToBox(view, tile, box) {
  const radius = Math.max(
    new itowns.THREE.Vector3().fromArray(box, 3).length(),
    new itowns.THREE.Vector3().fromArray(box, 6).length(),
    new itowns.THREE.Vector3().fromArray(box, 9).length(),
  );

  // Approximate zoomToBox with sphere
  const sphere = [box[0], box[1], box[2], radius];
  return zoomToSphere(view, tile, sphere);
}

function zoomToRegion(view, region) {
  const extent = new itowns.Extent('EPSG:4326',
    region[0] * itowns.THREE.MathUtils.RAD2DEG, // west
    region[2] * itowns.THREE.MathUtils.RAD2DEG, // east
    region[1] * itowns.THREE.MathUtils.RAD2DEG, // south
    region[3] * itowns.THREE.MathUtils.RAD2DEG, // north
  );

  return itowns.CameraUtils.getCameraTransformOptionsFromExtent(
    view,
    view.camera3D,
    extent,
  );
}

function zoomToTile(view, tile) {
  const { region, box, sphere } = tile.boundingVolume;

  let cameraTransform;
  if (region) {
    cameraTransform = zoomToRegion(view, region);
  } else if (box) {
    cameraTransform = zoomToBox(view, tile, box);
  } else {
    cameraTransform = zoomToSphere(view, tile, sphere);
  }

  view.controls.lookAtCoordinate({
    coord: cameraTransform.coord,
    range: 1.25 * cameraTransform.range, // zoom out a little bit
    tilt: 60,
  });
}