var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_NYC_Planimetric_Database__Parking_Lot_20251118copy_1 = new ol.format.GeoJSON();
var features_NYC_Planimetric_Database__Parking_Lot_20251118copy_1 = format_NYC_Planimetric_Database__Parking_Lot_20251118copy_1.readFeatures(json_NYC_Planimetric_Database__Parking_Lot_20251118copy_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_NYC_Planimetric_Database__Parking_Lot_20251118copy_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_NYC_Planimetric_Database__Parking_Lot_20251118copy_1.addFeatures(features_NYC_Planimetric_Database__Parking_Lot_20251118copy_1);
var lyr_NYC_Planimetric_Database__Parking_Lot_20251118copy_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_NYC_Planimetric_Database__Parking_Lot_20251118copy_1, 
                style: style_NYC_Planimetric_Database__Parking_Lot_20251118copy_1,
                popuplayertitle: 'NYC_Planimetric_Database__Parking_Lot_20251118 copy',
                interactive: true,
                title: '<img src="styles/legend/NYC_Planimetric_Database__Parking_Lot_20251118copy_1.png" /> NYC_Planimetric_Database__Parking_Lot_20251118 copy'
            });
var format_DCM_StreetCenterLine_20251118_2 = new ol.format.GeoJSON();
var features_DCM_StreetCenterLine_20251118_2 = format_DCM_StreetCenterLine_20251118_2.readFeatures(json_DCM_StreetCenterLine_20251118_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DCM_StreetCenterLine_20251118_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DCM_StreetCenterLine_20251118_2.addFeatures(features_DCM_StreetCenterLine_20251118_2);
var lyr_DCM_StreetCenterLine_20251118_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DCM_StreetCenterLine_20251118_2, 
                style: style_DCM_StreetCenterLine_20251118_2,
                popuplayertitle: 'DCM_StreetCenterLine_20251118',
                interactive: true,
                title: '<img src="styles/legend/DCM_StreetCenterLine_20251118_2.png" /> DCM_StreetCenterLine_20251118'
            });
var format_DCM_Arterials_and_Major_Streets_2834337477592139189_3 = new ol.format.GeoJSON();
var features_DCM_Arterials_and_Major_Streets_2834337477592139189_3 = format_DCM_Arterials_and_Major_Streets_2834337477592139189_3.readFeatures(json_DCM_Arterials_and_Major_Streets_2834337477592139189_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DCM_Arterials_and_Major_Streets_2834337477592139189_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DCM_Arterials_and_Major_Streets_2834337477592139189_3.addFeatures(features_DCM_Arterials_and_Major_Streets_2834337477592139189_3);
var lyr_DCM_Arterials_and_Major_Streets_2834337477592139189_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DCM_Arterials_and_Major_Streets_2834337477592139189_3, 
                style: style_DCM_Arterials_and_Major_Streets_2834337477592139189_3,
                popuplayertitle: 'DCM_Arterials_and_Major_Streets_2834337477592139189',
                interactive: true,
                title: '<img src="styles/legend/DCM_Arterials_and_Major_Streets_2834337477592139189_3.png" /> DCM_Arterials_and_Major_Streets_2834337477592139189'
            });

