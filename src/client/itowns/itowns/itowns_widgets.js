// iTowns widgets 互換シム。
// widgets は自前ビルドの itowns.js に itowns.widgets として含まれている
// (src/build/itownsEntry.mjs 参照)。既存コードが参照するグローバル itowns_widgets を公開する。
// itowns.js より後に読み込むこと。
window.itowns_widgets = window.itowns.widgets;
