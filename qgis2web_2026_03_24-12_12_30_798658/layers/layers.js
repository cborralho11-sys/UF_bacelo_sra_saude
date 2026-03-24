ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:3763").setExtent([17112.894053, -123194.477558, 19107.049960, -121932.868719]);
var wms_layers = [];

var lyr_ortoSat2023CorVerdadeira_0 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://ortos.dgterritorio.gov.pt/wms/ortosat2023",
                              attributions: ' ',
                              params: {
                                "LAYERS": "ortoSat2023-CorVerdadeira",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'ortoSat2023-CorVerdadeira',
                            popuplayertitle: 'ortoSat2023-CorVerdadeira',
                            type: 'base',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_ortoSat2023CorVerdadeira_0, 0]);
var format_LIM_FREGUESIAS_AC_1 = new ol.format.GeoJSON();
var features_LIM_FREGUESIAS_AC_1 = format_LIM_FREGUESIAS_AC_1.readFeatures(json_LIM_FREGUESIAS_AC_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3763'});
var jsonSource_LIM_FREGUESIAS_AC_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LIM_FREGUESIAS_AC_1.addFeatures(features_LIM_FREGUESIAS_AC_1);
var lyr_LIM_FREGUESIAS_AC_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LIM_FREGUESIAS_AC_1, 
                style: style_LIM_FREGUESIAS_AC_1,
                popuplayertitle: 'LIM_FREGUESIAS_AC',
                interactive: true,
                title: '<img src="styles/legend/LIM_FREGUESIAS_AC_1.png" /> LIM_FREGUESIAS_AC'
            });
var format_MOBILIARIO_2 = new ol.format.GeoJSON();
var features_MOBILIARIO_2 = format_MOBILIARIO_2.readFeatures(json_MOBILIARIO_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3763'});
var jsonSource_MOBILIARIO_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MOBILIARIO_2.addFeatures(features_MOBILIARIO_2);
cluster_MOBILIARIO_2 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_MOBILIARIO_2
});
var lyr_MOBILIARIO_2 = new ol.layer.Vector({
                declutter: false,
                source:cluster_MOBILIARIO_2, 
                style: style_MOBILIARIO_2,
                popuplayertitle: 'MOBILIARIO',
                interactive: true,
    title: 'MOBILIARIO<br />\
    <img src="styles/legend/MOBILIARIO_2_0.png" /> Bancos<br />\
    <img src="styles/legend/MOBILIARIO_2_1.png" /> Cadeiras<br />\
    <img src="styles/legend/MOBILIARIO_2_2.png" /> Mesas<br />\
    <img src="styles/legend/MOBILIARIO_2_3.png" /> Bebedouros<br />\
    <img src="styles/legend/MOBILIARIO_2_4.png" /> Papeleiras<br />\
    <img src="styles/legend/MOBILIARIO_2_5.png" /> Contentores de reciclagem (papel)<br />\
    <img src="styles/legend/MOBILIARIO_2_6.png" /> Contentores de reciclagem (vidro)<br />\
    <img src="styles/legend/MOBILIARIO_2_7.png" /> Contentores de reciclagem (plástico)<br />\
    <img src="styles/legend/MOBILIARIO_2_8.png" /> Contentores de resíduos orgânicos<br />\
    <img src="styles/legend/MOBILIARIO_2_9.png" /> Abrigos de autocarro<br />\
    <img src="styles/legend/MOBILIARIO_2_10.png" /> Parques de estacionamento para bicicletas<br />\
    <img src="styles/legend/MOBILIARIO_2_11.png" /> Equipamentos infantis : escorregas, baloiços, caixa de areia, etc.<br />\
    <img src="styles/legend/MOBILIARIO_2_12.png" /> Equipamentos de exercício ao ar livre : bicicleta, stepper, barra, etc.<br />\
    <img src="styles/legend/MOBILIARIO_2_13.png" /> Totens e MUPIS<br />\
    <img src="styles/legend/MOBILIARIO_2_14.png" /> Wi-Fi público<br />' });

lyr_ortoSat2023CorVerdadeira_0.setVisible(true);lyr_LIM_FREGUESIAS_AC_1.setVisible(true);lyr_MOBILIARIO_2.setVisible(true);
var layersList = [lyr_ortoSat2023CorVerdadeira_0,lyr_LIM_FREGUESIAS_AC_1,lyr_MOBILIARIO_2];
lyr_LIM_FREGUESIAS_AC_1.set('fieldAliases', {'fid': 'fid', 'Dicofre': 'Dicofre', 'Freguesia': 'Freguesia', 'Concelho': 'Concelho', 'Distrito': 'Distrito', 'TAA': 'TAA', 'Area_T_ha': 'Area_T_ha', 'Area_EA_ha': 'Area_EA_ha', 'Des_Simpli': 'Des_Simpli', });
lyr_MOBILIARIO_2.set('fieldAliases', {'fid': 'fid', 'MOBILIARIO_URBANO': 'MOBILIÁRIO URBANO', 'ESTADO_CONSERVACAO': 'ESTADO CONSERVAÇÃO', 'MATERIAL': 'MATERIAL', 'EQUIPAMENTO': 'EQUIPAMENTO', 'LOCALIZACAO': 'LOCALIZAÇÃO', 'DESCRICAO': 'DESCRIÇÃO', 'FOTO': 'FOTOGRAFIA', 'DATA': 'DATA', 'OBSERV': 'OBSERVAÇÕES', });
lyr_LIM_FREGUESIAS_AC_1.set('fieldImages', {'fid': '', 'Dicofre': 'TextEdit', 'Freguesia': 'TextEdit', 'Concelho': 'TextEdit', 'Distrito': 'TextEdit', 'TAA': 'TextEdit', 'Area_T_ha': 'TextEdit', 'Area_EA_ha': 'TextEdit', 'Des_Simpli': 'TextEdit', });
lyr_MOBILIARIO_2.set('fieldImages', {'fid': 'TextEdit', 'MOBILIARIO_URBANO': 'ValueMap', 'ESTADO_CONSERVACAO': 'ValueMap', 'MATERIAL': 'ValueMap', 'EQUIPAMENTO': 'ValueMap', 'LOCALIZACAO': 'TextEdit', 'DESCRICAO': 'TextEdit', 'FOTO': 'ExternalResource', 'DATA': 'DateTime', 'OBSERV': 'TextEdit', });
lyr_LIM_FREGUESIAS_AC_1.set('fieldLabels', {'fid': 'no label', 'Dicofre': 'no label', 'Freguesia': 'header label - visible with data', 'Concelho': 'no label', 'Distrito': 'no label', 'TAA': 'no label', 'Area_T_ha': 'no label', 'Area_EA_ha': 'no label', 'Des_Simpli': 'no label', });
lyr_MOBILIARIO_2.set('fieldLabels', {'fid': 'header label - visible with data', 'MOBILIARIO_URBANO': 'header label - visible with data', 'ESTADO_CONSERVACAO': 'header label - visible with data', 'MATERIAL': 'header label - visible with data', 'EQUIPAMENTO': 'header label - visible with data', 'LOCALIZACAO': 'header label - visible with data', 'DESCRICAO': 'header label - visible with data', 'FOTO': 'header label - visible with data', 'DATA': 'header label - visible with data', 'OBSERV': 'header label - visible with data', });
lyr_MOBILIARIO_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});