var APP_DATA = {
  "scenes": [
    {
      "id": "0-street-level",
      "name": "Street Level",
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
        "yaw": -3.0004317733622887,
        "pitch": -0.201832059363241,
        "fov": 1.2543877506952101
      },
      "linkHotspots": [
        {
          "yaw": 3.0533949654125925,
          "pitch": -0.4065314458277527,
          "rotation": 0,
          "target": "1-entrance-door"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-entrance-door",
      "name": "Entrance Door",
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
          "yaw": -0.03135139781058882,
          "pitch": 0.6289178696120388,
          "rotation": 0,
          "target": "0-street-level"
        },
        {
          "yaw": -3.12848498313779,
          "pitch": -0.005298694680107019,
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
          "target": "1-entrance-door"
        },
        {
          "yaw": 1.37729243146509,
          "pitch": 0.22461786984352372,
          "rotation": 0,
          "target": "3-studio-kitchen"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-studio-kitchen",
      "name": "Studio Kitchen",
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
          "yaw": -1.1541938227319015,
          "pitch": -0.23438811418091277,
          "rotation": 0,
          "target": "2-staircase-level-1"
        },
        {
          "yaw": 0.2607041446687717,
          "pitch": 0.15690861765815356,
          "rotation": 0,
          "target": "4-studio-dining"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-studio-dining",
      "name": "Studio Dining",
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
          "yaw": -2.1487613220728594,
          "pitch": 0.12589099381986912,
          "rotation": 0,
          "target": "3-studio-kitchen"
        },
        {
          "yaw": 2.521490634321326,
          "pitch": -0.014634943891277175,
          "rotation": 0,
          "target": "5-studio-bedroom"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-studio-bedroom",
      "name": "Studio Bedroom",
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
          "yaw": -0.03763550656610093,
          "pitch": 0.06387820711922743,
          "rotation": 0,
          "target": "4-studio-dining"
        },
        {
          "yaw": -3.0565528336558465,
          "pitch": -0.050978174138688104,
          "rotation": 0,
          "target": "6-studio-bathroom"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-studio-bathroom",
      "name": "Studio Bathroom",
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
          "yaw": 1.0814890277948255,
          "pitch": 0.023289958216215823,
          "rotation": 0,
          "target": "5-studio-bedroom"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Shaare Hessed",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