lyr_OSMStandard_0.setVisible(true);lyr_NYC_Planimetric_Database__Parking_Lot_20251118copy_1.setVisible(true);lyr_DCM_StreetCenterLine_20251118_2.setVisible(true);lyr_DCM_Arterials_and_Major_Streets_2834337477592139189_3.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_NYC_Planimetric_Database__Parking_Lot_20251118copy_1,lyr_DCM_StreetCenterLine_20251118_2,lyr_DCM_Arterials_and_Major_Streets_2834337477592139189_3];
lyr_NYC_Planimetric_Database__Parking_Lot_20251118copy_1.set('fieldAliases', {':id': ':id', ':version': ':version', ':created_at': ':created_at', ':updated_at': ':updated_at', 'source_id': 'source_id', 'feat_code': 'feat_code', 'sub_code': 'sub_code', 'status': 'status', 'shape_leng': 'shape_leng', 'shape_area': 'shape_area', });
lyr_DCM_StreetCenterLine_20251118_2.set('fieldAliases', {':id': ':id', ':version': ':version', ':created_at': ':created_at', ':updated_at': ':updated_at', 'borough': 'borough', 'feat_type': 'feat_type', 'feat_statu': 'feat_statu', 'street_nm': 'street_nm', 'honorary_nm': 'honorary_nm', 'old_st_nm': 'old_st_nm', 'streetwidt': 'streetwidt', 'route_type': 'route_type', 'roadway_typ': 'roadway_typ', 'build_stat': 'build_stat', 'record_st': 'record_st', 'paper_st': 'paper_st', 'stair_st': 'stair_st', 'cco_st': 'cco_st', 'marg_wharf': 'marg_wharf', 'edit_date': 'edit_date', });
lyr_DCM_Arterials_and_Major_Streets_2834337477592139189_3.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Borough': 'Borough', 'Boro_Code': 'Boro_Code', 'Route_Name': 'Route_Name', 'Route_Type': 'Route_Type', 'Route_Sub': 'Route_Sub', 'Route_Stat': 'Route_Stat', 'Shape_Leng': 'Shape_Leng', });
lyr_NYC_Planimetric_Database__Parking_Lot_20251118copy_1.set('fieldImages', {':id': '', ':version': '', ':created_at': '', ':updated_at': '', 'source_id': '', 'feat_code': '', 'sub_code': '', 'status': '', 'shape_leng': '', 'shape_area': '', });
lyr_DCM_StreetCenterLine_20251118_2.set('fieldImages', {':id': '', ':version': '', ':created_at': '', ':updated_at': '', 'borough': '', 'feat_type': '', 'feat_statu': '', 'street_nm': '', 'honorary_nm': '', 'old_st_nm': '', 'streetwidt': '', 'route_type': '', 'roadway_typ': '', 'build_stat': '', 'record_st': '', 'paper_st': '', 'stair_st': '', 'cco_st': '', 'marg_wharf': '', 'edit_date': '', });
lyr_DCM_Arterials_and_Major_Streets_2834337477592139189_3.set('fieldImages', {'OBJECTID': '', 'Borough': '', 'Boro_Code': '', 'Route_Name': '', 'Route_Type': '', 'Route_Sub': '', 'Route_Stat': '', 'Shape_Leng': '', });
lyr_NYC_Planimetric_Database__Parking_Lot_20251118copy_1.set('fieldLabels', {':id': 'no label', ':version': 'no label', ':created_at': 'no label', ':updated_at': 'no label', 'source_id': 'no label', 'feat_code': 'no label', 'sub_code': 'no label', 'status': 'no label', 'shape_leng': 'no label', 'shape_area': 'no label', });
lyr_DCM_StreetCenterLine_20251118_2.set('fieldLabels', {':id': 'no label', ':version': 'no label', ':created_at': 'no label', ':updated_at': 'no label', 'borough': 'no label', 'feat_type': 'no label', 'feat_statu': 'no label', 'street_nm': 'no label', 'honorary_nm': 'no label', 'old_st_nm': 'no label', 'streetwidt': 'no label', 'route_type': 'no label', 'roadway_typ': 'no label', 'build_stat': 'no label', 'record_st': 'no label', 'paper_st': 'no label', 'stair_st': 'no label', 'cco_st': 'no label', 'marg_wharf': 'no label', 'edit_date': 'no label', });
lyr_DCM_Arterials_and_Major_Streets_2834337477592139189_3.set('fieldLabels', {'OBJECTID': 'no label', 'Borough': 'no label', 'Boro_Code': 'no label', 'Route_Name': 'no label', 'Route_Type': 'no label', 'Route_Sub': 'no label', 'Route_Stat': 'no label', 'Shape_Leng': 'no label', });
lyr_DCM_Arterials_and_Major_Streets_2834337477592139189_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});