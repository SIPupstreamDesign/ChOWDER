let Folder;
let LayN = "";
let timelist; // 点群の時系列データ情報を格納する変数

// 初期レイヤの追加関数
export async function addInitialLayers(initialLayers, viewer) {
    for (let i = 0; i < initialLayers.length; i++) {
        await fetchData(initialLayers[i], viewer);
    }
}

async function fetchData(layer, viewer) {
    try {
        const response = await fetch(layer.path);
        const data = await response.json();

        //TODO: JSON内のパスが相対パスのものを絶対パスに変換する
        changePath(data, "url");
        // changePath(data, "style");

        // サーバにある点群データのフォルダ名を取得
        if (data.source.timeline) {
            const index = data.source.url.indexOf("[");
            const ParentPath = data.source.url.substring(0, index);
            getFolderName(ParentPath);
        }

        if (layer.addToView === false) {
            addCandidateLayer(data, viewer);
        } else {
            initLayer(data, viewer);
        }

    } catch (error) {
        console.log(layer);
        console.error(`Error fetching data: ${error}`);
    }
}

function initLayer(config, viewer) {
    // TODO: JSON内のパスが相対パスのものを絶対パスに変換する
    changePath(config, "url");

    switch (config.source.type) {
        // カラーレイヤ
        case "color":
            addColorLayer(config, viewer);
            break;

        // エレベーションレイヤ
        case "elevation":
            addElevationLayer(config, viewer);
            break;

        default:
            console.log(config.id + "は追加できませんでした。");
            break;
    }
}

// カラーレイヤの追加関数
export function addColorLayer(config, viewer) {
    let local_file;
    local_file = JSON.stringify(config); // JSON文字列化
    local_file = JSON.parse(local_file); // JSON文字列化したものを戻す

    let sSource;
    let colorLayer;

    // 時系列データの連動
    if (local_file.source.timeline) {

        local_file.timelist = timelist;

        changePath(local_file, "url");

        let dateTime = String(getNearestTiem(local_file));
        let year = dateTime.substring(0, 4);
        let month = dateTime.substring(4, 6);
        let day = dateTime.substring(6, 8);
        let hour = dateTime.substring(8, 10);
        let minute = dateTime.substring(10, 12);

        local_file.source.url = local_file.source.url.replace("[YYYY]", year);
        local_file.source.url = local_file.source.url.replace("[MM]", month);
        local_file.source.url = local_file.source.url.replace("[DD]", day);
        local_file.source.url = local_file.source.url.replace("[hh]", hour);
        local_file.source.url = local_file.source.url.replace("[mm]", minute.slice(0, -1) + '0');
    }

    switch (local_file.source.protocol) {
        case "TMS":
            sSource = new itowns.TMSSource(local_file.source);
            colorLayer = new itowns.ColorLayer(local_file.id, {
                source: sSource
            });
            colorLayer.visible = local_file.source.view
            viewer.addLayer(colorLayer).then(menuGlobe.addLayerGUI.bind(menuGlobe));

            break;
        case "Potree":
            sSource = new itowns.PotreeSource(local_file.source);
            colorLayer = new itowns.PotreeLayer(local_file.id, {
                source: sSource,
            });
            colorLayer.material.maxAttenuatedSize = 15;
            colorLayer.sseThreshold = 0;
            colorLayer.clientSseThreshold = 0;

            itowns.View.prototype.addLayer.call(viewer, colorLayer).then(menuGlobe.addLayerGUI.bind(menuGlobe));

            break;
        case "copc":
            sSource = new itowns.CopcSource({
                ...local_file.source,
                colorDepth: 8,
            });
            colorLayer = new itowns.CopcLayer(local_file.id, {
                source: sSource,
            });
            // colorLayer.visibleFlag = true;
            colorLayer.sseThreshold = 0;
            colorLayer.clientSseThreshold = 0;
            colorLayer.material.maxAttenuatedSize = 15;
            // colorLayer.zoom = {
            //     max: 20,
            //     min: 0
            // };

            itowns.View.prototype.addLayer.call(viewer, colorLayer).then(menuGlobe.addLayerGUI.bind(menuGlobe));

            break;
        case "plateau":
        case "pointcloud":
            sSource = new itowns.OGC3DTilesSource(local_file.source);
            colorLayer = new itowns.OGC3DTilesLayer(local_file.id, {
                source: sSource,
                pntsSizeMode: itowns.PNTS_SIZE_MODE.ATTENUATED
            }, viewer);
            colorLayer.visibleFlag = true;
            colorLayer.bVolume = false;
            colorLayer.sseThreshold = 0;
            colorLayer.clientSseThreshold = 0;
            colorLayer.pntsMaxAttenuatedSize = 15;
            // colorLayer.zoom = {
            //     max: 20,
            //     min: 0
            // };

            colorLayer.minZoom = 0;
            colorLayer.maxZoom = 20;

            // if (local_file.source.protocol === "pointcloud") {
            //     colorLayer.hasPnts = true
            // }


            colorLayer.tilesRenderer.manager.addHandler(/\.drc$/g, draco);

            itowns.View.prototype.addLayer.call(viewer, colorLayer).then(menuGlobe.addLayerGUI.bind(menuGlobe));

            break;
        default:

            break;
    }
}

// エレベーションレイヤの追加関数
function addElevationLayer(config, viewer) {
    const elevationSource = new itowns.TMSSource(config.source);
    const elevationLayer = new itowns.ElevationLayer(config.id, {
        source: elevationSource,
        zmin: 0
    });
    viewer.addLayer(elevationLayer).then(menuGlobe.addLayerGUI.bind(menuGlobe));
}

