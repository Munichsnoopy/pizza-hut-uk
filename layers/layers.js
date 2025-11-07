var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Pizza_Hut_UK_sample_1 = new ol.format.GeoJSON();
var features_Pizza_Hut_UK_sample_1 = format_Pizza_Hut_UK_sample_1.readFeatures(json_Pizza_Hut_UK_sample_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Pizza_Hut_UK_sample_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Pizza_Hut_UK_sample_1.addFeatures(features_Pizza_Hut_UK_sample_1);
var lyr_Pizza_Hut_UK_sample_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Pizza_Hut_UK_sample_1, 
                style: style_Pizza_Hut_UK_sample_1,
                popuplayertitle: 'Pizza_Hut_UK_sample',
                interactive: true,
                title: '<img src="styles/legend/Pizza_Hut_UK_sample_1.png" /> Pizza_Hut_UK_sample'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_Pizza_Hut_UK_sample_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_Pizza_Hut_UK_sample_1];
lyr_Pizza_Hut_UK_sample_1.set('fieldAliases', {'Store No.': 'Store No.', 'Name': 'Name', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'Street': 'Street', 'City': 'City', 'Country': 'Country', 'Zip_Code': 'Zip_Code', 'Address': 'Address', 'Phone': 'Phone', 'URL': 'URL', 'Provider': 'Provider', 'Updated Date': 'Updated Date', 'Status': 'Status', 'Direction URL': 'Direction URL', });
lyr_Pizza_Hut_UK_sample_1.set('fieldImages', {'Store No.': '', 'Name': '', 'Latitude': '', 'Longitude': '', 'Street': '', 'City': '', 'Country': '', 'Zip_Code': '', 'Address': '', 'Phone': '', 'URL': '', 'Provider': '', 'Updated Date': '', 'Status': '', 'Direction URL': '', });
lyr_Pizza_Hut_UK_sample_1.set('fieldLabels', {'Store No.': 'no label', 'Name': 'no label', 'Latitude': 'no label', 'Longitude': 'no label', 'Street': 'no label', 'City': 'no label', 'Country': 'no label', 'Zip_Code': 'no label', 'Address': 'no label', 'Phone': 'no label', 'URL': 'no label', 'Provider': 'no label', 'Updated Date': 'no label', 'Status': 'no label', 'Direction URL': 'no label', });
lyr_Pizza_Hut_UK_sample_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});