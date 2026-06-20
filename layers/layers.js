var wms_layers = [];


        var lyr_GoogleSatelliteHybrid_0 = new ol.layer.Tile({
            'title': 'Google Satellite Hybrid',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_gza_1 = new ol.format.GeoJSON();
var features_gza_1 = format_gza_1.readFeatures(json_gza_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_gza_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_gza_1.addFeatures(features_gza_1);
var lyr_gza_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_gza_1, 
                style: style_gza_1,
                popuplayertitle: 'gza',
                interactive: true,
                title: '<img src="styles/legend/gza_1.png" /> gza'
            });
var format_atm_2 = new ol.format.GeoJSON();
var features_atm_2 = format_atm_2.readFeatures(json_atm_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_atm_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_atm_2.addFeatures(features_atm_2);
var lyr_atm_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_atm_2, 
                style: style_atm_2,
                popuplayertitle: 'atm',
                interactive: true,
                title: '<img src="styles/legend/atm_2.png" /> atm'
            });
var format_beautyshop_3 = new ol.format.GeoJSON();
var features_beautyshop_3 = format_beautyshop_3.readFeatures(json_beautyshop_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_beautyshop_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_beautyshop_3.addFeatures(features_beautyshop_3);
var lyr_beautyshop_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_beautyshop_3, 
                style: style_beautyshop_3,
                popuplayertitle: 'beautyshop',
                interactive: true,
                title: '<img src="styles/legend/beautyshop_3.png" /> beautyshop'
            });
var format_stadioni_point_4 = new ol.format.GeoJSON();
var features_stadioni_point_4 = format_stadioni_point_4.readFeatures(json_stadioni_point_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_stadioni_point_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_stadioni_point_4.addFeatures(features_stadioni_point_4);
var lyr_stadioni_point_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_stadioni_point_4, 
                style: style_stadioni_point_4,
                popuplayertitle: 'stadioni_point',
                interactive: true,
                title: '<img src="styles/legend/stadioni_point_4.png" /> stadioni_point'
            });
var format_skola_5 = new ol.format.GeoJSON();
var features_skola_5 = format_skola_5.readFeatures(json_skola_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_skola_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_skola_5.addFeatures(features_skola_5);
var lyr_skola_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_skola_5, 
                style: style_skola_5,
                popuplayertitle: 'skola',
                interactive: false,
                title: '<img src="styles/legend/skola_5.png" /> skola'
            });
var format_sadguri_6 = new ol.format.GeoJSON();
var features_sadguri_6 = format_sadguri_6.readFeatures(json_sadguri_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_sadguri_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_sadguri_6.addFeatures(features_sadguri_6);
var lyr_sadguri_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_sadguri_6, 
                style: style_sadguri_6,
                popuplayertitle: 'sadguri',
                interactive: true,
                title: '<img src="styles/legend/sadguri_6.png" /> sadguri'
            });
var format_kape_7 = new ol.format.GeoJSON();
var features_kape_7 = format_kape_7.readFeatures(json_kape_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_kape_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_kape_7.addFeatures(features_kape_7);
var lyr_kape_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_kape_7, 
                style: style_kape_7,
                popuplayertitle: 'kape',
                interactive: true,
                title: '<img src="styles/legend/kape_7.png" /> kape'
            });
var format_eklesia_8 = new ol.format.GeoJSON();
var features_eklesia_8 = format_eklesia_8.readFeatures(json_eklesia_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_eklesia_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_eklesia_8.addFeatures(features_eklesia_8);
var lyr_eklesia_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_eklesia_8, 
                style: style_eklesia_8,
                popuplayertitle: 'eklesia',
                interactive: true,
                title: '<img src="styles/legend/eklesia_8.png" /> eklesia'
            });
var format_photo_9 = new ol.format.GeoJSON();
var features_photo_9 = format_photo_9.readFeatures(json_photo_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_photo_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_photo_9.addFeatures(features_photo_9);
var lyr_photo_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_photo_9, 
                style: style_photo_9,
                popuplayertitle: 'photo',
                interactive: false,
                title: '<img src="styles/legend/photo_9.png" /> photo'
            });

