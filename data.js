var APP_DATA = {
  "scenes": [
    {
      "id": "0-salon-de-conferencia-puerta",
      "name": "SALON DE CONFERENCIA PUERTA",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -0.796829206667967,
        "pitch": 0,
        "fov": 1.38217411905719
      },
      "linkHotspots": [
        {
          "yaw": -0.6324116416232624,
          "pitch": 0.08421129564095509,
          "rotation": 0,
          "target": "4-salon-de-conferencia-esquina"
        },
        {
          "yaw": -2.198639142240973,
          "pitch": 0.21153012372824875,
          "rotation": 0,
          "target": "10-pasillo-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-oficina-subdirector",
      "name": "OFICINA SUBDIRECTOR",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.6427779590533582,
          "pitch": 0.15126052698824743,
          "rotation": 0,
          "target": "2-asistente"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-asistente",
      "name": "ASISTENTE",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.8699059191584819,
          "pitch": 0.18356171096593066,
          "rotation": 0,
          "target": "1-oficina-subdirector"
        },
        {
          "yaw": -2.483254196096535,
          "pitch": 0.15583376790729986,
          "rotation": 0,
          "target": "7-pasillo-4"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-laboratorio-de-informatica",
      "name": "LABORATORIO DE INFORMATICA",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.6627183033998207,
          "pitch": 0.1519877660108726,
          "rotation": 0,
          "target": "9-cuarto-de-servidores"
        },
        {
          "yaw": -2.1945500676750775,
          "pitch": 0.19097203112727712,
          "rotation": 0,
          "target": "7-pasillo-4"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-salon-de-conferencia-esquina",
      "name": "SALON DE CONFERENCIA ESQUINA",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.7550224117181514,
          "pitch": 0.11595933894209587,
          "rotation": 0,
          "target": "0-salon-de-conferencia-puerta"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-director-cibernetico",
      "name": "DIRECTOR CIBERNETICO",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.8850908012064238,
          "pitch": 0.1921092009776597,
          "rotation": 0,
          "target": "6-pasillo-3"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-pasillo-3",
      "name": "PASILLO 3",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 2.138041599825799,
          "pitch": 0.10498392014343239,
          "rotation": 0,
          "target": "5-director-cibernetico"
        },
        {
          "yaw": 0.4025000187739636,
          "pitch": 0.206147407865501,
          "rotation": 0,
          "target": "8-centro-de-monitoreo-1"
        },
        {
          "yaw": 1.5110156347061263,
          "pitch": 0.13613886133418873,
          "rotation": 0,
          "target": "7-pasillo-4"
        },
        {
          "yaw": -2.6502555883831427,
          "pitch": 0.19489148205117068,
          "rotation": 0,
          "target": "12-pasillo-2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "7-pasillo-4",
      "name": "PASILLO 4",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.2603290146435846,
          "pitch": 0.1172377185917739,
          "rotation": 0,
          "target": "3-laboratorio-de-informatica"
        },
        {
          "yaw": -0.8185284359800455,
          "pitch": 0.23020871088407446,
          "rotation": 0,
          "target": "2-asistente"
        },
        {
          "yaw": 1.4209682808880402,
          "pitch": 0.2535158774150652,
          "rotation": 0,
          "target": "6-pasillo-3"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "8-centro-de-monitoreo-1",
      "name": "CENTRO DE MONITOREO 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.2195531326406481,
          "pitch": 0.08611876292659026,
          "rotation": 0,
          "target": "11-centro-de-monitoreo-2"
        },
        {
          "yaw": -1.8308261028322583,
          "pitch": 0.2854247163760988,
          "rotation": 0,
          "target": "6-pasillo-3"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "9-cuarto-de-servidores",
      "name": "CUARTO DE SERVIDORES",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 2.228801023290238,
          "pitch": 0.18882406586836709,
          "rotation": 0,
          "target": "3-laboratorio-de-informatica"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "10-pasillo-1",
      "name": "PASILLO 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.19333845854410292,
          "pitch": 0.08648493834661863,
          "rotation": 0,
          "target": "12-pasillo-2"
        },
        {
          "yaw": -2.1962761701106306,
          "pitch": 0.061133771684474425,
          "rotation": 0,
          "target": "0-salon-de-conferencia-puerta"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "11-centro-de-monitoreo-2",
      "name": "CENTRO DE MONITOREO 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.31396995956597173,
          "pitch": 0.08991814466468462,
          "rotation": 0,
          "target": "8-centro-de-monitoreo-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "12-pasillo-2",
      "name": "PASILLO 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.009654779923742751,
          "pitch": 0.012209336846822794,
          "rotation": 0,
          "target": "6-pasillo-3"
        },
        {
          "yaw": -3.115053289952712,
          "pitch": 0.04225668142037975,
          "rotation": 0,
          "target": "10-pasillo-1"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "20260717 TOUR OFICINA LFP",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
