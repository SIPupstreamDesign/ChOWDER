import * as THREE from '../../vendor/itowns/node_modules/three/build/three.module.js';
import proj4 from '../../vendor/itowns/node_modules/proj4/dist/proj4-src.js';

export * from '../../vendor/itowns/node_modules/itowns/lib/Main.js';
export { THREE, proj4 };

// widgets は本体と同じバンドルに含める (別バンドルにすると iTowns 内部モジュールが二重になるため)。
// 既存コード向けのグローバル itowns_widgets は src/client/itowns/itowns/itowns_widgets.js で公開する。
export * as widgets from '../../vendor/itowns/node_modules/itowns/lib/Utils/gui/Main.js';