// 「レイヤー追加」レイヤの追加関数
function addCandidateLayer(config, viewer) {
    if (!menuGlobe.subLayerGui.hasFolder(config.folder)) {
        menuGlobe.subLayerGui.show();
        Folder = menuGlobe.subLayerGui.addFolder(config.folder);
    }

    if (config.source[config.id] === true) {
        // タイムラインの設定
        if (config.rangebar) {
            showRangeBar(config.rangebar);
        }

        initLayer(config, viewer);
    }

    Folder.add(config.source, config.id).onChange(function () {
        LayN = this.property;

        if (this.object[LayN] === true) {
            if (viewer.getLayerById(config.id)) {
                alert("このレイヤーはすでに追加されています。");
                this.object[LayN] = false;
                return;
            }


            // タイムラインの設定
            if (config.rangebar) {
                showRangeBar(config.rangebar);
            }

            initLayer(config, viewer);
        } else {
            viewer.removeLayer(LayN);
            menuGlobe.removeLayersGUI(LayN);
            viewer.notifyChange();
        }
    });

}

function formatDate(date, format) {
    const weekday = ["日", "月", "火", "水", "木", "金", "土"];
    if (!format) {
        format = 'YYYY/MM/DD(WW) hh:mm:ss'
    }
    format = format.replace(/YYYY/g, date.getFullYear());
    format = format.replace(/MM/g, ('0' + (date.getMonth() + 1)).slice(-2));
    format = format.replace(/DD/g, ('0' + date.getDate()).slice(-2));
    format = format.replace(/WW/g, weekday[date.getDay()]);
    format = format.replace(/hh/g, ('0' + date.getHours()).slice(-2));
    format = format.replace(/mm/g, ('0' + date.getMinutes()).slice(-2));
    format = format.replace(/ss/g, ('0' + date.getSeconds()).slice(-2));
    return format;
}

function getNearestTiem(file) {
    let objOptions = $("#timeline").k2goTimeline("getOptions");

    let currentTime = objOptions.currentTime;

    let year = formatDate(currentTime, 'YYYY');
    let month = formatDate(currentTime, 'MM');
    let day = formatDate(currentTime, 'DD');
    let hour = formatDate(currentTime, 'hh');
    let minutes = formatDate(currentTime, 'mm').slice(0, -1) + '0';
    let targetTime = Number(year + month + day + hour + minutes);
    let closestTime = null;

    for (let i = file.timelist.length - 1; i >= 0; i--) {
        let time = file.timelist[i];
        if (time <= targetTime) {
            closestTime = time;
            break; // 最後に見つかった時刻が最も近い時刻なので、ループを終了します
        } else {
            closestTime = file.timelist[0];
        }
    }

    return closestTime;
}

//TODO: JSON内のパスが相対パスのものを絶対パスに変換する
function changePath(config, path) {
    let url = config.source[path];
    if (url && !url.startsWith("http")) {
        config.source[path] = baseUrl + url;
    }
}

function getFolderName(path) {
    fetch(path)
        .then((data) => data.text())
        .then((res) => {
            // aタグのhref属性値が数字12桁のものだけを抽出　→ 抽出される文字列の例「'href="201910100000/'」
            let matches = res.match(/href="(\d{12})\//g);
            // 抽出した数字部分だけを取り出す　→ 抽出される文字列の例「"201910100000"」
            let extractedNumbers = matches.map(function (match) {
                return match.match(/\d{12}/)[0];
            });

            timelist = extractedNumbers;
        });
}


function showRangeBar(rangeTime) {
    let objOptions = $("#timeline").k2goTimeline("getOptions");

    let objTimeInfo = {};
    objTimeInfo.minTime = objOptions.minTime;
    objTimeInfo.maxTime = objOptions.maxTime;
    objTimeInfo.startTime = new Date(rangeTime.start.year, rangeTime.start.month - 1, rangeTime.start.day, rangeTime.start.hour - 1);
    objTimeInfo.endTime = new Date(rangeTime.end.year, rangeTime.end.month - 1, rangeTime.end.day, rangeTime.end.hour + 1);
    objTimeInfo.currentTime = new Date(rangeTime.start.year, rangeTime.start.month - 1, rangeTime.start.day, rangeTime.start.hour);

    $("#timeline").k2goTimeline("create",
        {
            timeInfo: objTimeInfo,
            callback: function (pTimeInfo) {
                $Env.creating = false;
                $("#zoom-range").trigger("input");
            }
        });

    fnc.adjustRangeBar();

    $("#button_range").addClass("active");

    if ($("#button_range").hasClass("active")) {
        $(".k2go-timeline-rail").css({ pointerEvents: "none" });
        $(".k2go-timeline-rail > *").css({ pointerEvents: "auto" });
        $("#button_loop").css({ visibility: "visible" });
        $("#cal").addClass("disable1");
        $("#current_time").addClass("disable1");

        let objRangeStartTime = new Date(rangeTime.start.year, rangeTime.start.month - 1, rangeTime.start.day, rangeTime.start.hour);
        let objRangeEndTime = new Date(rangeTime.end.year, rangeTime.end.month - 1, rangeTime.end.day, rangeTime.end.hour);


        $("#timeline").k2goTimeline("showRangeBar", { rangeStartTime: objRangeStartTime, rangeEndTime: objRangeEndTime });
        objOptions.rangeChange({ rangeStartTime: objRangeStartTime, rangeEndTime: objRangeEndTime });

    }

}