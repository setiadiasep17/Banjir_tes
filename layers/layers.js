var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_CuacaEkstream_1 = new ol.format.GeoJSON();
var features_CuacaEkstream_1 = format_CuacaEkstream_1.readFeatures(json_CuacaEkstream_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CuacaEkstream_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CuacaEkstream_1.addFeatures(features_CuacaEkstream_1);
var lyr_CuacaEkstream_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CuacaEkstream_1, 
                style: style_CuacaEkstream_1,
                popuplayertitle: 'Cuaca Ekstream',
                interactive: true,
                title: '<img src="styles/legend/CuacaEkstream_1.png" /> Cuaca Ekstream'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_CuacaEkstream_1.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_CuacaEkstream_1];
lyr_CuacaEkstream_1.set('fieldAliases', {'Id': 'Id', 'gridcode': 'gridcode', 'Kelas': 'Kelas', 'AREA_GEO': 'AREA_GEO', });
lyr_CuacaEkstream_1.set('fieldImages', {'Id': '', 'gridcode': '', 'Kelas': '', 'AREA_GEO': '', });
lyr_CuacaEkstream_1.set('fieldLabels', {'Id': 'inline label - always visible', 'gridcode': 'inline label - always visible', 'Kelas': 'inline label - always visible', 'AREA_GEO': 'inline label - always visible', });
lyr_CuacaEkstream_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});