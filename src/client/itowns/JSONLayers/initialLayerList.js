// 絶対パスに変換用
const baseUrl = "";

//初期レイヤ
const initialLayers = [
    ////////////////////////////////
    // 地理院地図 ///////////////////
    ////////////////////////////////
    { addToView: true, path: "../../JSONLayers/layers/GISMpasStd.json" },
    { addToView: true, path: "../../JSONLayers/layers/GISMpasWhite.json" },
    { addToView: true, path: "../../JSONLayers/layers/GISMpasSphoto.json" },
    ////////////////////////////////
    // エレベーション ///////////////
    ////////////////////////////////
    { addToView: false, path: "../../JSONLayers/layers/Elevation.json" },
    //////////////////////////////
    // 点群データ /////////////////
    //////////////////////////////
    { addToView: false, path: "../../JSONLayers/layers/Himawari_tengun.json" },
    { addToView: false, path: "../../JSONLayers/layers/Himawari_tengun_potree.json" },
    { addToView: false, path: "../../JSONLayers/layers/Himawari_tengun_copc.json" },
    { addToView: false, path: "../../JSONLayers/layers/Himawari_tengun_3dtiles.json" },
    { addToView: false, path: "../../JSONLayers/layers/nagasaki.json" },
    ////////////////////////////////
    // PLATEAU /////////////////////
    ////////////////////////////////
    // 東京(LOD1)
    { addToView: false, path: "../../JSONLayers/layers/tokyo_adachi_lod1.json" },
    { addToView: false, path: "../../JSONLayers/layers/tokyo_arakawa_lod1.json" },
    { addToView: false, path: "../../JSONLayers/layers/tokyo_bunkyo_lod1.json" },
    { addToView: false, path: "../../JSONLayers/layers/tokyo_chiyoda_lod1.json" },
    { addToView: false, path: "../../JSONLayers/layers/tokyo_chuo_lod1.json" },
    { addToView: false, path: "../../JSONLayers/layers/tokyo_edogawa_lod1.json" },
    { addToView: false, path: "../../JSONLayers/layers/tokyo_itabashi_lod1.json" },
    { addToView: false, path: "../../JSONLayers/layers/tokyo_katsushika_lod1.json" },
    { addToView: false, path: "../../JSONLayers/layers/tokyo_kita_lod1.json" },
    { addToView: false, path: "../../JSONLayers/layers/tokyo_koto_lod1.json" },
    { addToView: false, path: "../../JSONLayers/layers/tokyo_meguro_lod1.json" },
    { addToView: false, path: "../../JSONLayers/layers/tokyo_minato_lod1.json" },
    { addToView: false, path: "../../JSONLayers/layers/tokyo_nakano_lod1.json" },
    { addToView: false, path: "../../JSONLayers/layers/tokyo_nerima_lod1.json" },
    { addToView: false, path: "../../JSONLayers/layers/tokyo_ota_lod1.json" },
    { addToView: false, path: "../../JSONLayers/layers/tokyo_setagaya_lod1.json" },
    { addToView: false, path: "../../JSONLayers/layers/tokyo_shibuya_lod1.json" },
    { addToView: false, path: "../../JSONLayers/layers/tokyo_shinagawa_lod1.json" },
    { addToView: false, path: "../../JSONLayers/layers/tokyo_shinjuku_lod1.json" },
    { addToView: false, path: "../../JSONLayers/layers/tokyo_suginami_lod1.json" },
    { addToView: false, path: "../../JSONLayers/layers/tokyo_sumida_lod1.json" },
    { addToView: false, path: "../../JSONLayers/layers/tokyo_taito_lod1.json" },
    { addToView: false, path: "../../JSONLayers/layers/tokyo_toshima_lod1.json" },
    // 東京(LOD2)
    { addToView: false, path: "../../JSONLayers/layers/tokyo_chiyoda_lod2.json" },
    { addToView: false, path: "../../JSONLayers/layers/tokyo_chuo_lod2.json" },
    { addToView: false, path: "../../JSONLayers/layers/tokyo_itabashi_lod2.json" },
    { addToView: false, path: "../../JSONLayers/layers/tokyo_koto_lod2.json" },
    { addToView: false, path: "../../JSONLayers/layers/tokyo_minato_lod2.json" },
    { addToView: false, path: "../../JSONLayers/layers/tokyo_ota_lod2.json" },
    { addToView: false, path: "../../JSONLayers/layers/tokyo_shibuya_lod2.json" },
    { addToView: false, path: "../../JSONLayers/layers/tokyo_shinjuku_lod2.json" },
    { addToView: false, path: "../../JSONLayers/layers/tokyo_toshima_lod2.json" },
    { addToView: false, path: "../../JSONLayers/layers/tokyo_shinagawa_lod2.json" },
    // 東京(LOD2_no_texture)
    { addToView: false, path: "../../JSONLayers/layers/tokyo_chiyoda_lod2_no_texture.json" },
    { addToView: false, path: "../../JSONLayers/layers/tokyo_chuo_lod2_no_texture.json" },
    { addToView: false, path: "../../JSONLayers/layers/tokyo_itabashi_lod2_no_texture.json" },
    { addToView: false, path: "../../JSONLayers/layers/tokyo_koto_lod2_no_texture.json" },
    { addToView: false, path: "../../JSONLayers/layers/tokyo_minato_lod2_no_texture.json" },
    { addToView: false, path: "../../JSONLayers/layers/tokyo_ota_lod2_no_texture.json" },
    { addToView: false, path: "../../JSONLayers/layers/tokyo_shibuya_lod2_no_texture.json" },
    { addToView: false, path: "../../JSONLayers/layers/tokyo_shinjuku_lod2_no_texture.json" },
    { addToView: false, path: "../../JSONLayers/layers/tokyo_toshima_lod2_no_texture.json" },
    { addToView: false, path: "../../JSONLayers/layers/tokyo_shinagawa_lod2_no_texture.json" },
    // 大阪(LOD1)
    { addToView: false, path: "../../JSONLayers/layers/oosaka_abeno_lod1.json" },
    { addToView: false, path: "../../JSONLayers/layers/oosaka_asahi_lod1.json" },
    { addToView: false, path: "../../JSONLayers/layers/oosaka_chuo_lod1.json" },
    { addToView: false, path: "../../JSONLayers/layers/oosaka_fukushima_lod1.json" },
    { addToView: false, path: "../../JSONLayers/layers/oosaka_higashinari_lod1.json" },
    { addToView: false, path: "../../JSONLayers/layers/oosaka_higashisumiyoshi_lod1.json" },
    { addToView: false, path: "../../JSONLayers/layers/oosaka_higashiyodogawa_lod1.json" },
    { addToView: false, path: "../../JSONLayers/layers/oosaka_hirano_lod1.json" },
    { addToView: false, path: "../../JSONLayers/layers/oosaka_ikuno_lod1.json" },
    { addToView: false, path: "../../JSONLayers/layers/oosaka_joto_lod1.json" },
    { addToView: false, path: "../../JSONLayers/layers/oosaka_kita_lod1.json" },
    { addToView: false, path: "../../JSONLayers/layers/oosaka_konohana_lod1.json" },
    { addToView: false, path: "../../JSONLayers/layers/oosaka_minato_lod1.json" },
    { addToView: false, path: "../../JSONLayers/layers/oosaka_miyakojima_lod1.json" },
    { addToView: false, path: "../../JSONLayers/layers/oosaka_naniwa_lod1.json" },
    { addToView: false, path: "../../JSONLayers/layers/oosaka_nishi_lod1.json" },
    { addToView: false, path: "../../JSONLayers/layers/oosaka_suminoe_lod1.json" },
    { addToView: false, path: "../../JSONLayers/layers/oosaka_sumiyoshi_lod1.json" },
    { addToView: false, path: "../../JSONLayers/layers/oosaka_taisho_lod1.json" },
    { addToView: false, path: "../../JSONLayers/layers/oosaka_tennoji_lod1.json" },
    { addToView: false, path: "../../JSONLayers/layers/oosaka_tsurumi_lod1.json" },
    { addToView: false, path: "../../JSONLayers/layers/oosaka_yodogawa_lod1.json" },
    { addToView: false, path: "../../JSONLayers/layers/oosaka_nishinari_lod1.json" },
    { addToView: false, path: "../../JSONLayers/layers/oosaka_nishiyodogawa_lod1.json" },
    // 大阪(LOD2)
    { addToView: false, path: "../../JSONLayers/layers/oosaka_chuo_lod2.json" },
    { addToView: false, path: "../../JSONLayers/layers/oosaka_higashiyodogawa_lod2.json" },
    { addToView: false, path: "../../JSONLayers/layers/oosaka_yodogawa_lod2.json" },
    { addToView: false, path: "../../JSONLayers/layers/oosaka_kita_lod2.json" },
    { addToView: false, path: "../../JSONLayers/layers/oosaka_konohana_lod2.json" },
    // 大阪(LOD2_no_texture)
    { addToView: false, path: "../../JSONLayers/layers/oosaka_chuo_lod2_no_texture.json" },
    { addToView: false, path: "../../JSONLayers/layers/oosaka_higashiyodogawa_lod2_no_texture.json" },
    { addToView: false, path: "../../JSONLayers/layers/oosaka_yodogawa_lod2_no_texture.json" },
    { addToView: false, path: "../../JSONLayers/layers/oosaka_kita_lod2_no_texture.json" },
    { addToView: false, path: "../../JSONLayers/layers/oosaka_konohana_lod2_no_texture.json" },
    // つくば(LOD1)
    { addToView: false, path: "../../JSONLayers/layers/tsukuba_bldg_lod1.json" },
    // つくば(LOD2)
    { addToView: false, path: "../../JSONLayers/layers/tsukuba_bldg_lod2.json" },
    // つくば(LOD2_no_texture)
    { addToView: false, path: "../../JSONLayers/layers/tsukuba_bldg_lod2_no_texture.json" },
];