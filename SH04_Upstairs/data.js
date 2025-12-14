var APP_DATA = {
  "scenes": [
    {
      "id": "0-street-entrance",
      "name": "Street Entrance",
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
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1472,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 3.038285571032028,
          "pitch": -0.4022156869036557,
          "rotation": 0,
          "target": "1-main-entrance"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-main-entrance",
      "name": "Main Entrance",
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
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1472,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.011401152176118146,
          "pitch": 0.5859729377264138,
          "rotation": 0,
          "target": "0-street-entrance"
        },
        {
          "yaw": -3.089506675171407,
          "pitch": 0.012138058452880074,
          "rotation": 0,
          "target": "2-staircase-level-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-staircase-level-1",
      "name": "Staircase Level 1",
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
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1472,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0,
          "pitch": 0,
          "rotation": 0,
          "target": "1-main-entrance"
        },
        {
          "yaw": 3.0519132327687437,
          "pitch": -0.37855637932658937,
          "rotation": 0,
          "target": "3-staircase-level-3"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-staircase-level-3",
      "name": "Staircase Level 3",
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
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1472,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.1321036910180311,
          "pitch": 0.5825344542043425,
          "rotation": 0,
          "target": "2-staircase-level-1"
        },
        {
          "yaw": 1.9191143048044763,
          "pitch": 0.3483152067722308,
          "rotation": 0,
          "target": "4-upstairs-kitchen"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-upstairs-kitchen",
      "name": "Upstairs Kitchen",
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
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1472,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 3.0187778452896197,
          "pitch": 0.02084336230276662,
          "rotation": 0,
          "target": "5-upstairs-dining-room"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-upstairs-dining-room",
      "name": "Upstairs Dining Room",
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
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1472,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.7657054879411582,
          "pitch": 0.18200005413703124,
          "rotation": 0,
          "target": "4-upstairs-kitchen"
        },
        {
          "yaw": -1.448464983254496,
          "pitch": 0.1649765901240201,
          "rotation": 0,
          "target": "10-upstairs-bedroom-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-upstairs-hallway",
      "name": "Upstairs Hallway",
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
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1472,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -2.4768498602215185,
          "pitch": 0.152965663922501,
          "rotation": 0,
          "target": "9-upstairs-bedroom-2"
        },
        {
          "yaw": 2.4962416755048364,
          "pitch": -0.011154858507790522,
          "rotation": 0,
          "target": "7-upstairs-bathroom"
        },
        {
          "yaw": 0.5712374414625021,
          "pitch": 0.21825297686158152,
          "rotation": 0,
          "target": "8-upstairs-shower"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "7-upstairs-bathroom",
      "name": "Upstairs Bathroom",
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
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1472,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.3653450510001477,
          "pitch": 0.13932651024186526,
          "rotation": 0,
          "target": "6-upstairs-hallway"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "8-upstairs-shower",
      "name": "Upstairs Shower",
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
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1472,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.3501838434145448,
          "pitch": 0.11269830116385471,
          "rotation": 0,
          "target": "6-upstairs-hallway"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "9-upstairs-bedroom-2",
      "name": "Upstairs Bedroom 2",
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
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1472,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.24464742441098508,
          "pitch": 0.21388852436990646,
          "rotation": 0,
          "target": "6-upstairs-hallway"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "10-upstairs-bedroom-1",
      "name": "Upstairs Bedroom 1",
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
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1472,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.2667446515908054,
          "pitch": 0.048396006999407604,
          "rotation": 0,
          "target": "5-upstairs-dining-room"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Shaare Hessed 3 Room Apt",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