lyr_GoogleSatelliteHybrid_0.setVisible(true);lyr_gza_1.setVisible(true);lyr_atm_2.setVisible(true);lyr_beautyshop_3.setVisible(true);lyr_stadioni_point_4.setVisible(true);lyr_skola_5.setVisible(true);lyr_sadguri_6.setVisible(true);lyr_kape_7.setVisible(true);lyr_eklesia_8.setVisible(true);lyr_photo_9.setVisible(true);
var layersList = [lyr_GoogleSatelliteHybrid_0,lyr_gza_1,lyr_atm_2,lyr_beautyshop_3,lyr_stadioni_point_4,lyr_skola_5,lyr_sadguri_6,lyr_kape_7,lyr_eklesia_8,lyr_photo_9];
lyr_gza_1.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'street_name': 'street_name', 'Length_WGS': 'Length_WGS', 'Length_UTM': 'Length_UTM', 'edit_string': 'edit_string', 'edit_int': 'edit_int', });
lyr_atm_2.set('fieldAliases', {'fid': 'fid', 'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'name': 'name', 'x': 'x', 'y': 'y', });
lyr_beautyshop_3.set('fieldAliases', {'fid': 'fid', 'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'name': 'name', 'x': 'x', 'y': 'y', });
lyr_stadioni_point_4.set('fieldAliases', {'fid': 'fid', 'id': 'id', });
lyr_skola_5.set('fieldAliases', {'fid': 'fid', 'id': 'id', });
lyr_sadguri_6.set('fieldAliases', {'fid': 'fid', 'id': 'id', });
lyr_kape_7.set('fieldAliases', {'fid': 'fid', 'id': 'id', });
lyr_eklesia_8.set('fieldAliases', {'fid': 'fid', 'id': 'id', });
lyr_photo_9.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'Name': 'Name', 'Date': 'Date', 'Time': 'Time', 'Lon': 'Lon', 'Lat': 'Lat', 'Altitude': 'Altitude', 'North': 'North', 'Azimuth': 'Azimuth', 'Cam. Maker': 'Cam. Maker', 'Cam. Model': 'Cam. Model', 'Title': 'Title', 'Comment': 'Comment', 'Path': 'Path', 'RelPath': 'RelPath', 'Timestamp': 'Timestamp', 'Images': 'Images', 'Link': 'Link', 'Descriptio': 'Descriptio', });
lyr_gza_1.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'street_name': 'TextEdit', 'Length_WGS': 'TextEdit', 'Length_UTM': 'TextEdit', 'edit_string': '', 'edit_int': '', });
lyr_atm_2.set('fieldImages', {'fid': '', 'osm_id': '', 'code': '', 'fclass': '', 'name': '', 'x': '', 'y': '', });
lyr_beautyshop_3.set('fieldImages', {'fid': 'TextEdit', 'osm_id': 'TextEdit', 'code': 'TextEdit', 'fclass': 'TextEdit', 'name': 'TextEdit', 'x': 'TextEdit', 'y': 'TextEdit', });
lyr_stadioni_point_4.set('fieldImages', {'fid': '', 'id': '', });
lyr_skola_5.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', });
lyr_sadguri_6.set('fieldImages', {'fid': '', 'id': '', });
lyr_kape_7.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', });
lyr_eklesia_8.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', });
lyr_photo_9.set('fieldImages', {'fid': 'TextEdit', 'ID': 'TextEdit', 'Name': 'TextEdit', 'Date': 'TextEdit', 'Time': 'TextEdit', 'Lon': 'TextEdit', 'Lat': 'TextEdit', 'Altitude': 'TextEdit', 'North': 'TextEdit', 'Azimuth': 'TextEdit', 'Cam. Maker': 'TextEdit', 'Cam. Model': 'TextEdit', 'Title': 'TextEdit', 'Comment': 'TextEdit', 'Path': 'TextEdit', 'RelPath': 'TextEdit', 'Timestamp': 'TextEdit', 'Images': 'TextEdit', 'Link': 'TextEdit', 'Descriptio': 'TextEdit', });
lyr_gza_1.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'street_name': 'no label', 'Length_WGS': 'no label', 'Length_UTM': 'inline label - always visible', 'edit_string': 'no label', 'edit_int': 'no label', });
lyr_atm_2.set('fieldLabels', {'fid': 'no label', 'osm_id': 'no label', 'code': 'no label', 'fclass': 'inline label - always visible', 'name': 'inline label - always visible', 'x': 'no label', 'y': 'no label', });
lyr_beautyshop_3.set('fieldLabels', {'fid': 'no label', 'osm_id': 'no label', 'code': 'no label', 'fclass': 'inline label - always visible', 'name': 'inline label - always visible', 'x': 'no label', 'y': 'no label', });
lyr_stadioni_point_4.set('fieldLabels', {'fid': 'no label', 'id': 'no label', });
lyr_skola_5.set('fieldLabels', {'fid': 'no label', 'id': 'no label', });
lyr_sadguri_6.set('fieldLabels', {'fid': 'no label', 'id': 'no label', });
lyr_kape_7.set('fieldLabels', {'fid': 'no label', 'id': 'no label', });
lyr_eklesia_8.set('fieldLabels', {'fid': 'no label', 'id': 'no label', });
lyr_photo_9.set('fieldLabels', {'fid': 'no label', 'ID': 'no label', 'Name': 'no label', 'Date': 'no label', 'Time': 'no label', 'Lon': 'no label', 'Lat': 'no label', 'Altitude': 'no label', 'North': 'no label', 'Azimuth': 'no label', 'Cam. Maker': 'no label', 'Cam. Model': 'no label', 'Title': 'no label', 'Comment': 'no label', 'Path': 'no label', 'RelPath': 'no label', 'Timestamp': 'no label', 'Images': 'no label', 'Link': 'no label', 'Descriptio': 'no label', });
lyr_photo_9.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});