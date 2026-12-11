import type { MapArt } from '../../shared/world.js';
// 由 tools.shared_art.scenes 生成；只记录复用素材与布局，禁止手工烘焙背景。
export const sharedScenes: Record<string, MapArt> = {
  "batch_work": {
    "art": "/assets/shared/room-paper.webp",
    "overlay": "",
    "start": {
      "x": 600,
      "y": 815
    },
    "points": {
      "convert_readings": {
        "x": 270,
        "y": 512
      },
      "filter_readings": {
        "x": 840,
        "y": 487
      },
      "flatten_batches": {
        "x": 330,
        "y": 732
      },
      "order_labels": {
        "x": 890,
        "y": 737
      }
    },
    "anchors": {
      "convert_readings": {
        "x": 270,
        "y": 357
      },
      "filter_readings": {
        "x": 840,
        "y": 320
      },
      "flatten_batches": {
        "x": 330,
        "y": 557
      },
      "order_labels": {
        "x": 890,
        "y": 578
      }
    },
    "nodes": [
      {
        "x": 600,
        "y": 815
      },
      {
        "x": 270,
        "y": 512
      },
      {
        "x": 840,
        "y": 487
      },
      {
        "x": 330,
        "y": 732
      },
      {
        "x": 890,
        "y": 737
      }
    ],
    "edges": [
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        0,
        3
      ],
      [
        0,
        4
      ]
    ],
    "floor": [
      [
        {
          "x": 125,
          "y": 300
        },
        {
          "x": 1075,
          "y": 300
        },
        {
          "x": 1075,
          "y": 840
        },
        {
          "x": 125,
          "y": 840
        }
      ],
      [
        {
          "x": 188,
          "y": 396
        },
        {
          "x": 352,
          "y": 396
        },
        {
          "x": 352,
          "y": 484
        },
        {
          "x": 188,
          "y": 484
        }
      ],
      [
        {
          "x": 758,
          "y": 371
        },
        {
          "x": 922,
          "y": 371
        },
        {
          "x": 922,
          "y": 459
        },
        {
          "x": 758,
          "y": 459
        }
      ],
      [
        {
          "x": 248,
          "y": 616
        },
        {
          "x": 412,
          "y": 616
        },
        {
          "x": 412,
          "y": 704
        },
        {
          "x": 248,
          "y": 704
        }
      ],
      [
        {
          "x": 808,
          "y": 621
        },
        {
          "x": 972,
          "y": 621
        },
        {
          "x": 972,
          "y": 709
        },
        {
          "x": 808,
          "y": 709
        }
      ]
    ],
    "furniture": [
      {
        "lesson": "convert_readings",
        "x": 158,
        "y": 286,
        "width": 224,
        "height": 208,
        "art": {
          "id": "writing_desk",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1239,
            1169,
            610,
            588
          ],
          "sourceSize": [
            642,
            642
          ],
          "offset": [
            16,
            27
          ]
        },
        "object": {
          "id": "open_case",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            147,
            2,
            133,
            140
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            6,
            3
          ]
        },
        "surface": [
          0.5,
          0.34
        ]
      },
      {
        "lesson": "filter_readings",
        "x": 728,
        "y": 261,
        "width": 224,
        "height": 208,
        "art": {
          "id": "sorting_counter",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1239,
            618,
            611,
            547
          ],
          "sourceSize": [
            643,
            643
          ],
          "offset": [
            16,
            48
          ]
        },
        "object": {
          "id": "shallow_tray",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            138,
            140,
            113
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            2,
            23
          ]
        },
        "surface": [
          0.5,
          0.28500000000000003
        ]
      },
      {
        "lesson": "flatten_batches",
        "x": 218,
        "y": 506,
        "width": 224,
        "height": 208,
        "art": {
          "id": "open_shelf",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            1259,
            627,
            608
          ],
          "sourceSize": [
            659,
            659
          ],
          "offset": [
            16,
            25
          ]
        },
        "object": {
          "id": "sequence_rack",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1612,
            2,
            128,
            108
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            11,
            15
          ]
        },
        "surface": [
          0.5,
          0.245
        ]
      },
      {
        "lesson": "order_labels",
        "x": 778,
        "y": 511,
        "width": 224,
        "height": 208,
        "art": {
          "id": "reading_lectern",
          "url": "/assets/shared/furniture-02.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            614,
            2,
            594,
            601
          ],
          "sourceSize": [
            633,
            633
          ],
          "offset": [
            19,
            16
          ]
        },
        "object": {
          "id": "sequence_rack",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1612,
            2,
            128,
            108
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            11,
            15
          ]
        },
        "surface": [
          0.5,
          0.32
        ]
      }
    ]
  },
  "foundation_shapes": {
    "art": "/assets/shared/room-measurement.webp",
    "overlay": "",
    "start": {
      "x": 600,
      "y": 815
    },
    "points": {
      "repair_syntax": {
        "x": 285,
        "y": 477
      },
      "complex_meter": {
        "x": 650,
        "y": 472
      },
      "container_shapes": {
        "x": 925,
        "y": 642
      },
      "coordinate_distance": {
        "x": 325,
        "y": 737
      }
    },
    "anchors": {
      "repair_syntax": {
        "x": 285,
        "y": 319
      },
      "complex_meter": {
        "x": 650,
        "y": 317
      },
      "container_shapes": {
        "x": 925,
        "y": 475
      },
      "coordinate_distance": {
        "x": 325,
        "y": 582
      }
    },
    "nodes": [
      {
        "x": 600,
        "y": 815
      },
      {
        "x": 285,
        "y": 477
      },
      {
        "x": 650,
        "y": 472
      },
      {
        "x": 925,
        "y": 642
      },
      {
        "x": 325,
        "y": 737
      }
    ],
    "edges": [
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        0,
        3
      ],
      [
        0,
        4
      ]
    ],
    "floor": [
      [
        {
          "x": 270,
          "y": 300
        },
        {
          "x": 960,
          "y": 300
        },
        {
          "x": 1020,
          "y": 330
        },
        {
          "x": 1080,
          "y": 390
        },
        {
          "x": 1080,
          "y": 700
        },
        {
          "x": 1030,
          "y": 740
        },
        {
          "x": 1010,
          "y": 835
        },
        {
          "x": 190,
          "y": 835
        },
        {
          "x": 175,
          "y": 770
        },
        {
          "x": 120,
          "y": 730
        },
        {
          "x": 120,
          "y": 420
        },
        {
          "x": 180,
          "y": 360
        }
      ],
      [
        {
          "x": 203,
          "y": 361
        },
        {
          "x": 367,
          "y": 361
        },
        {
          "x": 367,
          "y": 449
        },
        {
          "x": 203,
          "y": 449
        }
      ],
      [
        {
          "x": 568,
          "y": 356
        },
        {
          "x": 732,
          "y": 356
        },
        {
          "x": 732,
          "y": 444
        },
        {
          "x": 568,
          "y": 444
        }
      ],
      [
        {
          "x": 843,
          "y": 526
        },
        {
          "x": 1007,
          "y": 526
        },
        {
          "x": 1007,
          "y": 614
        },
        {
          "x": 843,
          "y": 614
        }
      ],
      [
        {
          "x": 243,
          "y": 621
        },
        {
          "x": 407,
          "y": 621
        },
        {
          "x": 407,
          "y": 709
        },
        {
          "x": 243,
          "y": 709
        }
      ]
    ],
    "furniture": [
      {
        "lesson": "repair_syntax",
        "x": 173,
        "y": 251,
        "width": 224,
        "height": 208,
        "art": {
          "id": "repair_bench",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            2,
            627,
            622
          ],
          "sourceSize": [
            659,
            659
          ],
          "offset": [
            16,
            18
          ]
        },
        "object": {
          "id": "link_bracket",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            284,
            125,
            132,
            137
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            5,
            3
          ]
        },
        "surface": [
          0.5,
          0.325
        ]
      },
      {
        "lesson": "complex_meter",
        "x": 538,
        "y": 246,
        "width": 224,
        "height": 208,
        "art": {
          "id": "measurement_table",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            633,
            1258,
            600,
            625
          ],
          "sourceSize": [
            657,
            657
          ],
          "offset": [
            28,
            16
          ]
        },
        "object": {
          "id": "gauge_base",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            400,
            386,
            131,
            109
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            5,
            17
          ]
        },
        "surface": [
          0.5,
          0.34
        ]
      },
      {
        "lesson": "container_shapes",
        "x": 813,
        "y": 416,
        "width": 224,
        "height": 208,
        "art": {
          "id": "sorting_counter",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1239,
            618,
            611,
            547
          ],
          "sourceSize": [
            643,
            643
          ],
          "offset": [
            16,
            48
          ]
        },
        "object": {
          "id": "shallow_tray",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            138,
            140,
            113
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            2,
            23
          ]
        },
        "surface": [
          0.5,
          0.28500000000000003
        ]
      },
      {
        "lesson": "coordinate_distance",
        "x": 213,
        "y": 511,
        "width": 224,
        "height": 208,
        "art": {
          "id": "measurement_table",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            633,
            1258,
            600,
            625
          ],
          "sourceSize": [
            657,
            657
          ],
          "offset": [
            28,
            16
          ]
        },
        "object": {
          "id": "gauge_base",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            400,
            386,
            131,
            109
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            5,
            17
          ]
        },
        "surface": [
          0.5,
          0.34
        ]
      }
    ]
  },
  "value_operations": {
    "art": "/assets/shared/room-workshop.webp",
    "overlay": "",
    "start": {
      "x": 600,
      "y": 815
    },
    "points": {
      "identifier_gate": {
        "x": 235,
        "y": 562
      },
      "cast_workbench": {
        "x": 590,
        "y": 467
      },
      "minimum_arguments": {
        "x": 935,
        "y": 547
      }
    },
    "anchors": {
      "identifier_gate": {
        "x": 235,
        "y": 389
      },
      "cast_workbench": {
        "x": 590,
        "y": 309
      },
      "minimum_arguments": {
        "x": 935,
        "y": 372
      }
    },
    "nodes": [
      {
        "x": 600,
        "y": 815
      },
      {
        "x": 235,
        "y": 562
      },
      {
        "x": 590,
        "y": 467
      },
      {
        "x": 935,
        "y": 547
      }
    ],
    "edges": [
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        0,
        3
      ]
    ],
    "floor": [
      [
        {
          "x": 125,
          "y": 300
        },
        {
          "x": 1075,
          "y": 300
        },
        {
          "x": 1075,
          "y": 840
        },
        {
          "x": 125,
          "y": 840
        }
      ],
      [
        {
          "x": 153,
          "y": 446
        },
        {
          "x": 317,
          "y": 446
        },
        {
          "x": 317,
          "y": 534
        },
        {
          "x": 153,
          "y": 534
        }
      ],
      [
        {
          "x": 508,
          "y": 351
        },
        {
          "x": 672,
          "y": 351
        },
        {
          "x": 672,
          "y": 439
        },
        {
          "x": 508,
          "y": 439
        }
      ],
      [
        {
          "x": 853,
          "y": 431
        },
        {
          "x": 1017,
          "y": 431
        },
        {
          "x": 1017,
          "y": 519
        },
        {
          "x": 853,
          "y": 519
        }
      ]
    ],
    "furniture": [
      {
        "lesson": "identifier_gate",
        "x": 123,
        "y": 336,
        "width": 224,
        "height": 208,
        "art": {
          "id": "archive_cabinet",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1263,
            2,
            609,
            612
          ],
          "sourceSize": [
            644,
            644
          ],
          "offset": [
            17,
            16
          ]
        },
        "object": {
          "id": "query_cabinet",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1095,
            139,
            116,
            118
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            15,
            14
          ]
        },
        "surface": [
          0.5,
          0.255
        ]
      },
      {
        "lesson": "cast_workbench",
        "x": 478,
        "y": 241,
        "width": 224,
        "height": 208,
        "art": {
          "id": "repair_bench",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            2,
            627,
            622
          ],
          "sourceSize": [
            659,
            659
          ],
          "offset": [
            16,
            18
          ]
        },
        "object": {
          "id": "tool_cradle",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            400,
            268,
            131,
            114
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            9,
            16
          ]
        },
        "surface": [
          0.5,
          0.325
        ]
      },
      {
        "lesson": "minimum_arguments",
        "x": 823,
        "y": 321,
        "width": 224,
        "height": 208,
        "art": {
          "id": "open_shelf",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            1259,
            627,
            608
          ],
          "sourceSize": [
            659,
            659
          ],
          "offset": [
            16,
            25
          ]
        },
        "object": {
          "id": "sequence_rack",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1612,
            2,
            128,
            108
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            11,
            15
          ]
        },
        "surface": [
          0.5,
          0.245
        ]
      }
    ]
  },
  "input_and_help": {
    "art": "/assets/shared/room-service.webp",
    "overlay": "",
    "start": {
      "x": 600,
      "y": 815
    },
    "points": {
      "stdin_geometry": {
        "x": 270,
        "y": 472
      },
      "builtin_help_lab": {
        "x": 900,
        "y": 472
      }
    },
    "anchors": {
      "stdin_geometry": {
        "x": 270,
        "y": 317
      },
      "builtin_help_lab": {
        "x": 900,
        "y": 313
      }
    },
    "nodes": [
      {
        "x": 600,
        "y": 815
      },
      {
        "x": 270,
        "y": 472
      },
      {
        "x": 900,
        "y": 472
      }
    ],
    "edges": [
      [
        0,
        1
      ],
      [
        0,
        2
      ]
    ],
    "floor": [
      [
        {
          "x": 125,
          "y": 300
        },
        {
          "x": 1075,
          "y": 300
        },
        {
          "x": 1075,
          "y": 840
        },
        {
          "x": 125,
          "y": 840
        }
      ],
      [
        {
          "x": 188,
          "y": 356
        },
        {
          "x": 352,
          "y": 356
        },
        {
          "x": 352,
          "y": 444
        },
        {
          "x": 188,
          "y": 444
        }
      ],
      [
        {
          "x": 818,
          "y": 356
        },
        {
          "x": 982,
          "y": 356
        },
        {
          "x": 982,
          "y": 444
        },
        {
          "x": 818,
          "y": 444
        }
      ]
    ],
    "furniture": [
      {
        "lesson": "stdin_geometry",
        "x": 158,
        "y": 246,
        "width": 224,
        "height": 208,
        "art": {
          "id": "measurement_table",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            633,
            1258,
            600,
            625
          ],
          "sourceSize": [
            657,
            657
          ],
          "offset": [
            28,
            16
          ]
        },
        "object": {
          "id": "open_case",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            147,
            2,
            133,
            140
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            6,
            3
          ]
        },
        "surface": [
          0.5,
          0.34
        ]
      },
      {
        "lesson": "builtin_help_lab",
        "x": 788,
        "y": 246,
        "width": 224,
        "height": 208,
        "art": {
          "id": "reading_lectern",
          "url": "/assets/shared/furniture-02.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            614,
            2,
            594,
            601
          ],
          "sourceSize": [
            633,
            633
          ],
          "offset": [
            19,
            16
          ]
        },
        "object": {
          "id": "document_stand",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1216,
            2,
            129,
            116
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            3,
            14
          ]
        },
        "surface": [
          0.5,
          0.32
        ]
      }
    ]
  },
  "operator_semantics": {
    "art": "/assets/shared/room-measurement.webp",
    "overlay": "",
    "start": {
      "x": 600,
      "y": 815
    },
    "points": {
      "augmented_arithmetic": {
        "x": 235,
        "y": 562
      },
      "augmented_bits": {
        "x": 590,
        "y": 467
      },
      "comparison_board": {
        "x": 935,
        "y": 547
      },
      "identity_and_membership": {
        "x": 435,
        "y": 747
      },
      "formula_models": {
        "x": 825,
        "y": 757
      }
    },
    "anchors": {
      "augmented_arithmetic": {
        "x": 235,
        "y": 407
      },
      "augmented_bits": {
        "x": 590,
        "y": 309
      },
      "comparison_board": {
        "x": 935,
        "y": 392
      },
      "identity_and_membership": {
        "x": 435,
        "y": 580
      },
      "formula_models": {
        "x": 825,
        "y": 602
      }
    },
    "nodes": [
      {
        "x": 600,
        "y": 815
      },
      {
        "x": 235,
        "y": 562
      },
      {
        "x": 590,
        "y": 467
      },
      {
        "x": 935,
        "y": 547
      },
      {
        "x": 435,
        "y": 747
      },
      {
        "x": 825,
        "y": 757
      }
    ],
    "edges": [
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        0,
        3
      ],
      [
        0,
        4
      ],
      [
        0,
        5
      ]
    ],
    "floor": [
      [
        {
          "x": 270,
          "y": 300
        },
        {
          "x": 960,
          "y": 300
        },
        {
          "x": 1020,
          "y": 330
        },
        {
          "x": 1080,
          "y": 390
        },
        {
          "x": 1080,
          "y": 700
        },
        {
          "x": 1030,
          "y": 740
        },
        {
          "x": 1010,
          "y": 835
        },
        {
          "x": 190,
          "y": 835
        },
        {
          "x": 175,
          "y": 770
        },
        {
          "x": 120,
          "y": 730
        },
        {
          "x": 120,
          "y": 420
        },
        {
          "x": 180,
          "y": 360
        }
      ],
      [
        {
          "x": 153,
          "y": 446
        },
        {
          "x": 317,
          "y": 446
        },
        {
          "x": 317,
          "y": 534
        },
        {
          "x": 153,
          "y": 534
        }
      ],
      [
        {
          "x": 508,
          "y": 351
        },
        {
          "x": 672,
          "y": 351
        },
        {
          "x": 672,
          "y": 439
        },
        {
          "x": 508,
          "y": 439
        }
      ],
      [
        {
          "x": 853,
          "y": 431
        },
        {
          "x": 1017,
          "y": 431
        },
        {
          "x": 1017,
          "y": 519
        },
        {
          "x": 853,
          "y": 519
        }
      ],
      [
        {
          "x": 353,
          "y": 631
        },
        {
          "x": 517,
          "y": 631
        },
        {
          "x": 517,
          "y": 719
        },
        {
          "x": 353,
          "y": 719
        }
      ],
      [
        {
          "x": 743,
          "y": 641
        },
        {
          "x": 907,
          "y": 641
        },
        {
          "x": 907,
          "y": 729
        },
        {
          "x": 743,
          "y": 729
        }
      ]
    ],
    "furniture": [
      {
        "lesson": "augmented_arithmetic",
        "x": 123,
        "y": 336,
        "width": 224,
        "height": 208,
        "art": {
          "id": "measurement_table",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            633,
            1258,
            600,
            625
          ],
          "sourceSize": [
            657,
            657
          ],
          "offset": [
            28,
            16
          ]
        },
        "object": {
          "id": "scale_base",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1480,
            2,
            128,
            119
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            7,
            16
          ]
        },
        "surface": [
          0.5,
          0.34
        ]
      },
      {
        "lesson": "augmented_bits",
        "x": 478,
        "y": 241,
        "width": 224,
        "height": 208,
        "art": {
          "id": "repair_bench",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            2,
            627,
            622
          ],
          "sourceSize": [
            659,
            659
          ],
          "offset": [
            16,
            18
          ]
        },
        "object": {
          "id": "tool_cradle",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            400,
            268,
            131,
            114
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            9,
            16
          ]
        },
        "surface": [
          0.5,
          0.325
        ]
      },
      {
        "lesson": "comparison_board",
        "x": 823,
        "y": 321,
        "width": 224,
        "height": 208,
        "art": {
          "id": "measurement_table",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            633,
            1258,
            600,
            625
          ],
          "sourceSize": [
            657,
            657
          ],
          "offset": [
            28,
            16
          ]
        },
        "object": {
          "id": "balance_scale",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            255,
            136,
            130
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            3,
            9
          ]
        },
        "surface": [
          0.5,
          0.34
        ]
      },
      {
        "lesson": "identity_and_membership",
        "x": 323,
        "y": 521,
        "width": 224,
        "height": 208,
        "art": {
          "id": "sorting_counter",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1239,
            618,
            611,
            547
          ],
          "sourceSize": [
            643,
            643
          ],
          "offset": [
            16,
            48
          ]
        },
        "object": {
          "id": "shallow_tray",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            138,
            140,
            113
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            2,
            23
          ]
        },
        "surface": [
          0.5,
          0.28500000000000003
        ]
      },
      {
        "lesson": "formula_models",
        "x": 713,
        "y": 531,
        "width": 224,
        "height": 208,
        "art": {
          "id": "measurement_table",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            633,
            1258,
            600,
            625
          ],
          "sourceSize": [
            657,
            657
          ],
          "offset": [
            28,
            16
          ]
        },
        "object": {
          "id": "scale_base",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1480,
            2,
            128,
            119
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            7,
            16
          ]
        },
        "surface": [
          0.5,
          0.34
        ]
      }
    ]
  },
  "text_layout": {
    "art": "/assets/shared/room-paper.webp",
    "overlay": "",
    "start": {
      "x": 600,
      "y": 815
    },
    "points": {
      "string_literals": {
        "x": 270,
        "y": 512
      },
      "format_styles": {
        "x": 840,
        "y": 487
      },
      "string_unpack": {
        "x": 330,
        "y": 732
      },
      "string_steps": {
        "x": 890,
        "y": 737
      },
      "text_case_methods": {
        "x": 840,
        "y": 487
      },
      "count_and_edges": {
        "x": 330,
        "y": 732
      },
      "find_and_index": {
        "x": 890,
        "y": 737
      },
      "tab_columns": {
        "x": 270,
        "y": 512
      },
      "letter_predicates": {
        "x": 330,
        "y": 732
      },
      "numeric_unicode": {
        "x": 890,
        "y": 737
      },
      "join_strip_replace": {
        "x": 270,
        "y": 512
      }
    },
    "anchors": {
      "string_literals": {
        "x": 270,
        "y": 357
      },
      "format_styles": {
        "x": 840,
        "y": 328
      },
      "string_unpack": {
        "x": 330,
        "y": 565
      },
      "string_steps": {
        "x": 890,
        "y": 562
      },
      "text_case_methods": {
        "x": 840,
        "y": 328
      },
      "count_and_edges": {
        "x": 330,
        "y": 565
      },
      "find_and_index": {
        "x": 890,
        "y": 562
      },
      "tab_columns": {
        "x": 270,
        "y": 357
      },
      "letter_predicates": {
        "x": 330,
        "y": 565
      },
      "numeric_unicode": {
        "x": 890,
        "y": 562
      },
      "join_strip_replace": {
        "x": 270,
        "y": 357
      }
    },
    "nodes": [
      {
        "x": 600,
        "y": 815
      },
      {
        "x": 270,
        "y": 512
      },
      {
        "x": 840,
        "y": 487
      },
      {
        "x": 330,
        "y": 732
      },
      {
        "x": 890,
        "y": 737
      },
      {
        "x": 840,
        "y": 487
      },
      {
        "x": 330,
        "y": 732
      },
      {
        "x": 890,
        "y": 737
      },
      {
        "x": 270,
        "y": 512
      },
      {
        "x": 330,
        "y": 732
      },
      {
        "x": 890,
        "y": 737
      },
      {
        "x": 270,
        "y": 512
      }
    ],
    "edges": [
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        0,
        3
      ],
      [
        0,
        4
      ],
      [
        0,
        5
      ],
      [
        0,
        6
      ],
      [
        0,
        7
      ],
      [
        0,
        8
      ],
      [
        0,
        9
      ],
      [
        0,
        10
      ],
      [
        0,
        11
      ]
    ],
    "floor": [
      [
        {
          "x": 125,
          "y": 300
        },
        {
          "x": 1075,
          "y": 300
        },
        {
          "x": 1075,
          "y": 840
        },
        {
          "x": 125,
          "y": 840
        }
      ],
      [
        {
          "x": 188,
          "y": 396
        },
        {
          "x": 352,
          "y": 396
        },
        {
          "x": 352,
          "y": 484
        },
        {
          "x": 188,
          "y": 484
        }
      ],
      [
        {
          "x": 758,
          "y": 371
        },
        {
          "x": 922,
          "y": 371
        },
        {
          "x": 922,
          "y": 459
        },
        {
          "x": 758,
          "y": 459
        }
      ],
      [
        {
          "x": 248,
          "y": 616
        },
        {
          "x": 412,
          "y": 616
        },
        {
          "x": 412,
          "y": 704
        },
        {
          "x": 248,
          "y": 704
        }
      ],
      [
        {
          "x": 808,
          "y": 621
        },
        {
          "x": 972,
          "y": 621
        },
        {
          "x": 972,
          "y": 709
        },
        {
          "x": 808,
          "y": 709
        }
      ]
    ],
    "furniture": [
      {
        "lesson": "string_literals",
        "x": 158,
        "y": 286,
        "width": 224,
        "height": 208,
        "art": {
          "id": "writing_desk",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1239,
            1169,
            610,
            588
          ],
          "sourceSize": [
            642,
            642
          ],
          "offset": [
            16,
            27
          ]
        },
        "object": {
          "id": "document_stand",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1216,
            2,
            129,
            116
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            3,
            14
          ]
        },
        "surface": [
          0.5,
          0.34
        ],
        "slot": 0
      },
      {
        "lesson": "format_styles",
        "x": 728,
        "y": 261,
        "width": 224,
        "height": 208,
        "art": {
          "id": "reading_lectern",
          "url": "/assets/shared/furniture-02.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            614,
            2,
            594,
            601
          ],
          "sourceSize": [
            633,
            633
          ],
          "offset": [
            19,
            16
          ]
        },
        "object": {
          "id": "document_stand",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1216,
            2,
            129,
            116
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            3,
            14
          ]
        },
        "surface": [
          0.5,
          0.32
        ],
        "slot": 1
      },
      {
        "lesson": "string_unpack",
        "x": 218,
        "y": 506,
        "width": 224,
        "height": 208,
        "art": {
          "id": "sorting_counter",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1239,
            618,
            611,
            547
          ],
          "sourceSize": [
            643,
            643
          ],
          "offset": [
            16,
            48
          ]
        },
        "object": {
          "id": "sequence_rack",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1612,
            2,
            128,
            108
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            11,
            15
          ]
        },
        "surface": [
          0.5,
          0.28500000000000003
        ],
        "slot": 2
      },
      {
        "lesson": "string_steps",
        "x": 778,
        "y": 511,
        "width": 224,
        "height": 208,
        "art": {
          "id": "open_shelf",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            1259,
            627,
            608
          ],
          "sourceSize": [
            659,
            659
          ],
          "offset": [
            16,
            25
          ]
        },
        "object": {
          "id": "gauge_base",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            400,
            386,
            131,
            109
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            5,
            17
          ]
        },
        "surface": [
          0.5,
          0.245
        ],
        "slot": 3
      },
      {
        "lesson": "text_case_methods",
        "x": 728,
        "y": 261,
        "width": 224,
        "height": 208,
        "art": {
          "id": "reading_lectern",
          "url": "/assets/shared/furniture-02.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            614,
            2,
            594,
            601
          ],
          "sourceSize": [
            633,
            633
          ],
          "offset": [
            19,
            16
          ]
        },
        "object": {
          "id": "letter_slot_box",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            403,
            499,
            125,
            130
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            11,
            9
          ]
        },
        "surface": [
          0.5,
          0.32
        ],
        "slot": 1
      },
      {
        "lesson": "count_and_edges",
        "x": 218,
        "y": 506,
        "width": 224,
        "height": 208,
        "art": {
          "id": "sorting_counter",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1239,
            618,
            611,
            547
          ],
          "sourceSize": [
            643,
            643
          ],
          "offset": [
            16,
            48
          ]
        },
        "object": {
          "id": "shallow_tray",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            138,
            140,
            113
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            2,
            23
          ]
        },
        "surface": [
          0.5,
          0.28500000000000003
        ],
        "slot": 2
      },
      {
        "lesson": "find_and_index",
        "x": 778,
        "y": 511,
        "width": 224,
        "height": 208,
        "art": {
          "id": "open_shelf",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            1259,
            627,
            608
          ],
          "sourceSize": [
            659,
            659
          ],
          "offset": [
            16,
            25
          ]
        },
        "object": {
          "id": "gauge_base",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            400,
            386,
            131,
            109
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            5,
            17
          ]
        },
        "surface": [
          0.5,
          0.245
        ],
        "slot": 3
      },
      {
        "lesson": "tab_columns",
        "x": 158,
        "y": 286,
        "width": 224,
        "height": 208,
        "art": {
          "id": "writing_desk",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1239,
            1169,
            610,
            588
          ],
          "sourceSize": [
            642,
            642
          ],
          "offset": [
            16,
            27
          ]
        },
        "object": {
          "id": "gauge_base",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            400,
            386,
            131,
            109
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            5,
            17
          ]
        },
        "surface": [
          0.5,
          0.34
        ],
        "slot": 0
      },
      {
        "lesson": "letter_predicates",
        "x": 218,
        "y": 506,
        "width": 224,
        "height": 208,
        "art": {
          "id": "sorting_counter",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1239,
            618,
            611,
            547
          ],
          "sourceSize": [
            643,
            643
          ],
          "offset": [
            16,
            48
          ]
        },
        "object": {
          "id": "shallow_tray",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            138,
            140,
            113
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            2,
            23
          ]
        },
        "surface": [
          0.5,
          0.28500000000000003
        ],
        "slot": 2
      },
      {
        "lesson": "numeric_unicode",
        "x": 778,
        "y": 511,
        "width": 224,
        "height": 208,
        "art": {
          "id": "open_shelf",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            1259,
            627,
            608
          ],
          "sourceSize": [
            659,
            659
          ],
          "offset": [
            16,
            25
          ]
        },
        "object": {
          "id": "partition_bin",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            822,
            2,
            133,
            128
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            5,
            3
          ]
        },
        "surface": [
          0.5,
          0.245
        ],
        "slot": 3
      },
      {
        "lesson": "join_strip_replace",
        "x": 158,
        "y": 286,
        "width": 224,
        "height": 208,
        "art": {
          "id": "writing_desk",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1239,
            1169,
            610,
            588
          ],
          "sourceSize": [
            642,
            642
          ],
          "offset": [
            16,
            27
          ]
        },
        "object": {
          "id": "tool_cradle",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            400,
            268,
            131,
            114
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            9,
            16
          ]
        },
        "surface": [
          0.5,
          0.34
        ],
        "slot": 0
      }
    ],
    "landmarks": [
      {
        "label": "岸站资料室",
        "x": 600,
        "y": 262,
        "width": 110,
        "art": {
          "id": "open_paper_roll",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            2,
            141,
            132
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            2,
            6
          ]
        }
      }
    ]
  },
  "text_search": {
    "art": "/assets/shared/room-paper.webp",
    "overlay": "",
    "start": {
      "x": 600,
      "y": 815
    },
    "points": {
      "string_literals": {
        "x": 270,
        "y": 512
      },
      "format_styles": {
        "x": 840,
        "y": 487
      },
      "string_unpack": {
        "x": 330,
        "y": 732
      },
      "string_steps": {
        "x": 890,
        "y": 737
      },
      "text_case_methods": {
        "x": 840,
        "y": 487
      },
      "count_and_edges": {
        "x": 330,
        "y": 732
      },
      "find_and_index": {
        "x": 890,
        "y": 737
      },
      "tab_columns": {
        "x": 270,
        "y": 512
      },
      "letter_predicates": {
        "x": 330,
        "y": 732
      },
      "numeric_unicode": {
        "x": 890,
        "y": 737
      },
      "join_strip_replace": {
        "x": 270,
        "y": 512
      }
    },
    "anchors": {
      "string_literals": {
        "x": 270,
        "y": 357
      },
      "format_styles": {
        "x": 840,
        "y": 328
      },
      "string_unpack": {
        "x": 330,
        "y": 565
      },
      "string_steps": {
        "x": 890,
        "y": 562
      },
      "text_case_methods": {
        "x": 840,
        "y": 328
      },
      "count_and_edges": {
        "x": 330,
        "y": 565
      },
      "find_and_index": {
        "x": 890,
        "y": 562
      },
      "tab_columns": {
        "x": 270,
        "y": 357
      },
      "letter_predicates": {
        "x": 330,
        "y": 565
      },
      "numeric_unicode": {
        "x": 890,
        "y": 562
      },
      "join_strip_replace": {
        "x": 270,
        "y": 357
      }
    },
    "nodes": [
      {
        "x": 600,
        "y": 815
      },
      {
        "x": 270,
        "y": 512
      },
      {
        "x": 840,
        "y": 487
      },
      {
        "x": 330,
        "y": 732
      },
      {
        "x": 890,
        "y": 737
      },
      {
        "x": 840,
        "y": 487
      },
      {
        "x": 330,
        "y": 732
      },
      {
        "x": 890,
        "y": 737
      },
      {
        "x": 270,
        "y": 512
      },
      {
        "x": 330,
        "y": 732
      },
      {
        "x": 890,
        "y": 737
      },
      {
        "x": 270,
        "y": 512
      }
    ],
    "edges": [
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        0,
        3
      ],
      [
        0,
        4
      ],
      [
        0,
        5
      ],
      [
        0,
        6
      ],
      [
        0,
        7
      ],
      [
        0,
        8
      ],
      [
        0,
        9
      ],
      [
        0,
        10
      ],
      [
        0,
        11
      ]
    ],
    "floor": [
      [
        {
          "x": 125,
          "y": 300
        },
        {
          "x": 1075,
          "y": 300
        },
        {
          "x": 1075,
          "y": 840
        },
        {
          "x": 125,
          "y": 840
        }
      ],
      [
        {
          "x": 188,
          "y": 396
        },
        {
          "x": 352,
          "y": 396
        },
        {
          "x": 352,
          "y": 484
        },
        {
          "x": 188,
          "y": 484
        }
      ],
      [
        {
          "x": 758,
          "y": 371
        },
        {
          "x": 922,
          "y": 371
        },
        {
          "x": 922,
          "y": 459
        },
        {
          "x": 758,
          "y": 459
        }
      ],
      [
        {
          "x": 248,
          "y": 616
        },
        {
          "x": 412,
          "y": 616
        },
        {
          "x": 412,
          "y": 704
        },
        {
          "x": 248,
          "y": 704
        }
      ],
      [
        {
          "x": 808,
          "y": 621
        },
        {
          "x": 972,
          "y": 621
        },
        {
          "x": 972,
          "y": 709
        },
        {
          "x": 808,
          "y": 709
        }
      ]
    ],
    "furniture": [
      {
        "lesson": "string_literals",
        "x": 158,
        "y": 286,
        "width": 224,
        "height": 208,
        "art": {
          "id": "writing_desk",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1239,
            1169,
            610,
            588
          ],
          "sourceSize": [
            642,
            642
          ],
          "offset": [
            16,
            27
          ]
        },
        "object": {
          "id": "document_stand",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1216,
            2,
            129,
            116
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            3,
            14
          ]
        },
        "surface": [
          0.5,
          0.34
        ],
        "slot": 0
      },
      {
        "lesson": "format_styles",
        "x": 728,
        "y": 261,
        "width": 224,
        "height": 208,
        "art": {
          "id": "reading_lectern",
          "url": "/assets/shared/furniture-02.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            614,
            2,
            594,
            601
          ],
          "sourceSize": [
            633,
            633
          ],
          "offset": [
            19,
            16
          ]
        },
        "object": {
          "id": "document_stand",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1216,
            2,
            129,
            116
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            3,
            14
          ]
        },
        "surface": [
          0.5,
          0.32
        ],
        "slot": 1
      },
      {
        "lesson": "string_unpack",
        "x": 218,
        "y": 506,
        "width": 224,
        "height": 208,
        "art": {
          "id": "sorting_counter",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1239,
            618,
            611,
            547
          ],
          "sourceSize": [
            643,
            643
          ],
          "offset": [
            16,
            48
          ]
        },
        "object": {
          "id": "sequence_rack",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1612,
            2,
            128,
            108
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            11,
            15
          ]
        },
        "surface": [
          0.5,
          0.28500000000000003
        ],
        "slot": 2
      },
      {
        "lesson": "string_steps",
        "x": 778,
        "y": 511,
        "width": 224,
        "height": 208,
        "art": {
          "id": "open_shelf",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            1259,
            627,
            608
          ],
          "sourceSize": [
            659,
            659
          ],
          "offset": [
            16,
            25
          ]
        },
        "object": {
          "id": "gauge_base",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            400,
            386,
            131,
            109
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            5,
            17
          ]
        },
        "surface": [
          0.5,
          0.245
        ],
        "slot": 3
      },
      {
        "lesson": "text_case_methods",
        "x": 728,
        "y": 261,
        "width": 224,
        "height": 208,
        "art": {
          "id": "reading_lectern",
          "url": "/assets/shared/furniture-02.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            614,
            2,
            594,
            601
          ],
          "sourceSize": [
            633,
            633
          ],
          "offset": [
            19,
            16
          ]
        },
        "object": {
          "id": "letter_slot_box",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            403,
            499,
            125,
            130
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            11,
            9
          ]
        },
        "surface": [
          0.5,
          0.32
        ],
        "slot": 1
      },
      {
        "lesson": "count_and_edges",
        "x": 218,
        "y": 506,
        "width": 224,
        "height": 208,
        "art": {
          "id": "sorting_counter",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1239,
            618,
            611,
            547
          ],
          "sourceSize": [
            643,
            643
          ],
          "offset": [
            16,
            48
          ]
        },
        "object": {
          "id": "shallow_tray",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            138,
            140,
            113
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            2,
            23
          ]
        },
        "surface": [
          0.5,
          0.28500000000000003
        ],
        "slot": 2
      },
      {
        "lesson": "find_and_index",
        "x": 778,
        "y": 511,
        "width": 224,
        "height": 208,
        "art": {
          "id": "open_shelf",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            1259,
            627,
            608
          ],
          "sourceSize": [
            659,
            659
          ],
          "offset": [
            16,
            25
          ]
        },
        "object": {
          "id": "gauge_base",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            400,
            386,
            131,
            109
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            5,
            17
          ]
        },
        "surface": [
          0.5,
          0.245
        ],
        "slot": 3
      },
      {
        "lesson": "tab_columns",
        "x": 158,
        "y": 286,
        "width": 224,
        "height": 208,
        "art": {
          "id": "writing_desk",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1239,
            1169,
            610,
            588
          ],
          "sourceSize": [
            642,
            642
          ],
          "offset": [
            16,
            27
          ]
        },
        "object": {
          "id": "gauge_base",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            400,
            386,
            131,
            109
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            5,
            17
          ]
        },
        "surface": [
          0.5,
          0.34
        ],
        "slot": 0
      },
      {
        "lesson": "letter_predicates",
        "x": 218,
        "y": 506,
        "width": 224,
        "height": 208,
        "art": {
          "id": "sorting_counter",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1239,
            618,
            611,
            547
          ],
          "sourceSize": [
            643,
            643
          ],
          "offset": [
            16,
            48
          ]
        },
        "object": {
          "id": "shallow_tray",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            138,
            140,
            113
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            2,
            23
          ]
        },
        "surface": [
          0.5,
          0.28500000000000003
        ],
        "slot": 2
      },
      {
        "lesson": "numeric_unicode",
        "x": 778,
        "y": 511,
        "width": 224,
        "height": 208,
        "art": {
          "id": "open_shelf",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            1259,
            627,
            608
          ],
          "sourceSize": [
            659,
            659
          ],
          "offset": [
            16,
            25
          ]
        },
        "object": {
          "id": "partition_bin",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            822,
            2,
            133,
            128
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            5,
            3
          ]
        },
        "surface": [
          0.5,
          0.245
        ],
        "slot": 3
      },
      {
        "lesson": "join_strip_replace",
        "x": 158,
        "y": 286,
        "width": 224,
        "height": 208,
        "art": {
          "id": "writing_desk",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1239,
            1169,
            610,
            588
          ],
          "sourceSize": [
            642,
            642
          ],
          "offset": [
            16,
            27
          ]
        },
        "object": {
          "id": "tool_cradle",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            400,
            268,
            131,
            114
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            9,
            16
          ]
        },
        "surface": [
          0.5,
          0.34
        ],
        "slot": 0
      }
    ],
    "landmarks": [
      {
        "label": "岸站资料室",
        "x": 600,
        "y": 262,
        "width": 110,
        "art": {
          "id": "open_paper_roll",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            2,
            141,
            132
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            2,
            6
          ]
        }
      }
    ]
  },
  "text_classification": {
    "art": "/assets/shared/room-paper.webp",
    "overlay": "",
    "start": {
      "x": 600,
      "y": 815
    },
    "points": {
      "string_literals": {
        "x": 270,
        "y": 512
      },
      "format_styles": {
        "x": 840,
        "y": 487
      },
      "string_unpack": {
        "x": 330,
        "y": 732
      },
      "string_steps": {
        "x": 890,
        "y": 737
      },
      "text_case_methods": {
        "x": 840,
        "y": 487
      },
      "count_and_edges": {
        "x": 330,
        "y": 732
      },
      "find_and_index": {
        "x": 890,
        "y": 737
      },
      "tab_columns": {
        "x": 270,
        "y": 512
      },
      "letter_predicates": {
        "x": 330,
        "y": 732
      },
      "numeric_unicode": {
        "x": 890,
        "y": 737
      },
      "join_strip_replace": {
        "x": 270,
        "y": 512
      }
    },
    "anchors": {
      "string_literals": {
        "x": 270,
        "y": 357
      },
      "format_styles": {
        "x": 840,
        "y": 328
      },
      "string_unpack": {
        "x": 330,
        "y": 565
      },
      "string_steps": {
        "x": 890,
        "y": 562
      },
      "text_case_methods": {
        "x": 840,
        "y": 328
      },
      "count_and_edges": {
        "x": 330,
        "y": 565
      },
      "find_and_index": {
        "x": 890,
        "y": 562
      },
      "tab_columns": {
        "x": 270,
        "y": 357
      },
      "letter_predicates": {
        "x": 330,
        "y": 565
      },
      "numeric_unicode": {
        "x": 890,
        "y": 562
      },
      "join_strip_replace": {
        "x": 270,
        "y": 357
      }
    },
    "nodes": [
      {
        "x": 600,
        "y": 815
      },
      {
        "x": 270,
        "y": 512
      },
      {
        "x": 840,
        "y": 487
      },
      {
        "x": 330,
        "y": 732
      },
      {
        "x": 890,
        "y": 737
      },
      {
        "x": 840,
        "y": 487
      },
      {
        "x": 330,
        "y": 732
      },
      {
        "x": 890,
        "y": 737
      },
      {
        "x": 270,
        "y": 512
      },
      {
        "x": 330,
        "y": 732
      },
      {
        "x": 890,
        "y": 737
      },
      {
        "x": 270,
        "y": 512
      }
    ],
    "edges": [
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        0,
        3
      ],
      [
        0,
        4
      ],
      [
        0,
        5
      ],
      [
        0,
        6
      ],
      [
        0,
        7
      ],
      [
        0,
        8
      ],
      [
        0,
        9
      ],
      [
        0,
        10
      ],
      [
        0,
        11
      ]
    ],
    "floor": [
      [
        {
          "x": 125,
          "y": 300
        },
        {
          "x": 1075,
          "y": 300
        },
        {
          "x": 1075,
          "y": 840
        },
        {
          "x": 125,
          "y": 840
        }
      ],
      [
        {
          "x": 188,
          "y": 396
        },
        {
          "x": 352,
          "y": 396
        },
        {
          "x": 352,
          "y": 484
        },
        {
          "x": 188,
          "y": 484
        }
      ],
      [
        {
          "x": 758,
          "y": 371
        },
        {
          "x": 922,
          "y": 371
        },
        {
          "x": 922,
          "y": 459
        },
        {
          "x": 758,
          "y": 459
        }
      ],
      [
        {
          "x": 248,
          "y": 616
        },
        {
          "x": 412,
          "y": 616
        },
        {
          "x": 412,
          "y": 704
        },
        {
          "x": 248,
          "y": 704
        }
      ],
      [
        {
          "x": 808,
          "y": 621
        },
        {
          "x": 972,
          "y": 621
        },
        {
          "x": 972,
          "y": 709
        },
        {
          "x": 808,
          "y": 709
        }
      ]
    ],
    "furniture": [
      {
        "lesson": "string_literals",
        "x": 158,
        "y": 286,
        "width": 224,
        "height": 208,
        "art": {
          "id": "writing_desk",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1239,
            1169,
            610,
            588
          ],
          "sourceSize": [
            642,
            642
          ],
          "offset": [
            16,
            27
          ]
        },
        "object": {
          "id": "document_stand",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1216,
            2,
            129,
            116
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            3,
            14
          ]
        },
        "surface": [
          0.5,
          0.34
        ],
        "slot": 0
      },
      {
        "lesson": "format_styles",
        "x": 728,
        "y": 261,
        "width": 224,
        "height": 208,
        "art": {
          "id": "reading_lectern",
          "url": "/assets/shared/furniture-02.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            614,
            2,
            594,
            601
          ],
          "sourceSize": [
            633,
            633
          ],
          "offset": [
            19,
            16
          ]
        },
        "object": {
          "id": "document_stand",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1216,
            2,
            129,
            116
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            3,
            14
          ]
        },
        "surface": [
          0.5,
          0.32
        ],
        "slot": 1
      },
      {
        "lesson": "string_unpack",
        "x": 218,
        "y": 506,
        "width": 224,
        "height": 208,
        "art": {
          "id": "sorting_counter",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1239,
            618,
            611,
            547
          ],
          "sourceSize": [
            643,
            643
          ],
          "offset": [
            16,
            48
          ]
        },
        "object": {
          "id": "sequence_rack",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1612,
            2,
            128,
            108
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            11,
            15
          ]
        },
        "surface": [
          0.5,
          0.28500000000000003
        ],
        "slot": 2
      },
      {
        "lesson": "string_steps",
        "x": 778,
        "y": 511,
        "width": 224,
        "height": 208,
        "art": {
          "id": "open_shelf",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            1259,
            627,
            608
          ],
          "sourceSize": [
            659,
            659
          ],
          "offset": [
            16,
            25
          ]
        },
        "object": {
          "id": "gauge_base",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            400,
            386,
            131,
            109
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            5,
            17
          ]
        },
        "surface": [
          0.5,
          0.245
        ],
        "slot": 3
      },
      {
        "lesson": "text_case_methods",
        "x": 728,
        "y": 261,
        "width": 224,
        "height": 208,
        "art": {
          "id": "reading_lectern",
          "url": "/assets/shared/furniture-02.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            614,
            2,
            594,
            601
          ],
          "sourceSize": [
            633,
            633
          ],
          "offset": [
            19,
            16
          ]
        },
        "object": {
          "id": "letter_slot_box",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            403,
            499,
            125,
            130
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            11,
            9
          ]
        },
        "surface": [
          0.5,
          0.32
        ],
        "slot": 1
      },
      {
        "lesson": "count_and_edges",
        "x": 218,
        "y": 506,
        "width": 224,
        "height": 208,
        "art": {
          "id": "sorting_counter",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1239,
            618,
            611,
            547
          ],
          "sourceSize": [
            643,
            643
          ],
          "offset": [
            16,
            48
          ]
        },
        "object": {
          "id": "shallow_tray",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            138,
            140,
            113
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            2,
            23
          ]
        },
        "surface": [
          0.5,
          0.28500000000000003
        ],
        "slot": 2
      },
      {
        "lesson": "find_and_index",
        "x": 778,
        "y": 511,
        "width": 224,
        "height": 208,
        "art": {
          "id": "open_shelf",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            1259,
            627,
            608
          ],
          "sourceSize": [
            659,
            659
          ],
          "offset": [
            16,
            25
          ]
        },
        "object": {
          "id": "gauge_base",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            400,
            386,
            131,
            109
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            5,
            17
          ]
        },
        "surface": [
          0.5,
          0.245
        ],
        "slot": 3
      },
      {
        "lesson": "tab_columns",
        "x": 158,
        "y": 286,
        "width": 224,
        "height": 208,
        "art": {
          "id": "writing_desk",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1239,
            1169,
            610,
            588
          ],
          "sourceSize": [
            642,
            642
          ],
          "offset": [
            16,
            27
          ]
        },
        "object": {
          "id": "gauge_base",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            400,
            386,
            131,
            109
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            5,
            17
          ]
        },
        "surface": [
          0.5,
          0.34
        ],
        "slot": 0
      },
      {
        "lesson": "letter_predicates",
        "x": 218,
        "y": 506,
        "width": 224,
        "height": 208,
        "art": {
          "id": "sorting_counter",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1239,
            618,
            611,
            547
          ],
          "sourceSize": [
            643,
            643
          ],
          "offset": [
            16,
            48
          ]
        },
        "object": {
          "id": "shallow_tray",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            138,
            140,
            113
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            2,
            23
          ]
        },
        "surface": [
          0.5,
          0.28500000000000003
        ],
        "slot": 2
      },
      {
        "lesson": "numeric_unicode",
        "x": 778,
        "y": 511,
        "width": 224,
        "height": 208,
        "art": {
          "id": "open_shelf",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            1259,
            627,
            608
          ],
          "sourceSize": [
            659,
            659
          ],
          "offset": [
            16,
            25
          ]
        },
        "object": {
          "id": "partition_bin",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            822,
            2,
            133,
            128
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            5,
            3
          ]
        },
        "surface": [
          0.5,
          0.245
        ],
        "slot": 3
      },
      {
        "lesson": "join_strip_replace",
        "x": 158,
        "y": 286,
        "width": 224,
        "height": 208,
        "art": {
          "id": "writing_desk",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1239,
            1169,
            610,
            588
          ],
          "sourceSize": [
            642,
            642
          ],
          "offset": [
            16,
            27
          ]
        },
        "object": {
          "id": "tool_cradle",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            400,
            268,
            131,
            114
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            9,
            16
          ]
        },
        "surface": [
          0.5,
          0.34
        ],
        "slot": 0
      }
    ],
    "landmarks": [
      {
        "label": "岸站资料室",
        "x": 600,
        "y": 262,
        "width": 110,
        "art": {
          "id": "open_paper_roll",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            2,
            141,
            132
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            2,
            6
          ]
        }
      }
    ]
  },
  "list_mutation_methods": {
    "art": "/assets/shared/room-storage.webp",
    "overlay": "",
    "start": {
      "x": 600,
      "y": 815
    },
    "points": {
      "list_construction": {
        "x": 285,
        "y": 477
      },
      "list_star_and_step": {
        "x": 650,
        "y": 472
      },
      "insert_and_pop": {
        "x": 925,
        "y": 642
      },
      "list_delete_clear": {
        "x": 325,
        "y": 737
      },
      "list_copy_alias": {
        "x": 650,
        "y": 747
      }
    },
    "anchors": {
      "list_construction": {
        "x": 285,
        "y": 322
      },
      "list_star_and_step": {
        "x": 650,
        "y": 305
      },
      "insert_and_pop": {
        "x": 925,
        "y": 467
      },
      "list_delete_clear": {
        "x": 325,
        "y": 570
      },
      "list_copy_alias": {
        "x": 650,
        "y": 592
      }
    },
    "nodes": [
      {
        "x": 600,
        "y": 815
      },
      {
        "x": 285,
        "y": 477
      },
      {
        "x": 650,
        "y": 472
      },
      {
        "x": 925,
        "y": 642
      },
      {
        "x": 325,
        "y": 737
      },
      {
        "x": 650,
        "y": 747
      }
    ],
    "edges": [
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        0,
        3
      ],
      [
        0,
        4
      ],
      [
        0,
        5
      ]
    ],
    "floor": [
      [
        {
          "x": 125,
          "y": 300
        },
        {
          "x": 1075,
          "y": 300
        },
        {
          "x": 1075,
          "y": 840
        },
        {
          "x": 125,
          "y": 840
        }
      ],
      [
        {
          "x": 203,
          "y": 361
        },
        {
          "x": 367,
          "y": 361
        },
        {
          "x": 367,
          "y": 449
        },
        {
          "x": 203,
          "y": 449
        }
      ],
      [
        {
          "x": 568,
          "y": 356
        },
        {
          "x": 732,
          "y": 356
        },
        {
          "x": 732,
          "y": 444
        },
        {
          "x": 568,
          "y": 444
        }
      ],
      [
        {
          "x": 843,
          "y": 526
        },
        {
          "x": 1007,
          "y": 526
        },
        {
          "x": 1007,
          "y": 614
        },
        {
          "x": 843,
          "y": 614
        }
      ],
      [
        {
          "x": 243,
          "y": 621
        },
        {
          "x": 407,
          "y": 621
        },
        {
          "x": 407,
          "y": 709
        },
        {
          "x": 243,
          "y": 709
        }
      ],
      [
        {
          "x": 568,
          "y": 631
        },
        {
          "x": 732,
          "y": 631
        },
        {
          "x": 732,
          "y": 719
        },
        {
          "x": 568,
          "y": 719
        }
      ]
    ],
    "furniture": [
      {
        "lesson": "list_construction",
        "x": 173,
        "y": 251,
        "width": 224,
        "height": 208,
        "art": {
          "id": "cargo_trolley",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            628,
            612,
            627
          ],
          "sourceSize": [
            659,
            659
          ],
          "offset": [
            23,
            16
          ]
        },
        "object": {
          "id": "wagon_chassis",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            284,
            2,
            139,
            119
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            1,
            17
          ]
        },
        "surface": [
          0.5,
          0.34
        ]
      },
      {
        "lesson": "list_star_and_step",
        "x": 538,
        "y": 246,
        "width": 224,
        "height": 208,
        "art": {
          "id": "sorting_counter",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1239,
            618,
            611,
            547
          ],
          "sourceSize": [
            643,
            643
          ],
          "offset": [
            16,
            48
          ]
        },
        "object": {
          "id": "shallow_tray",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            138,
            140,
            113
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            2,
            23
          ]
        },
        "surface": [
          0.5,
          0.28500000000000003
        ]
      },
      {
        "lesson": "insert_and_pop",
        "x": 813,
        "y": 416,
        "width": 224,
        "height": 208,
        "art": {
          "id": "open_shelf",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            1259,
            627,
            608
          ],
          "sourceSize": [
            659,
            659
          ],
          "offset": [
            16,
            25
          ]
        },
        "object": {
          "id": "cargo_rack",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            427,
            2,
            136,
            137
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            3,
            3
          ]
        },
        "surface": [
          0.5,
          0.245
        ]
      },
      {
        "lesson": "list_delete_clear",
        "x": 213,
        "y": 511,
        "width": 224,
        "height": 208,
        "art": {
          "id": "sorting_counter",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1239,
            618,
            611,
            547
          ],
          "sourceSize": [
            643,
            643
          ],
          "offset": [
            16,
            48
          ]
        },
        "object": {
          "id": "partition_bin",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            822,
            2,
            133,
            128
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            5,
            3
          ]
        },
        "surface": [
          0.5,
          0.28500000000000003
        ]
      },
      {
        "lesson": "list_copy_alias",
        "x": 538,
        "y": 521,
        "width": 224,
        "height": 208,
        "art": {
          "id": "cargo_trolley",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            628,
            612,
            627
          ],
          "sourceSize": [
            659,
            659
          ],
          "offset": [
            23,
            16
          ]
        },
        "object": {
          "id": "partition_bin",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            822,
            2,
            133,
            128
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            5,
            3
          ]
        },
        "surface": [
          0.5,
          0.34
        ]
      }
    ]
  },
  "list_analysis_methods": {
    "art": "/assets/shared/room-paper.webp",
    "overlay": "",
    "start": {
      "x": 600,
      "y": 815
    },
    "points": {
      "list_join_methods": {
        "x": 270,
        "y": 472
      },
      "list_count_index": {
        "x": 900,
        "y": 472
      },
      "list_inplace_order": {
        "x": 275,
        "y": 732
      },
      "median_partition": {
        "x": 900,
        "y": 732
      }
    },
    "anchors": {
      "list_join_methods": {
        "x": 270,
        "y": 317
      },
      "list_count_index": {
        "x": 900,
        "y": 317
      },
      "list_inplace_order": {
        "x": 275,
        "y": 557
      },
      "median_partition": {
        "x": 900,
        "y": 565
      }
    },
    "nodes": [
      {
        "x": 600,
        "y": 815
      },
      {
        "x": 270,
        "y": 472
      },
      {
        "x": 900,
        "y": 472
      },
      {
        "x": 275,
        "y": 732
      },
      {
        "x": 900,
        "y": 732
      }
    ],
    "edges": [
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        0,
        3
      ],
      [
        0,
        4
      ]
    ],
    "floor": [
      [
        {
          "x": 125,
          "y": 300
        },
        {
          "x": 1075,
          "y": 300
        },
        {
          "x": 1075,
          "y": 840
        },
        {
          "x": 125,
          "y": 840
        }
      ],
      [
        {
          "x": 188,
          "y": 356
        },
        {
          "x": 352,
          "y": 356
        },
        {
          "x": 352,
          "y": 444
        },
        {
          "x": 188,
          "y": 444
        }
      ],
      [
        {
          "x": 818,
          "y": 356
        },
        {
          "x": 982,
          "y": 356
        },
        {
          "x": 982,
          "y": 444
        },
        {
          "x": 818,
          "y": 444
        }
      ],
      [
        {
          "x": 193,
          "y": 616
        },
        {
          "x": 357,
          "y": 616
        },
        {
          "x": 357,
          "y": 704
        },
        {
          "x": 193,
          "y": 704
        }
      ],
      [
        {
          "x": 818,
          "y": 616
        },
        {
          "x": 982,
          "y": 616
        },
        {
          "x": 982,
          "y": 704
        },
        {
          "x": 818,
          "y": 704
        }
      ]
    ],
    "furniture": [
      {
        "lesson": "list_join_methods",
        "x": 158,
        "y": 246,
        "width": 224,
        "height": 208,
        "art": {
          "id": "writing_desk",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1239,
            1169,
            610,
            588
          ],
          "sourceSize": [
            642,
            642
          ],
          "offset": [
            16,
            27
          ]
        },
        "object": {
          "id": "sequence_rack",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1612,
            2,
            128,
            108
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            11,
            15
          ]
        },
        "surface": [
          0.5,
          0.34
        ]
      },
      {
        "lesson": "list_count_index",
        "x": 788,
        "y": 246,
        "width": 224,
        "height": 208,
        "art": {
          "id": "measurement_table",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            633,
            1258,
            600,
            625
          ],
          "sourceSize": [
            657,
            657
          ],
          "offset": [
            28,
            16
          ]
        },
        "object": {
          "id": "gauge_base",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            400,
            386,
            131,
            109
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            5,
            17
          ]
        },
        "surface": [
          0.5,
          0.34
        ]
      },
      {
        "lesson": "list_inplace_order",
        "x": 163,
        "y": 506,
        "width": 224,
        "height": 208,
        "art": {
          "id": "open_shelf",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            1259,
            627,
            608
          ],
          "sourceSize": [
            659,
            659
          ],
          "offset": [
            16,
            25
          ]
        },
        "object": {
          "id": "sequence_rack",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1612,
            2,
            128,
            108
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            11,
            15
          ]
        },
        "surface": [
          0.5,
          0.245
        ]
      },
      {
        "lesson": "median_partition",
        "x": 788,
        "y": 506,
        "width": 224,
        "height": 208,
        "art": {
          "id": "sorting_counter",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1239,
            618,
            611,
            547
          ],
          "sourceSize": [
            643,
            643
          ],
          "offset": [
            16,
            48
          ]
        },
        "object": {
          "id": "partition_bin",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            822,
            2,
            133,
            128
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            5,
            3
          ]
        },
        "surface": [
          0.5,
          0.28500000000000003
        ]
      }
    ]
  },
  "tuple_operations": {
    "art": "/assets/shared/room-paper.webp",
    "overlay": "",
    "start": {
      "x": 600,
      "y": 815
    },
    "points": {
      "tuple_methods": {
        "x": 270,
        "y": 512
      },
      "tuple_unpack_delete": {
        "x": 840,
        "y": 487
      }
    },
    "anchors": {
      "tuple_methods": {
        "x": 270,
        "y": 353
      },
      "tuple_unpack_delete": {
        "x": 840,
        "y": 314
      }
    },
    "nodes": [
      {
        "x": 600,
        "y": 815
      },
      {
        "x": 270,
        "y": 512
      },
      {
        "x": 840,
        "y": 487
      }
    ],
    "edges": [
      [
        0,
        1
      ],
      [
        0,
        2
      ]
    ],
    "floor": [
      [
        {
          "x": 125,
          "y": 300
        },
        {
          "x": 1075,
          "y": 300
        },
        {
          "x": 1075,
          "y": 840
        },
        {
          "x": 125,
          "y": 840
        }
      ],
      [
        {
          "x": 188,
          "y": 396
        },
        {
          "x": 352,
          "y": 396
        },
        {
          "x": 352,
          "y": 484
        },
        {
          "x": 188,
          "y": 484
        }
      ],
      [
        {
          "x": 758,
          "y": 371
        },
        {
          "x": 922,
          "y": 371
        },
        {
          "x": 922,
          "y": 459
        },
        {
          "x": 758,
          "y": 459
        }
      ]
    ],
    "furniture": [
      {
        "lesson": "tuple_methods",
        "x": 158,
        "y": 286,
        "width": 224,
        "height": 208,
        "art": {
          "id": "reading_lectern",
          "url": "/assets/shared/furniture-02.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            614,
            2,
            594,
            601
          ],
          "sourceSize": [
            633,
            633
          ],
          "offset": [
            19,
            16
          ]
        },
        "object": {
          "id": "open_case",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            147,
            2,
            133,
            140
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            6,
            3
          ]
        },
        "surface": [
          0.5,
          0.32
        ]
      },
      {
        "lesson": "tuple_unpack_delete",
        "x": 728,
        "y": 261,
        "width": 224,
        "height": 208,
        "art": {
          "id": "archive_cabinet",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1263,
            2,
            609,
            612
          ],
          "sourceSize": [
            644,
            644
          ],
          "offset": [
            17,
            16
          ]
        },
        "object": {
          "id": "sequence_rack",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1612,
            2,
            128,
            108
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            11,
            15
          ]
        },
        "surface": [
          0.5,
          0.255
        ]
      }
    ]
  },
  "set_method_operations": {
    "art": "/assets/shared/room-storage.webp",
    "overlay": "",
    "start": {
      "x": 600,
      "y": 815
    },
    "points": {
      "set_lifecycle": {
        "x": 235,
        "y": 562
      },
      "set_union_intersection": {
        "x": 590,
        "y": 467
      },
      "set_relations_differences": {
        "x": 935,
        "y": 547
      },
      "unique_word_kinds": {
        "x": 435,
        "y": 747
      }
    },
    "anchors": {
      "set_lifecycle": {
        "x": 235,
        "y": 395
      },
      "set_union_intersection": {
        "x": 590,
        "y": 309
      },
      "set_relations_differences": {
        "x": 935,
        "y": 380
      },
      "unique_word_kinds": {
        "x": 435,
        "y": 572
      }
    },
    "nodes": [
      {
        "x": 600,
        "y": 815
      },
      {
        "x": 235,
        "y": 562
      },
      {
        "x": 590,
        "y": 467
      },
      {
        "x": 935,
        "y": 547
      },
      {
        "x": 435,
        "y": 747
      }
    ],
    "edges": [
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        0,
        3
      ],
      [
        0,
        4
      ]
    ],
    "floor": [
      [
        {
          "x": 125,
          "y": 300
        },
        {
          "x": 1075,
          "y": 300
        },
        {
          "x": 1075,
          "y": 840
        },
        {
          "x": 125,
          "y": 840
        }
      ],
      [
        {
          "x": 153,
          "y": 446
        },
        {
          "x": 317,
          "y": 446
        },
        {
          "x": 317,
          "y": 534
        },
        {
          "x": 153,
          "y": 534
        }
      ],
      [
        {
          "x": 508,
          "y": 351
        },
        {
          "x": 672,
          "y": 351
        },
        {
          "x": 672,
          "y": 439
        },
        {
          "x": 508,
          "y": 439
        }
      ],
      [
        {
          "x": 853,
          "y": 431
        },
        {
          "x": 1017,
          "y": 431
        },
        {
          "x": 1017,
          "y": 519
        },
        {
          "x": 853,
          "y": 519
        }
      ],
      [
        {
          "x": 353,
          "y": 631
        },
        {
          "x": 517,
          "y": 631
        },
        {
          "x": 517,
          "y": 719
        },
        {
          "x": 353,
          "y": 719
        }
      ]
    ],
    "furniture": [
      {
        "lesson": "set_lifecycle",
        "x": 123,
        "y": 336,
        "width": 224,
        "height": 208,
        "art": {
          "id": "sorting_counter",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1239,
            618,
            611,
            547
          ],
          "sourceSize": [
            643,
            643
          ],
          "offset": [
            16,
            48
          ]
        },
        "object": {
          "id": "shallow_tray",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            138,
            140,
            113
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            2,
            23
          ]
        },
        "surface": [
          0.5,
          0.28500000000000003
        ]
      },
      {
        "lesson": "set_union_intersection",
        "x": 478,
        "y": 241,
        "width": 224,
        "height": 208,
        "art": {
          "id": "repair_bench",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            2,
            627,
            622
          ],
          "sourceSize": [
            659,
            659
          ],
          "offset": [
            16,
            18
          ]
        },
        "object": {
          "id": "link_bracket",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            284,
            125,
            132,
            137
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            5,
            3
          ]
        },
        "surface": [
          0.5,
          0.325
        ]
      },
      {
        "lesson": "set_relations_differences",
        "x": 823,
        "y": 321,
        "width": 224,
        "height": 208,
        "art": {
          "id": "sorting_counter",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1239,
            618,
            611,
            547
          ],
          "sourceSize": [
            643,
            643
          ],
          "offset": [
            16,
            48
          ]
        },
        "object": {
          "id": "partition_bin",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            822,
            2,
            133,
            128
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            5,
            3
          ]
        },
        "surface": [
          0.5,
          0.28500000000000003
        ]
      },
      {
        "lesson": "unique_word_kinds",
        "x": 323,
        "y": 521,
        "width": 224,
        "height": 208,
        "art": {
          "id": "open_shelf",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            1259,
            627,
            608
          ],
          "sourceSize": [
            659,
            659
          ],
          "offset": [
            16,
            25
          ]
        },
        "object": {
          "id": "partition_bin",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            822,
            2,
            133,
            128
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            5,
            3
          ]
        },
        "surface": [
          0.5,
          0.245
        ]
      }
    ]
  },
  "dictionary_mutation": {
    "art": "/assets/shared/room-storage.webp",
    "overlay": "",
    "start": {
      "x": 600,
      "y": 815
    },
    "points": {
      "dictionary_record": {
        "x": 270,
        "y": 472
      },
      "dictionary_get_membership": {
        "x": 900,
        "y": 472
      },
      "dictionary_pop_del": {
        "x": 275,
        "y": 732
      },
      "dictionary_popitem_clear": {
        "x": 900,
        "y": 732
      }
    },
    "anchors": {
      "dictionary_record": {
        "x": 270,
        "y": 317
      },
      "dictionary_get_membership": {
        "x": 900,
        "y": 299
      },
      "dictionary_pop_del": {
        "x": 275,
        "y": 565
      },
      "dictionary_popitem_clear": {
        "x": 900,
        "y": 559
      }
    },
    "nodes": [
      {
        "x": 600,
        "y": 815
      },
      {
        "x": 270,
        "y": 472
      },
      {
        "x": 900,
        "y": 472
      },
      {
        "x": 275,
        "y": 732
      },
      {
        "x": 900,
        "y": 732
      }
    ],
    "edges": [
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        0,
        3
      ],
      [
        0,
        4
      ]
    ],
    "floor": [
      [
        {
          "x": 125,
          "y": 300
        },
        {
          "x": 1075,
          "y": 300
        },
        {
          "x": 1075,
          "y": 840
        },
        {
          "x": 125,
          "y": 840
        }
      ],
      [
        {
          "x": 188,
          "y": 356
        },
        {
          "x": 352,
          "y": 356
        },
        {
          "x": 352,
          "y": 444
        },
        {
          "x": 188,
          "y": 444
        }
      ],
      [
        {
          "x": 818,
          "y": 356
        },
        {
          "x": 982,
          "y": 356
        },
        {
          "x": 982,
          "y": 444
        },
        {
          "x": 818,
          "y": 444
        }
      ],
      [
        {
          "x": 193,
          "y": 616
        },
        {
          "x": 357,
          "y": 616
        },
        {
          "x": 357,
          "y": 704
        },
        {
          "x": 193,
          "y": 704
        }
      ],
      [
        {
          "x": 818,
          "y": 616
        },
        {
          "x": 982,
          "y": 616
        },
        {
          "x": 982,
          "y": 704
        },
        {
          "x": 818,
          "y": 704
        }
      ]
    ],
    "furniture": [
      {
        "lesson": "dictionary_record",
        "x": 158,
        "y": 246,
        "width": 224,
        "height": 208,
        "art": {
          "id": "writing_desk",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1239,
            1169,
            610,
            588
          ],
          "sourceSize": [
            642,
            642
          ],
          "offset": [
            16,
            27
          ]
        },
        "object": {
          "id": "document_stand",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1216,
            2,
            129,
            116
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            3,
            14
          ]
        },
        "surface": [
          0.5,
          0.34
        ]
      },
      {
        "lesson": "dictionary_get_membership",
        "x": 788,
        "y": 246,
        "width": 224,
        "height": 208,
        "art": {
          "id": "archive_cabinet",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1263,
            2,
            609,
            612
          ],
          "sourceSize": [
            644,
            644
          ],
          "offset": [
            17,
            16
          ]
        },
        "object": {
          "id": "query_cabinet",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1095,
            139,
            116,
            118
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            15,
            14
          ]
        },
        "surface": [
          0.5,
          0.255
        ]
      },
      {
        "lesson": "dictionary_pop_del",
        "x": 163,
        "y": 506,
        "width": 224,
        "height": 208,
        "art": {
          "id": "sorting_counter",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1239,
            618,
            611,
            547
          ],
          "sourceSize": [
            643,
            643
          ],
          "offset": [
            16,
            48
          ]
        },
        "object": {
          "id": "shallow_tray",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            138,
            140,
            113
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            2,
            23
          ]
        },
        "surface": [
          0.5,
          0.28500000000000003
        ]
      },
      {
        "lesson": "dictionary_popitem_clear",
        "x": 788,
        "y": 506,
        "width": 224,
        "height": 208,
        "art": {
          "id": "archive_cabinet",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1263,
            2,
            609,
            612
          ],
          "sourceSize": [
            644,
            644
          ],
          "offset": [
            17,
            16
          ]
        },
        "object": {
          "id": "sealed_lid_box",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            822,
            134,
            126,
            132
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            7,
            6
          ]
        },
        "surface": [
          0.5,
          0.255
        ]
      }
    ]
  },
  "dictionary_views_copy": {
    "art": "/assets/shared/room-paper.webp",
    "overlay": "",
    "start": {
      "x": 600,
      "y": 815
    },
    "points": {
      "dictionary_views": {
        "x": 235,
        "y": 562
      },
      "dictionary_shallow_copy": {
        "x": 590,
        "y": 467
      }
    },
    "anchors": {
      "dictionary_views": {
        "x": 235,
        "y": 403
      },
      "dictionary_shallow_copy": {
        "x": 590,
        "y": 305
      }
    },
    "nodes": [
      {
        "x": 600,
        "y": 815
      },
      {
        "x": 235,
        "y": 562
      },
      {
        "x": 590,
        "y": 467
      }
    ],
    "edges": [
      [
        0,
        1
      ],
      [
        0,
        2
      ]
    ],
    "floor": [
      [
        {
          "x": 125,
          "y": 300
        },
        {
          "x": 1075,
          "y": 300
        },
        {
          "x": 1075,
          "y": 840
        },
        {
          "x": 125,
          "y": 840
        }
      ],
      [
        {
          "x": 153,
          "y": 446
        },
        {
          "x": 317,
          "y": 446
        },
        {
          "x": 317,
          "y": 534
        },
        {
          "x": 153,
          "y": 534
        }
      ],
      [
        {
          "x": 508,
          "y": 351
        },
        {
          "x": 672,
          "y": 351
        },
        {
          "x": 672,
          "y": 439
        },
        {
          "x": 508,
          "y": 439
        }
      ]
    ],
    "furniture": [
      {
        "lesson": "dictionary_views",
        "x": 123,
        "y": 336,
        "width": 224,
        "height": 208,
        "art": {
          "id": "reading_lectern",
          "url": "/assets/shared/furniture-02.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            614,
            2,
            594,
            601
          ],
          "sourceSize": [
            633,
            633
          ],
          "offset": [
            19,
            16
          ]
        },
        "object": {
          "id": "document_stand",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1216,
            2,
            129,
            116
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            3,
            14
          ]
        },
        "surface": [
          0.5,
          0.32
        ]
      },
      {
        "lesson": "dictionary_shallow_copy",
        "x": 478,
        "y": 241,
        "width": 224,
        "height": 208,
        "art": {
          "id": "lab_table",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            618,
            628,
            617,
            626
          ],
          "sourceSize": [
            658,
            658
          ],
          "offset": [
            20,
            16
          ]
        },
        "object": {
          "id": "double_clear_stand",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            535,
            394,
            127,
            130
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            7,
            3
          ]
        },
        "surface": [
          0.5,
          0.31
        ]
      }
    ]
  },
  "guarded_records": {
    "art": "/assets/shared/room-storage.webp",
    "overlay": "",
    "start": {
      "x": 600,
      "y": 815
    },
    "points": {
      "guarded_collection_update": {
        "x": 285,
        "y": 477
      }
    },
    "anchors": {
      "guarded_collection_update": {
        "x": 285,
        "y": 304
      }
    },
    "nodes": [
      {
        "x": 600,
        "y": 815
      },
      {
        "x": 285,
        "y": 477
      }
    ],
    "edges": [
      [
        0,
        1
      ]
    ],
    "floor": [
      [
        {
          "x": 125,
          "y": 300
        },
        {
          "x": 1075,
          "y": 300
        },
        {
          "x": 1075,
          "y": 840
        },
        {
          "x": 125,
          "y": 840
        }
      ],
      [
        {
          "x": 203,
          "y": 361
        },
        {
          "x": 367,
          "y": 361
        },
        {
          "x": 367,
          "y": 449
        },
        {
          "x": 203,
          "y": 449
        }
      ]
    ],
    "furniture": [
      {
        "lesson": "guarded_collection_update",
        "x": 173,
        "y": 251,
        "width": 224,
        "height": 208,
        "art": {
          "id": "archive_cabinet",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1263,
            2,
            609,
            612
          ],
          "sourceSize": [
            644,
            644
          ],
          "offset": [
            17,
            16
          ]
        },
        "object": {
          "id": "guarded_lockbox",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            146,
            146,
            122,
            101
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            19,
            19
          ]
        },
        "surface": [
          0.5,
          0.255
        ]
      }
    ]
  },
  "loop_boundaries": {
    "art": "/assets/shared/room-outdoor.webp",
    "overlay": "",
    "start": {
      "x": 600,
      "y": 815
    },
    "points": {
      "while_control_else": {
        "x": 270,
        "y": 512
      },
      "for_iterable_shapes": {
        "x": 840,
        "y": 487
      },
      "range_directions": {
        "x": 330,
        "y": 732
      },
      "loop_filter_reverse": {
        "x": 890,
        "y": 737
      }
    },
    "anchors": {
      "while_control_else": {
        "x": 270,
        "y": 350
      },
      "for_iterable_shapes": {
        "x": 840,
        "y": 312
      },
      "range_directions": {
        "x": 330,
        "y": 577
      },
      "loop_filter_reverse": {
        "x": 890,
        "y": 572
      }
    },
    "nodes": [
      {
        "x": 600,
        "y": 815
      },
      {
        "x": 270,
        "y": 512
      },
      {
        "x": 840,
        "y": 487
      },
      {
        "x": 330,
        "y": 732
      },
      {
        "x": 890,
        "y": 737
      }
    ],
    "edges": [
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        0,
        3
      ],
      [
        0,
        4
      ]
    ],
    "floor": [
      [
        {
          "x": 120,
          "y": 300
        },
        {
          "x": 1080,
          "y": 300
        },
        {
          "x": 1080,
          "y": 730
        },
        {
          "x": 1020,
          "y": 760
        },
        {
          "x": 910,
          "y": 835
        },
        {
          "x": 200,
          "y": 835
        },
        {
          "x": 170,
          "y": 790
        },
        {
          "x": 120,
          "y": 780
        }
      ],
      [
        {
          "x": 188,
          "y": 396
        },
        {
          "x": 352,
          "y": 396
        },
        {
          "x": 352,
          "y": 484
        },
        {
          "x": 188,
          "y": 484
        }
      ],
      [
        {
          "x": 758,
          "y": 371
        },
        {
          "x": 922,
          "y": 371
        },
        {
          "x": 922,
          "y": 459
        },
        {
          "x": 758,
          "y": 459
        }
      ],
      [
        {
          "x": 248,
          "y": 616
        },
        {
          "x": 412,
          "y": 616
        },
        {
          "x": 412,
          "y": 704
        },
        {
          "x": 248,
          "y": 704
        }
      ],
      [
        {
          "x": 808,
          "y": 621
        },
        {
          "x": 972,
          "y": 621
        },
        {
          "x": 972,
          "y": 709
        },
        {
          "x": 808,
          "y": 709
        }
      ]
    ],
    "furniture": [
      {
        "lesson": "while_control_else",
        "x": 158,
        "y": 286,
        "width": 224,
        "height": 208,
        "art": {
          "id": "display_pedestal",
          "url": "/assets/shared/furniture-02.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            597,
            578,
            594
          ],
          "sourceSize": [
            626,
            626
          ],
          "offset": [
            24,
            16
          ]
        },
        "object": {
          "id": "flag_socket",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1096,
            2,
            116,
            133
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            14,
            4
          ]
        },
        "surface": [
          0.5,
          0.31
        ]
      },
      {
        "lesson": "for_iterable_shapes",
        "x": 728,
        "y": 261,
        "width": 224,
        "height": 208,
        "art": {
          "id": "open_shelf",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            1259,
            627,
            608
          ],
          "sourceSize": [
            659,
            659
          ],
          "offset": [
            16,
            25
          ]
        },
        "object": {
          "id": "sequence_rack",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1612,
            2,
            128,
            108
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            11,
            15
          ]
        },
        "surface": [
          0.5,
          0.245
        ]
      },
      {
        "lesson": "range_directions",
        "x": 218,
        "y": 506,
        "width": 224,
        "height": 208,
        "art": {
          "id": "measurement_table",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            633,
            1258,
            600,
            625
          ],
          "sourceSize": [
            657,
            657
          ],
          "offset": [
            28,
            16
          ]
        },
        "object": {
          "id": "gauge_base",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            400,
            386,
            131,
            109
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            5,
            17
          ]
        },
        "surface": [
          0.5,
          0.34
        ]
      },
      {
        "lesson": "loop_filter_reverse",
        "x": 778,
        "y": 511,
        "width": 224,
        "height": 208,
        "art": {
          "id": "narrow_console",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            633,
            2,
            626,
            608
          ],
          "sourceSize": [
            658,
            658
          ],
          "offset": [
            16,
            25
          ]
        },
        "object": {
          "id": "sequence_rack",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1612,
            2,
            128,
            108
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            11,
            15
          ]
        },
        "surface": [
          0.5,
          0.29500000000000004
        ]
      }
    ]
  },
  "function_contracts": {
    "art": "/assets/shared/room-workshop.webp",
    "overlay": "",
    "start": {
      "x": 600,
      "y": 815
    },
    "points": {
      "function_return_types": {
        "x": 235,
        "y": 562
      },
      "function_argument_binding": {
        "x": 590,
        "y": 467
      },
      "function_varargs": {
        "x": 935,
        "y": 547
      },
      "function_kwargs": {
        "x": 435,
        "y": 747
      }
    },
    "anchors": {
      "function_return_types": {
        "x": 235,
        "y": 404
      },
      "function_argument_binding": {
        "x": 590,
        "y": 309
      },
      "function_varargs": {
        "x": 935,
        "y": 389
      },
      "function_kwargs": {
        "x": 435,
        "y": 574
      }
    },
    "nodes": [
      {
        "x": 600,
        "y": 815
      },
      {
        "x": 235,
        "y": 562
      },
      {
        "x": 590,
        "y": 467
      },
      {
        "x": 935,
        "y": 547
      },
      {
        "x": 435,
        "y": 747
      }
    ],
    "edges": [
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        0,
        3
      ],
      [
        0,
        4
      ]
    ],
    "floor": [
      [
        {
          "x": 125,
          "y": 300
        },
        {
          "x": 1075,
          "y": 300
        },
        {
          "x": 1075,
          "y": 840
        },
        {
          "x": 125,
          "y": 840
        }
      ],
      [
        {
          "x": 153,
          "y": 446
        },
        {
          "x": 317,
          "y": 446
        },
        {
          "x": 317,
          "y": 534
        },
        {
          "x": 153,
          "y": 534
        }
      ],
      [
        {
          "x": 508,
          "y": 351
        },
        {
          "x": 672,
          "y": 351
        },
        {
          "x": 672,
          "y": 439
        },
        {
          "x": 508,
          "y": 439
        }
      ],
      [
        {
          "x": 853,
          "y": 431
        },
        {
          "x": 1017,
          "y": 431
        },
        {
          "x": 1017,
          "y": 519
        },
        {
          "x": 853,
          "y": 519
        }
      ],
      [
        {
          "x": 353,
          "y": 631
        },
        {
          "x": 517,
          "y": 631
        },
        {
          "x": 517,
          "y": 719
        },
        {
          "x": 353,
          "y": 719
        }
      ]
    ],
    "furniture": [
      {
        "lesson": "function_return_types",
        "x": 123,
        "y": 336,
        "width": 224,
        "height": 208,
        "art": {
          "id": "repair_bench",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            2,
            627,
            622
          ],
          "sourceSize": [
            659,
            659
          ],
          "offset": [
            16,
            18
          ]
        },
        "object": {
          "id": "tool_cradle",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            400,
            268,
            131,
            114
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            9,
            16
          ]
        },
        "surface": [
          0.5,
          0.325
        ]
      },
      {
        "lesson": "function_argument_binding",
        "x": 478,
        "y": 241,
        "width": 224,
        "height": 208,
        "art": {
          "id": "repair_bench",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            2,
            627,
            622
          ],
          "sourceSize": [
            659,
            659
          ],
          "offset": [
            16,
            18
          ]
        },
        "object": {
          "id": "connector_frame",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            420,
            143,
            135,
            121
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            5,
            7
          ]
        },
        "surface": [
          0.5,
          0.325
        ]
      },
      {
        "lesson": "function_varargs",
        "x": 823,
        "y": 321,
        "width": 224,
        "height": 208,
        "art": {
          "id": "repair_bench",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            2,
            627,
            622
          ],
          "sourceSize": [
            659,
            659
          ],
          "offset": [
            16,
            18
          ]
        },
        "object": {
          "id": "manifold",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            389,
            134,
            123
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            6,
            14
          ]
        },
        "surface": [
          0.5,
          0.325
        ]
      },
      {
        "lesson": "function_kwargs",
        "x": 323,
        "y": 521,
        "width": 224,
        "height": 208,
        "art": {
          "id": "archive_cabinet",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1263,
            2,
            609,
            612
          ],
          "sourceSize": [
            644,
            644
          ],
          "offset": [
            17,
            16
          ]
        },
        "object": {
          "id": "query_cabinet",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1095,
            139,
            116,
            118
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            15,
            14
          ]
        },
        "surface": [
          0.5,
          0.255
        ]
      }
    ]
  },
  "collection_function_design": {
    "art": "/assets/shared/room-workshop.webp",
    "overlay": "",
    "start": {
      "x": 600,
      "y": 815
    },
    "points": {
      "collection_function_contract": {
        "x": 285,
        "y": 477
      },
      "collection_edit_function": {
        "x": 650,
        "y": 472
      }
    },
    "anchors": {
      "collection_function_contract": {
        "x": 285,
        "y": 304
      },
      "collection_edit_function": {
        "x": 650,
        "y": 317
      }
    },
    "nodes": [
      {
        "x": 600,
        "y": 815
      },
      {
        "x": 285,
        "y": 477
      },
      {
        "x": 650,
        "y": 472
      }
    ],
    "edges": [
      [
        0,
        1
      ],
      [
        0,
        2
      ]
    ],
    "floor": [
      [
        {
          "x": 125,
          "y": 300
        },
        {
          "x": 1075,
          "y": 300
        },
        {
          "x": 1075,
          "y": 840
        },
        {
          "x": 125,
          "y": 840
        }
      ],
      [
        {
          "x": 203,
          "y": 361
        },
        {
          "x": 367,
          "y": 361
        },
        {
          "x": 367,
          "y": 449
        },
        {
          "x": 203,
          "y": 449
        }
      ],
      [
        {
          "x": 568,
          "y": 356
        },
        {
          "x": 732,
          "y": 356
        },
        {
          "x": 732,
          "y": 444
        },
        {
          "x": 568,
          "y": 444
        }
      ]
    ],
    "furniture": [
      {
        "lesson": "collection_function_contract",
        "x": 173,
        "y": 251,
        "width": 224,
        "height": 208,
        "art": {
          "id": "archive_cabinet",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1263,
            2,
            609,
            612
          ],
          "sourceSize": [
            644,
            644
          ],
          "offset": [
            17,
            16
          ]
        },
        "object": {
          "id": "open_case",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            147,
            2,
            133,
            140
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            6,
            3
          ]
        },
        "surface": [
          0.5,
          0.255
        ]
      },
      {
        "lesson": "collection_edit_function",
        "x": 538,
        "y": 246,
        "width": 224,
        "height": 208,
        "art": {
          "id": "writing_desk",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1239,
            1169,
            610,
            588
          ],
          "sourceSize": [
            642,
            642
          ],
          "offset": [
            16,
            27
          ]
        },
        "object": {
          "id": "document_stand",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1216,
            2,
            129,
            116
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            3,
            14
          ]
        },
        "surface": [
          0.5,
          0.34
        ]
      }
    ]
  },
  "numerical_function_design": {
    "art": "/assets/shared/room-measurement.webp",
    "overlay": "",
    "start": {
      "x": 600,
      "y": 815
    },
    "points": {
      "factorial_prime_functions": {
        "x": 270,
        "y": 512
      },
      "quadratic_function": {
        "x": 840,
        "y": 487
      },
      "statistics_functions": {
        "x": 330,
        "y": 732
      }
    },
    "anchors": {
      "factorial_prime_functions": {
        "x": 270,
        "y": 345
      },
      "quadratic_function": {
        "x": 840,
        "y": 332
      },
      "statistics_functions": {
        "x": 330,
        "y": 577
      }
    },
    "nodes": [
      {
        "x": 600,
        "y": 815
      },
      {
        "x": 270,
        "y": 512
      },
      {
        "x": 840,
        "y": 487
      },
      {
        "x": 330,
        "y": 732
      }
    ],
    "edges": [
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        0,
        3
      ]
    ],
    "floor": [
      [
        {
          "x": 270,
          "y": 300
        },
        {
          "x": 960,
          "y": 300
        },
        {
          "x": 1020,
          "y": 330
        },
        {
          "x": 1080,
          "y": 390
        },
        {
          "x": 1080,
          "y": 700
        },
        {
          "x": 1030,
          "y": 740
        },
        {
          "x": 1010,
          "y": 835
        },
        {
          "x": 190,
          "y": 835
        },
        {
          "x": 175,
          "y": 770
        },
        {
          "x": 120,
          "y": 730
        },
        {
          "x": 120,
          "y": 420
        },
        {
          "x": 180,
          "y": 360
        }
      ],
      [
        {
          "x": 188,
          "y": 396
        },
        {
          "x": 352,
          "y": 396
        },
        {
          "x": 352,
          "y": 484
        },
        {
          "x": 188,
          "y": 484
        }
      ],
      [
        {
          "x": 758,
          "y": 371
        },
        {
          "x": 922,
          "y": 371
        },
        {
          "x": 922,
          "y": 459
        },
        {
          "x": 758,
          "y": 459
        }
      ],
      [
        {
          "x": 248,
          "y": 616
        },
        {
          "x": 412,
          "y": 616
        },
        {
          "x": 412,
          "y": 704
        },
        {
          "x": 248,
          "y": 704
        }
      ]
    ],
    "furniture": [
      {
        "lesson": "factorial_prime_functions",
        "x": 158,
        "y": 286,
        "width": 224,
        "height": 208,
        "art": {
          "id": "sorting_counter",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1239,
            618,
            611,
            547
          ],
          "sourceSize": [
            643,
            643
          ],
          "offset": [
            16,
            48
          ]
        },
        "object": {
          "id": "shallow_tray",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            138,
            140,
            113
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            2,
            23
          ]
        },
        "surface": [
          0.5,
          0.28500000000000003
        ]
      },
      {
        "lesson": "quadratic_function",
        "x": 728,
        "y": 261,
        "width": 224,
        "height": 208,
        "art": {
          "id": "measurement_table",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            633,
            1258,
            600,
            625
          ],
          "sourceSize": [
            657,
            657
          ],
          "offset": [
            28,
            16
          ]
        },
        "object": {
          "id": "gauge_base",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            400,
            386,
            131,
            109
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            5,
            17
          ]
        },
        "surface": [
          0.5,
          0.34
        ]
      },
      {
        "lesson": "statistics_functions",
        "x": 218,
        "y": 506,
        "width": 224,
        "height": 208,
        "art": {
          "id": "measurement_table",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            633,
            1258,
            600,
            625
          ],
          "sourceSize": [
            657,
            657
          ],
          "offset": [
            28,
            16
          ]
        },
        "object": {
          "id": "scale_base",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1480,
            2,
            128,
            119
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            7,
            16
          ]
        },
        "surface": [
          0.5,
          0.34
        ]
      }
    ]
  },
  "dataset_function_reports": {
    "art": "/assets/shared/room-service.webp",
    "overlay": "",
    "start": {
      "x": 600,
      "y": 815
    },
    "points": {
      "dataset_topn_functions": {
        "x": 270,
        "y": 472
      }
    },
    "anchors": {
      "dataset_topn_functions": {
        "x": 270,
        "y": 313
      }
    },
    "nodes": [
      {
        "x": 600,
        "y": 815
      },
      {
        "x": 270,
        "y": 472
      }
    ],
    "edges": [
      [
        0,
        1
      ]
    ],
    "floor": [
      [
        {
          "x": 125,
          "y": 300
        },
        {
          "x": 1075,
          "y": 300
        },
        {
          "x": 1075,
          "y": 840
        },
        {
          "x": 125,
          "y": 840
        }
      ],
      [
        {
          "x": 188,
          "y": 356
        },
        {
          "x": 352,
          "y": 356
        },
        {
          "x": 352,
          "y": 444
        },
        {
          "x": 188,
          "y": 444
        }
      ]
    ],
    "furniture": [
      {
        "lesson": "dataset_topn_functions",
        "x": 158,
        "y": 246,
        "width": 224,
        "height": 208,
        "art": {
          "id": "reading_lectern",
          "url": "/assets/shared/furniture-02.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            614,
            2,
            594,
            601
          ],
          "sourceSize": [
            633,
            633
          ],
          "offset": [
            19,
            16
          ]
        },
        "object": {
          "id": "sequence_rack",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1612,
            2,
            128,
            108
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            11,
            15
          ]
        },
        "surface": [
          0.5,
          0.32
        ]
      }
    ]
  },
  "standard_library_tools": {
    "art": "/assets/shared/room-measurement.webp",
    "overlay": "",
    "start": {
      "x": 600,
      "y": 815
    },
    "points": {
      "statistics_module": {
        "x": 285,
        "y": 477
      },
      "math_module_tools": {
        "x": 650,
        "y": 472
      },
      "string_character_pools": {
        "x": 925,
        "y": 642
      },
      "random_range_contract": {
        "x": 325,
        "y": 737
      },
      "shuffle_sample_contract": {
        "x": 650,
        "y": 747
      }
    },
    "anchors": {
      "statistics_module": {
        "x": 285,
        "y": 319
      },
      "math_module_tools": {
        "x": 650,
        "y": 317
      },
      "string_character_pools": {
        "x": 925,
        "y": 475
      },
      "random_range_contract": {
        "x": 325,
        "y": 582
      },
      "shuffle_sample_contract": {
        "x": 650,
        "y": 580
      }
    },
    "nodes": [
      {
        "x": 600,
        "y": 815
      },
      {
        "x": 285,
        "y": 477
      },
      {
        "x": 650,
        "y": 472
      },
      {
        "x": 925,
        "y": 642
      },
      {
        "x": 325,
        "y": 737
      },
      {
        "x": 650,
        "y": 747
      }
    ],
    "edges": [
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        0,
        3
      ],
      [
        0,
        4
      ],
      [
        0,
        5
      ]
    ],
    "floor": [
      [
        {
          "x": 270,
          "y": 300
        },
        {
          "x": 960,
          "y": 300
        },
        {
          "x": 1020,
          "y": 330
        },
        {
          "x": 1080,
          "y": 390
        },
        {
          "x": 1080,
          "y": 700
        },
        {
          "x": 1030,
          "y": 740
        },
        {
          "x": 1010,
          "y": 835
        },
        {
          "x": 190,
          "y": 835
        },
        {
          "x": 175,
          "y": 770
        },
        {
          "x": 120,
          "y": 730
        },
        {
          "x": 120,
          "y": 420
        },
        {
          "x": 180,
          "y": 360
        }
      ],
      [
        {
          "x": 203,
          "y": 361
        },
        {
          "x": 367,
          "y": 361
        },
        {
          "x": 367,
          "y": 449
        },
        {
          "x": 203,
          "y": 449
        }
      ],
      [
        {
          "x": 568,
          "y": 356
        },
        {
          "x": 732,
          "y": 356
        },
        {
          "x": 732,
          "y": 444
        },
        {
          "x": 568,
          "y": 444
        }
      ],
      [
        {
          "x": 843,
          "y": 526
        },
        {
          "x": 1007,
          "y": 526
        },
        {
          "x": 1007,
          "y": 614
        },
        {
          "x": 843,
          "y": 614
        }
      ],
      [
        {
          "x": 243,
          "y": 621
        },
        {
          "x": 407,
          "y": 621
        },
        {
          "x": 407,
          "y": 709
        },
        {
          "x": 243,
          "y": 709
        }
      ],
      [
        {
          "x": 568,
          "y": 631
        },
        {
          "x": 732,
          "y": 631
        },
        {
          "x": 732,
          "y": 719
        },
        {
          "x": 568,
          "y": 719
        }
      ]
    ],
    "furniture": [
      {
        "lesson": "statistics_module",
        "x": 173,
        "y": 251,
        "width": 224,
        "height": 208,
        "art": {
          "id": "repair_bench",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            2,
            627,
            622
          ],
          "sourceSize": [
            659,
            659
          ],
          "offset": [
            16,
            18
          ]
        },
        "object": {
          "id": "tool_socket",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            137,
            524,
            130,
            122
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            4,
            18
          ]
        },
        "surface": [
          0.5,
          0.325
        ]
      },
      {
        "lesson": "math_module_tools",
        "x": 538,
        "y": 246,
        "width": 224,
        "height": 208,
        "art": {
          "id": "measurement_table",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            633,
            1258,
            600,
            625
          ],
          "sourceSize": [
            657,
            657
          ],
          "offset": [
            28,
            16
          ]
        },
        "object": {
          "id": "gauge_base",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            400,
            386,
            131,
            109
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            5,
            17
          ]
        },
        "surface": [
          0.5,
          0.34
        ]
      },
      {
        "lesson": "string_character_pools",
        "x": 813,
        "y": 416,
        "width": 224,
        "height": 208,
        "art": {
          "id": "sorting_counter",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1239,
            618,
            611,
            547
          ],
          "sourceSize": [
            643,
            643
          ],
          "offset": [
            16,
            48
          ]
        },
        "object": {
          "id": "partition_bin",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            822,
            2,
            133,
            128
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            5,
            3
          ]
        },
        "surface": [
          0.5,
          0.28500000000000003
        ]
      },
      {
        "lesson": "random_range_contract",
        "x": 213,
        "y": 511,
        "width": 224,
        "height": 208,
        "art": {
          "id": "measurement_table",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            633,
            1258,
            600,
            625
          ],
          "sourceSize": [
            657,
            657
          ],
          "offset": [
            28,
            16
          ]
        },
        "object": {
          "id": "limit_face",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            272,
            499,
            127,
            130
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            11,
            7
          ]
        },
        "surface": [
          0.5,
          0.34
        ]
      },
      {
        "lesson": "shuffle_sample_contract",
        "x": 538,
        "y": 521,
        "width": 224,
        "height": 208,
        "art": {
          "id": "sorting_counter",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1239,
            618,
            611,
            547
          ],
          "sourceSize": [
            643,
            643
          ],
          "offset": [
            16,
            48
          ]
        },
        "object": {
          "id": "shallow_tray",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            138,
            140,
            113
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            2,
            23
          ]
        },
        "surface": [
          0.5,
          0.28500000000000003
        ]
      }
    ]
  },
  "module_workspace_labs": {
    "art": "/assets/shared/room-workshop.webp",
    "overlay": "",
    "start": {
      "x": 600,
      "y": 815
    },
    "points": {
      "local_module_imports": {
        "x": 270,
        "y": 472
      },
      "os_workspace_lab": {
        "x": 900,
        "y": 472
      }
    },
    "anchors": {
      "local_module_imports": {
        "x": 270,
        "y": 316
      },
      "os_workspace_lab": {
        "x": 900,
        "y": 299
      }
    },
    "nodes": [
      {
        "x": 600,
        "y": 815
      },
      {
        "x": 270,
        "y": 472
      },
      {
        "x": 900,
        "y": 472
      }
    ],
    "edges": [
      [
        0,
        1
      ],
      [
        0,
        2
      ]
    ],
    "floor": [
      [
        {
          "x": 125,
          "y": 300
        },
        {
          "x": 1075,
          "y": 300
        },
        {
          "x": 1075,
          "y": 840
        },
        {
          "x": 125,
          "y": 840
        }
      ],
      [
        {
          "x": 188,
          "y": 356
        },
        {
          "x": 352,
          "y": 356
        },
        {
          "x": 352,
          "y": 444
        },
        {
          "x": 188,
          "y": 444
        }
      ],
      [
        {
          "x": 818,
          "y": 356
        },
        {
          "x": 982,
          "y": 356
        },
        {
          "x": 982,
          "y": 444
        },
        {
          "x": 818,
          "y": 444
        }
      ]
    ],
    "furniture": [
      {
        "lesson": "local_module_imports",
        "x": 158,
        "y": 246,
        "width": 224,
        "height": 208,
        "art": {
          "id": "folding_table",
          "url": "/assets/shared/furniture-02.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            2,
            608,
            591
          ],
          "sourceSize": [
            640,
            640
          ],
          "offset": [
            16,
            24
          ]
        },
        "object": {
          "id": "cargo_rack",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            427,
            2,
            136,
            137
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            3,
            3
          ]
        },
        "surface": [
          0.5,
          0.335
        ]
      },
      {
        "lesson": "os_workspace_lab",
        "x": 788,
        "y": 246,
        "width": 224,
        "height": 208,
        "art": {
          "id": "archive_cabinet",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1263,
            2,
            609,
            612
          ],
          "sourceSize": [
            644,
            644
          ],
          "offset": [
            17,
            16
          ]
        },
        "object": {
          "id": "query_cabinet",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1095,
            139,
            116,
            118
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            15,
            14
          ]
        },
        "surface": [
          0.5,
          0.255
        ]
      }
    ]
  },
  "runtime_generation_labs": {
    "art": "/assets/shared/room-outdoor.webp",
    "overlay": "",
    "start": {
      "x": 600,
      "y": 815
    },
    "points": {
      "sys_process_lab": {
        "x": 235,
        "y": 562
      },
      "random_generation_lab": {
        "x": 590,
        "y": 467
      }
    },
    "anchors": {
      "sys_process_lab": {
        "x": 235,
        "y": 406
      },
      "random_generation_lab": {
        "x": 590,
        "y": 305
      }
    },
    "nodes": [
      {
        "x": 600,
        "y": 815
      },
      {
        "x": 235,
        "y": 562
      },
      {
        "x": 590,
        "y": 467
      }
    ],
    "edges": [
      [
        0,
        1
      ],
      [
        0,
        2
      ]
    ],
    "floor": [
      [
        {
          "x": 120,
          "y": 300
        },
        {
          "x": 1080,
          "y": 300
        },
        {
          "x": 1080,
          "y": 730
        },
        {
          "x": 1020,
          "y": 760
        },
        {
          "x": 910,
          "y": 835
        },
        {
          "x": 200,
          "y": 835
        },
        {
          "x": 170,
          "y": 790
        },
        {
          "x": 120,
          "y": 780
        }
      ],
      [
        {
          "x": 153,
          "y": 446
        },
        {
          "x": 317,
          "y": 446
        },
        {
          "x": 317,
          "y": 534
        },
        {
          "x": 153,
          "y": 534
        }
      ],
      [
        {
          "x": 508,
          "y": 351
        },
        {
          "x": 672,
          "y": 351
        },
        {
          "x": 672,
          "y": 439
        },
        {
          "x": 508,
          "y": 439
        }
      ]
    ],
    "furniture": [
      {
        "lesson": "sys_process_lab",
        "x": 123,
        "y": 336,
        "width": 224,
        "height": 208,
        "art": {
          "id": "folding_table",
          "url": "/assets/shared/furniture-02.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            2,
            608,
            591
          ],
          "sourceSize": [
            640,
            640
          ],
          "offset": [
            16,
            24
          ]
        },
        "object": {
          "id": "document_stand",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1216,
            2,
            129,
            116
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            3,
            14
          ]
        },
        "surface": [
          0.5,
          0.335
        ]
      },
      {
        "lesson": "random_generation_lab",
        "x": 478,
        "y": 241,
        "width": 224,
        "height": 208,
        "art": {
          "id": "lab_table",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            618,
            628,
            617,
            626
          ],
          "sourceSize": [
            658,
            658
          ],
          "offset": [
            20,
            16
          ]
        },
        "object": {
          "id": "seed_socket",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            142,
            255,
            136,
            127
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            4,
            10
          ]
        },
        "surface": [
          0.5,
          0.31
        ]
      }
    ]
  },
  "comprehension_transformations": {
    "art": "/assets/shared/room-workshop.webp",
    "overlay": "",
    "start": {
      "x": 600,
      "y": 815
    },
    "points": {
      "combined_comprehension": {
        "x": 270,
        "y": 512
      },
      "comprehension_record_shapes": {
        "x": 840,
        "y": 487
      },
      "nested_unpack_powers": {
        "x": 330,
        "y": 732
      },
      "lambda_multiple_arguments": {
        "x": 890,
        "y": 737
      },
      "function_objects": {
        "x": 890,
        "y": 737
      },
      "closure_factories": {
        "x": 585,
        "y": 592
      },
      "decorator_manual_syntax": {
        "x": 270,
        "y": 512
      },
      "decorator_order": {
        "x": 840,
        "y": 487
      },
      "decorator_forward_arguments": {
        "x": 330,
        "y": 732
      }
    },
    "anchors": {
      "combined_comprehension": {
        "x": 270,
        "y": 356
      },
      "comprehension_record_shapes": {
        "x": 840,
        "y": 329
      },
      "nested_unpack_powers": {
        "x": 330,
        "y": 557
      },
      "lambda_multiple_arguments": {
        "x": 890,
        "y": 582
      },
      "function_objects": {
        "x": 890,
        "y": 582
      },
      "closure_factories": {
        "x": 585,
        "y": 419
      },
      "decorator_manual_syntax": {
        "x": 270,
        "y": 356
      },
      "decorator_order": {
        "x": 840,
        "y": 329
      },
      "decorator_forward_arguments": {
        "x": 330,
        "y": 557
      }
    },
    "nodes": [
      {
        "x": 600,
        "y": 815
      },
      {
        "x": 270,
        "y": 512
      },
      {
        "x": 840,
        "y": 487
      },
      {
        "x": 330,
        "y": 732
      },
      {
        "x": 890,
        "y": 737
      },
      {
        "x": 890,
        "y": 737
      },
      {
        "x": 585,
        "y": 592
      },
      {
        "x": 270,
        "y": 512
      },
      {
        "x": 840,
        "y": 487
      },
      {
        "x": 330,
        "y": 732
      }
    ],
    "edges": [
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        0,
        3
      ],
      [
        0,
        4
      ],
      [
        0,
        5
      ],
      [
        0,
        6
      ],
      [
        0,
        7
      ],
      [
        0,
        8
      ],
      [
        0,
        9
      ]
    ],
    "floor": [
      [
        {
          "x": 125,
          "y": 300
        },
        {
          "x": 1075,
          "y": 300
        },
        {
          "x": 1075,
          "y": 840
        },
        {
          "x": 125,
          "y": 840
        }
      ],
      [
        {
          "x": 188,
          "y": 396
        },
        {
          "x": 352,
          "y": 396
        },
        {
          "x": 352,
          "y": 484
        },
        {
          "x": 188,
          "y": 484
        }
      ],
      [
        {
          "x": 758,
          "y": 371
        },
        {
          "x": 922,
          "y": 371
        },
        {
          "x": 922,
          "y": 459
        },
        {
          "x": 758,
          "y": 459
        }
      ],
      [
        {
          "x": 248,
          "y": 616
        },
        {
          "x": 412,
          "y": 616
        },
        {
          "x": 412,
          "y": 704
        },
        {
          "x": 248,
          "y": 704
        }
      ],
      [
        {
          "x": 808,
          "y": 621
        },
        {
          "x": 972,
          "y": 621
        },
        {
          "x": 972,
          "y": 709
        },
        {
          "x": 808,
          "y": 709
        }
      ],
      [
        {
          "x": 503,
          "y": 476
        },
        {
          "x": 667,
          "y": 476
        },
        {
          "x": 667,
          "y": 564
        },
        {
          "x": 503,
          "y": 564
        }
      ]
    ],
    "furniture": [
      {
        "lesson": "combined_comprehension",
        "x": 158,
        "y": 286,
        "width": 224,
        "height": 208,
        "art": {
          "id": "folding_table",
          "url": "/assets/shared/furniture-02.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            2,
            608,
            591
          ],
          "sourceSize": [
            640,
            640
          ],
          "offset": [
            16,
            24
          ]
        },
        "object": {
          "id": "shallow_tray",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            138,
            140,
            113
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            2,
            23
          ]
        },
        "surface": [
          0.5,
          0.335
        ],
        "slot": 0
      },
      {
        "lesson": "comprehension_record_shapes",
        "x": 728,
        "y": 261,
        "width": 224,
        "height": 208,
        "art": {
          "id": "repair_bench",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            2,
            627,
            622
          ],
          "sourceSize": [
            659,
            659
          ],
          "offset": [
            16,
            18
          ]
        },
        "object": {
          "id": "mold_frame",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            567,
            2,
            136,
            121
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            4,
            17
          ]
        },
        "surface": [
          0.5,
          0.325
        ],
        "slot": 1
      },
      {
        "lesson": "nested_unpack_powers",
        "x": 218,
        "y": 506,
        "width": 224,
        "height": 208,
        "art": {
          "id": "open_shelf",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            1259,
            627,
            608
          ],
          "sourceSize": [
            659,
            659
          ],
          "offset": [
            16,
            25
          ]
        },
        "object": {
          "id": "stair_base",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            959,
            2,
            133,
            127
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            8,
            5
          ]
        },
        "surface": [
          0.5,
          0.245
        ],
        "slot": 2
      },
      {
        "lesson": "lambda_multiple_arguments",
        "x": 778,
        "y": 511,
        "width": 224,
        "height": 208,
        "art": {
          "id": "writing_desk",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1239,
            1169,
            610,
            588
          ],
          "sourceSize": [
            642,
            642
          ],
          "offset": [
            16,
            27
          ]
        },
        "object": {
          "id": "pin_socket",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            567,
            127,
            134,
            135
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            6,
            5
          ]
        },
        "surface": [
          0.5,
          0.34
        ],
        "slot": 3
      },
      {
        "lesson": "function_objects",
        "x": 778,
        "y": 511,
        "width": 224,
        "height": 208,
        "art": {
          "id": "writing_desk",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1239,
            1169,
            610,
            588
          ],
          "sourceSize": [
            642,
            642
          ],
          "offset": [
            16,
            27
          ]
        },
        "object": {
          "id": "through_socket",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            705,
            142,
            112,
            120
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            17,
            20
          ]
        },
        "surface": [
          0.5,
          0.34
        ],
        "slot": 3
      },
      {
        "lesson": "closure_factories",
        "x": 473,
        "y": 366,
        "width": 224,
        "height": 208,
        "art": {
          "id": "archive_cabinet",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1263,
            2,
            609,
            612
          ],
          "sourceSize": [
            644,
            644
          ],
          "offset": [
            17,
            16
          ]
        },
        "object": {
          "id": "memory_slot",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1348,
            134,
            124,
            118
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            13,
            3
          ]
        },
        "surface": [
          0.5,
          0.255
        ],
        "slot": 4
      },
      {
        "lesson": "decorator_manual_syntax",
        "x": 158,
        "y": 286,
        "width": 224,
        "height": 208,
        "art": {
          "id": "folding_table",
          "url": "/assets/shared/furniture-02.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            2,
            608,
            591
          ],
          "sourceSize": [
            640,
            640
          ],
          "offset": [
            16,
            24
          ]
        },
        "object": {
          "id": "sequence_rack",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1612,
            2,
            128,
            108
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            11,
            15
          ]
        },
        "surface": [
          0.5,
          0.335
        ],
        "slot": 0
      },
      {
        "lesson": "decorator_order",
        "x": 728,
        "y": 261,
        "width": 224,
        "height": 208,
        "art": {
          "id": "repair_bench",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            2,
            627,
            622
          ],
          "sourceSize": [
            659,
            659
          ],
          "offset": [
            16,
            18
          ]
        },
        "object": {
          "id": "sequence_rack",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1612,
            2,
            128,
            108
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            11,
            15
          ]
        },
        "surface": [
          0.5,
          0.325
        ],
        "slot": 1
      },
      {
        "lesson": "decorator_forward_arguments",
        "x": 218,
        "y": 506,
        "width": 224,
        "height": 208,
        "art": {
          "id": "open_shelf",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            1259,
            627,
            608
          ],
          "sourceSize": [
            659,
            659
          ],
          "offset": [
            16,
            25
          ]
        },
        "object": {
          "id": "through_socket",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            705,
            142,
            112,
            120
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            17,
            20
          ]
        },
        "surface": [
          0.5,
          0.245
        ],
        "slot": 2
      }
    ],
    "landmarks": [
      {
        "label": "岸站工具库",
        "x": 600,
        "y": 249,
        "width": 110,
        "art": {
          "id": "open_case",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            147,
            2,
            133,
            140
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            6,
            3
          ]
        }
      }
    ]
  },
  "higher_order_functions": {
    "art": "/assets/shared/room-workshop.webp",
    "overlay": "",
    "start": {
      "x": 600,
      "y": 815
    },
    "points": {
      "combined_comprehension": {
        "x": 270,
        "y": 512
      },
      "comprehension_record_shapes": {
        "x": 840,
        "y": 487
      },
      "nested_unpack_powers": {
        "x": 330,
        "y": 732
      },
      "lambda_multiple_arguments": {
        "x": 890,
        "y": 737
      },
      "function_objects": {
        "x": 890,
        "y": 737
      },
      "closure_factories": {
        "x": 585,
        "y": 592
      },
      "decorator_manual_syntax": {
        "x": 270,
        "y": 512
      },
      "decorator_order": {
        "x": 840,
        "y": 487
      },
      "decorator_forward_arguments": {
        "x": 330,
        "y": 732
      }
    },
    "anchors": {
      "combined_comprehension": {
        "x": 270,
        "y": 356
      },
      "comprehension_record_shapes": {
        "x": 840,
        "y": 329
      },
      "nested_unpack_powers": {
        "x": 330,
        "y": 557
      },
      "lambda_multiple_arguments": {
        "x": 890,
        "y": 582
      },
      "function_objects": {
        "x": 890,
        "y": 582
      },
      "closure_factories": {
        "x": 585,
        "y": 419
      },
      "decorator_manual_syntax": {
        "x": 270,
        "y": 356
      },
      "decorator_order": {
        "x": 840,
        "y": 329
      },
      "decorator_forward_arguments": {
        "x": 330,
        "y": 557
      }
    },
    "nodes": [
      {
        "x": 600,
        "y": 815
      },
      {
        "x": 270,
        "y": 512
      },
      {
        "x": 840,
        "y": 487
      },
      {
        "x": 330,
        "y": 732
      },
      {
        "x": 890,
        "y": 737
      },
      {
        "x": 890,
        "y": 737
      },
      {
        "x": 585,
        "y": 592
      },
      {
        "x": 270,
        "y": 512
      },
      {
        "x": 840,
        "y": 487
      },
      {
        "x": 330,
        "y": 732
      }
    ],
    "edges": [
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        0,
        3
      ],
      [
        0,
        4
      ],
      [
        0,
        5
      ],
      [
        0,
        6
      ],
      [
        0,
        7
      ],
      [
        0,
        8
      ],
      [
        0,
        9
      ]
    ],
    "floor": [
      [
        {
          "x": 125,
          "y": 300
        },
        {
          "x": 1075,
          "y": 300
        },
        {
          "x": 1075,
          "y": 840
        },
        {
          "x": 125,
          "y": 840
        }
      ],
      [
        {
          "x": 188,
          "y": 396
        },
        {
          "x": 352,
          "y": 396
        },
        {
          "x": 352,
          "y": 484
        },
        {
          "x": 188,
          "y": 484
        }
      ],
      [
        {
          "x": 758,
          "y": 371
        },
        {
          "x": 922,
          "y": 371
        },
        {
          "x": 922,
          "y": 459
        },
        {
          "x": 758,
          "y": 459
        }
      ],
      [
        {
          "x": 248,
          "y": 616
        },
        {
          "x": 412,
          "y": 616
        },
        {
          "x": 412,
          "y": 704
        },
        {
          "x": 248,
          "y": 704
        }
      ],
      [
        {
          "x": 808,
          "y": 621
        },
        {
          "x": 972,
          "y": 621
        },
        {
          "x": 972,
          "y": 709
        },
        {
          "x": 808,
          "y": 709
        }
      ],
      [
        {
          "x": 503,
          "y": 476
        },
        {
          "x": 667,
          "y": 476
        },
        {
          "x": 667,
          "y": 564
        },
        {
          "x": 503,
          "y": 564
        }
      ]
    ],
    "furniture": [
      {
        "lesson": "combined_comprehension",
        "x": 158,
        "y": 286,
        "width": 224,
        "height": 208,
        "art": {
          "id": "folding_table",
          "url": "/assets/shared/furniture-02.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            2,
            608,
            591
          ],
          "sourceSize": [
            640,
            640
          ],
          "offset": [
            16,
            24
          ]
        },
        "object": {
          "id": "shallow_tray",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            138,
            140,
            113
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            2,
            23
          ]
        },
        "surface": [
          0.5,
          0.335
        ],
        "slot": 0
      },
      {
        "lesson": "comprehension_record_shapes",
        "x": 728,
        "y": 261,
        "width": 224,
        "height": 208,
        "art": {
          "id": "repair_bench",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            2,
            627,
            622
          ],
          "sourceSize": [
            659,
            659
          ],
          "offset": [
            16,
            18
          ]
        },
        "object": {
          "id": "mold_frame",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            567,
            2,
            136,
            121
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            4,
            17
          ]
        },
        "surface": [
          0.5,
          0.325
        ],
        "slot": 1
      },
      {
        "lesson": "nested_unpack_powers",
        "x": 218,
        "y": 506,
        "width": 224,
        "height": 208,
        "art": {
          "id": "open_shelf",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            1259,
            627,
            608
          ],
          "sourceSize": [
            659,
            659
          ],
          "offset": [
            16,
            25
          ]
        },
        "object": {
          "id": "stair_base",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            959,
            2,
            133,
            127
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            8,
            5
          ]
        },
        "surface": [
          0.5,
          0.245
        ],
        "slot": 2
      },
      {
        "lesson": "lambda_multiple_arguments",
        "x": 778,
        "y": 511,
        "width": 224,
        "height": 208,
        "art": {
          "id": "writing_desk",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1239,
            1169,
            610,
            588
          ],
          "sourceSize": [
            642,
            642
          ],
          "offset": [
            16,
            27
          ]
        },
        "object": {
          "id": "pin_socket",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            567,
            127,
            134,
            135
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            6,
            5
          ]
        },
        "surface": [
          0.5,
          0.34
        ],
        "slot": 3
      },
      {
        "lesson": "function_objects",
        "x": 778,
        "y": 511,
        "width": 224,
        "height": 208,
        "art": {
          "id": "writing_desk",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1239,
            1169,
            610,
            588
          ],
          "sourceSize": [
            642,
            642
          ],
          "offset": [
            16,
            27
          ]
        },
        "object": {
          "id": "through_socket",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            705,
            142,
            112,
            120
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            17,
            20
          ]
        },
        "surface": [
          0.5,
          0.34
        ],
        "slot": 3
      },
      {
        "lesson": "closure_factories",
        "x": 473,
        "y": 366,
        "width": 224,
        "height": 208,
        "art": {
          "id": "archive_cabinet",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1263,
            2,
            609,
            612
          ],
          "sourceSize": [
            644,
            644
          ],
          "offset": [
            17,
            16
          ]
        },
        "object": {
          "id": "memory_slot",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1348,
            134,
            124,
            118
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            13,
            3
          ]
        },
        "surface": [
          0.5,
          0.255
        ],
        "slot": 4
      },
      {
        "lesson": "decorator_manual_syntax",
        "x": 158,
        "y": 286,
        "width": 224,
        "height": 208,
        "art": {
          "id": "folding_table",
          "url": "/assets/shared/furniture-02.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            2,
            608,
            591
          ],
          "sourceSize": [
            640,
            640
          ],
          "offset": [
            16,
            24
          ]
        },
        "object": {
          "id": "sequence_rack",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1612,
            2,
            128,
            108
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            11,
            15
          ]
        },
        "surface": [
          0.5,
          0.335
        ],
        "slot": 0
      },
      {
        "lesson": "decorator_order",
        "x": 728,
        "y": 261,
        "width": 224,
        "height": 208,
        "art": {
          "id": "repair_bench",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            2,
            627,
            622
          ],
          "sourceSize": [
            659,
            659
          ],
          "offset": [
            16,
            18
          ]
        },
        "object": {
          "id": "sequence_rack",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1612,
            2,
            128,
            108
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            11,
            15
          ]
        },
        "surface": [
          0.5,
          0.325
        ],
        "slot": 1
      },
      {
        "lesson": "decorator_forward_arguments",
        "x": 218,
        "y": 506,
        "width": 224,
        "height": 208,
        "art": {
          "id": "open_shelf",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            1259,
            627,
            608
          ],
          "sourceSize": [
            659,
            659
          ],
          "offset": [
            16,
            25
          ]
        },
        "object": {
          "id": "through_socket",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            705,
            142,
            112,
            120
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            17,
            20
          ]
        },
        "surface": [
          0.5,
          0.245
        ],
        "slot": 2
      }
    ],
    "landmarks": [
      {
        "label": "岸站工具库",
        "x": 600,
        "y": 249,
        "width": 110,
        "art": {
          "id": "open_case",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            147,
            2,
            133,
            140
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            6,
            3
          ]
        }
      }
    ]
  },
  "functional_pipelines": {
    "art": "/assets/shared/room-stream.webp",
    "overlay": "",
    "start": {
      "x": 600,
      "y": 815
    },
    "points": {
      "map_iterators": {
        "x": 235,
        "y": 562
      },
      "filter_predicates": {
        "x": 590,
        "y": 467
      },
      "reduce_accumulator": {
        "x": 935,
        "y": 547
      },
      "functional_pipeline": {
        "x": 435,
        "y": 747
      },
      "group_and_rank_records": {
        "x": 825,
        "y": 757
      }
    },
    "anchors": {
      "map_iterators": {
        "x": 235,
        "y": 404
      },
      "filter_predicates": {
        "x": 590,
        "y": 300
      },
      "reduce_accumulator": {
        "x": 935,
        "y": 392
      },
      "functional_pipeline": {
        "x": 435,
        "y": 591
      },
      "group_and_rank_records": {
        "x": 825,
        "y": 592
      }
    },
    "nodes": [
      {
        "x": 600,
        "y": 815
      },
      {
        "x": 235,
        "y": 562
      },
      {
        "x": 590,
        "y": 467
      },
      {
        "x": 935,
        "y": 547
      },
      {
        "x": 435,
        "y": 747
      },
      {
        "x": 825,
        "y": 757
      }
    ],
    "edges": [
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        0,
        3
      ],
      [
        0,
        4
      ],
      [
        0,
        5
      ]
    ],
    "floor": [
      [
        {
          "x": 120,
          "y": 300
        },
        {
          "x": 1000,
          "y": 300
        },
        {
          "x": 1080,
          "y": 360
        },
        {
          "x": 1080,
          "y": 690
        },
        {
          "x": 1020,
          "y": 740
        },
        {
          "x": 940,
          "y": 790
        },
        {
          "x": 860,
          "y": 835
        },
        {
          "x": 370,
          "y": 835
        },
        {
          "x": 300,
          "y": 795
        },
        {
          "x": 245,
          "y": 770
        },
        {
          "x": 220,
          "y": 745
        },
        {
          "x": 200,
          "y": 720
        },
        {
          "x": 180,
          "y": 680
        },
        {
          "x": 120,
          "y": 640
        }
      ],
      [
        {
          "x": 153,
          "y": 446
        },
        {
          "x": 317,
          "y": 446
        },
        {
          "x": 317,
          "y": 534
        },
        {
          "x": 153,
          "y": 534
        }
      ],
      [
        {
          "x": 508,
          "y": 351
        },
        {
          "x": 672,
          "y": 351
        },
        {
          "x": 672,
          "y": 439
        },
        {
          "x": 508,
          "y": 439
        }
      ],
      [
        {
          "x": 853,
          "y": 431
        },
        {
          "x": 1017,
          "y": 431
        },
        {
          "x": 1017,
          "y": 519
        },
        {
          "x": 853,
          "y": 519
        }
      ],
      [
        {
          "x": 353,
          "y": 631
        },
        {
          "x": 517,
          "y": 631
        },
        {
          "x": 517,
          "y": 719
        },
        {
          "x": 353,
          "y": 719
        }
      ],
      [
        {
          "x": 743,
          "y": 641
        },
        {
          "x": 907,
          "y": 641
        },
        {
          "x": 907,
          "y": 729
        },
        {
          "x": 743,
          "y": 729
        }
      ]
    ],
    "furniture": [
      {
        "lesson": "map_iterators",
        "x": 123,
        "y": 336,
        "width": 224,
        "height": 208,
        "art": {
          "id": "repair_bench",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            2,
            627,
            622
          ],
          "sourceSize": [
            659,
            659
          ],
          "offset": [
            16,
            18
          ]
        },
        "object": {
          "id": "roller_frame",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1869,
            2,
            123,
            121
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            8,
            7
          ]
        },
        "surface": [
          0.5,
          0.325
        ]
      },
      {
        "lesson": "filter_predicates",
        "x": 478,
        "y": 241,
        "width": 224,
        "height": 208,
        "art": {
          "id": "sorting_counter",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1239,
            618,
            611,
            547
          ],
          "sourceSize": [
            643,
            643
          ],
          "offset": [
            16,
            48
          ]
        },
        "object": {
          "id": "partition_bin",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            822,
            2,
            133,
            128
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            5,
            3
          ]
        },
        "surface": [
          0.5,
          0.28500000000000003
        ]
      },
      {
        "lesson": "reduce_accumulator",
        "x": 823,
        "y": 321,
        "width": 224,
        "height": 208,
        "art": {
          "id": "measurement_table",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            633,
            1258,
            600,
            625
          ],
          "sourceSize": [
            657,
            657
          ],
          "offset": [
            28,
            16
          ]
        },
        "object": {
          "id": "scale_base",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1480,
            2,
            128,
            119
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            7,
            16
          ]
        },
        "surface": [
          0.5,
          0.34
        ]
      },
      {
        "lesson": "functional_pipeline",
        "x": 323,
        "y": 521,
        "width": 224,
        "height": 208,
        "art": {
          "id": "folding_table",
          "url": "/assets/shared/furniture-02.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            2,
            608,
            591
          ],
          "sourceSize": [
            640,
            640
          ],
          "offset": [
            16,
            24
          ]
        },
        "object": {
          "id": "sequence_rack",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1612,
            2,
            128,
            108
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            11,
            15
          ]
        },
        "surface": [
          0.5,
          0.335
        ]
      },
      {
        "lesson": "group_and_rank_records",
        "x": 713,
        "y": 531,
        "width": 224,
        "height": 208,
        "art": {
          "id": "narrow_console",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            633,
            2,
            626,
            608
          ],
          "sourceSize": [
            658,
            658
          ],
          "offset": [
            16,
            25
          ]
        },
        "object": {
          "id": "sequence_rack",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1612,
            2,
            128,
            108
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            11,
            15
          ]
        },
        "surface": [
          0.5,
          0.29500000000000004
        ]
      }
    ]
  },
  "error_diagnosis": {
    "art": "/assets/shared/room-repair.webp",
    "overlay": "",
    "start": {
      "x": 600,
      "y": 815
    },
    "points": {
      "repair_syntax_names": {
        "x": 270,
        "y": 472
      },
      "repair_lookup_errors": {
        "x": 900,
        "y": 472
      },
      "repair_value_errors": {
        "x": 275,
        "y": 732
      },
      "repair_import_errors": {
        "x": 900,
        "y": 732
      }
    },
    "anchors": {
      "repair_syntax_names": {
        "x": 270,
        "y": 314
      },
      "repair_lookup_errors": {
        "x": 900,
        "y": 299
      },
      "repair_value_errors": {
        "x": 275,
        "y": 565
      },
      "repair_import_errors": {
        "x": 900,
        "y": 574
      }
    },
    "nodes": [
      {
        "x": 600,
        "y": 815
      },
      {
        "x": 270,
        "y": 472
      },
      {
        "x": 900,
        "y": 472
      },
      {
        "x": 275,
        "y": 732
      },
      {
        "x": 900,
        "y": 732
      }
    ],
    "edges": [
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        0,
        3
      ],
      [
        0,
        4
      ]
    ],
    "floor": [
      [
        {
          "x": 125,
          "y": 300
        },
        {
          "x": 1075,
          "y": 300
        },
        {
          "x": 1075,
          "y": 840
        },
        {
          "x": 125,
          "y": 840
        }
      ],
      [
        {
          "x": 188,
          "y": 356
        },
        {
          "x": 352,
          "y": 356
        },
        {
          "x": 352,
          "y": 444
        },
        {
          "x": 188,
          "y": 444
        }
      ],
      [
        {
          "x": 818,
          "y": 356
        },
        {
          "x": 982,
          "y": 356
        },
        {
          "x": 982,
          "y": 444
        },
        {
          "x": 818,
          "y": 444
        }
      ],
      [
        {
          "x": 193,
          "y": 616
        },
        {
          "x": 357,
          "y": 616
        },
        {
          "x": 357,
          "y": 704
        },
        {
          "x": 193,
          "y": 704
        }
      ],
      [
        {
          "x": 818,
          "y": 616
        },
        {
          "x": 982,
          "y": 616
        },
        {
          "x": 982,
          "y": 704
        },
        {
          "x": 818,
          "y": 704
        }
      ]
    ],
    "furniture": [
      {
        "lesson": "repair_syntax_names",
        "x": 158,
        "y": 246,
        "width": 224,
        "height": 208,
        "art": {
          "id": "repair_bench",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            2,
            627,
            622
          ],
          "sourceSize": [
            659,
            659
          ],
          "offset": [
            16,
            18
          ]
        },
        "object": {
          "id": "link_bracket",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            284,
            125,
            132,
            137
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            5,
            3
          ]
        },
        "surface": [
          0.5,
          0.325
        ]
      },
      {
        "lesson": "repair_lookup_errors",
        "x": 788,
        "y": 246,
        "width": 224,
        "height": 208,
        "art": {
          "id": "archive_cabinet",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1263,
            2,
            609,
            612
          ],
          "sourceSize": [
            644,
            644
          ],
          "offset": [
            17,
            16
          ]
        },
        "object": {
          "id": "open_case",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            147,
            2,
            133,
            140
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            6,
            3
          ]
        },
        "surface": [
          0.5,
          0.255
        ]
      },
      {
        "lesson": "repair_value_errors",
        "x": 163,
        "y": 506,
        "width": 224,
        "height": 208,
        "art": {
          "id": "sorting_counter",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1239,
            618,
            611,
            547
          ],
          "sourceSize": [
            643,
            643
          ],
          "offset": [
            16,
            48
          ]
        },
        "object": {
          "id": "shallow_tray",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            138,
            140,
            113
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            2,
            23
          ]
        },
        "surface": [
          0.5,
          0.28500000000000003
        ]
      },
      {
        "lesson": "repair_import_errors",
        "x": 788,
        "y": 506,
        "width": 224,
        "height": 208,
        "art": {
          "id": "repair_bench",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            2,
            627,
            622
          ],
          "sourceSize": [
            659,
            659
          ],
          "offset": [
            16,
            18
          ]
        },
        "object": {
          "id": "pin_socket",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            567,
            127,
            134,
            135
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            6,
            5
          ]
        },
        "surface": [
          0.5,
          0.325
        ]
      }
    ]
  },
  "time_workbench": {
    "art": "/assets/shared/room-measurement.webp",
    "overlay": "",
    "start": {
      "x": 600,
      "y": 815
    },
    "points": {
      "clock_components": {
        "x": 285,
        "y": 477
      },
      "parse_schedule": {
        "x": 650,
        "y": 472
      },
      "date_time_parts": {
        "x": 925,
        "y": 642
      },
      "duration_arithmetic": {
        "x": 325,
        "y": 737
      }
    },
    "anchors": {
      "clock_components": {
        "x": 285,
        "y": 322
      },
      "parse_schedule": {
        "x": 650,
        "y": 313
      },
      "date_time_parts": {
        "x": 925,
        "y": 475
      },
      "duration_arithmetic": {
        "x": 325,
        "y": 572
      }
    },
    "nodes": [
      {
        "x": 600,
        "y": 815
      },
      {
        "x": 285,
        "y": 477
      },
      {
        "x": 650,
        "y": 472
      },
      {
        "x": 925,
        "y": 642
      },
      {
        "x": 325,
        "y": 737
      }
    ],
    "edges": [
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        0,
        3
      ],
      [
        0,
        4
      ]
    ],
    "floor": [
      [
        {
          "x": 270,
          "y": 300
        },
        {
          "x": 960,
          "y": 300
        },
        {
          "x": 1020,
          "y": 330
        },
        {
          "x": 1080,
          "y": 390
        },
        {
          "x": 1080,
          "y": 700
        },
        {
          "x": 1030,
          "y": 740
        },
        {
          "x": 1010,
          "y": 835
        },
        {
          "x": 190,
          "y": 835
        },
        {
          "x": 175,
          "y": 770
        },
        {
          "x": 120,
          "y": 730
        },
        {
          "x": 120,
          "y": 420
        },
        {
          "x": 180,
          "y": 360
        }
      ],
      [
        {
          "x": 203,
          "y": 361
        },
        {
          "x": 367,
          "y": 361
        },
        {
          "x": 367,
          "y": 449
        },
        {
          "x": 203,
          "y": 449
        }
      ],
      [
        {
          "x": 568,
          "y": 356
        },
        {
          "x": 732,
          "y": 356
        },
        {
          "x": 732,
          "y": 444
        },
        {
          "x": 568,
          "y": 444
        }
      ],
      [
        {
          "x": 843,
          "y": 526
        },
        {
          "x": 1007,
          "y": 526
        },
        {
          "x": 1007,
          "y": 614
        },
        {
          "x": 843,
          "y": 614
        }
      ],
      [
        {
          "x": 243,
          "y": 621
        },
        {
          "x": 407,
          "y": 621
        },
        {
          "x": 407,
          "y": 709
        },
        {
          "x": 243,
          "y": 709
        }
      ]
    ],
    "furniture": [
      {
        "lesson": "clock_components",
        "x": 173,
        "y": 251,
        "width": 224,
        "height": 208,
        "art": {
          "id": "measurement_table",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            633,
            1258,
            600,
            625
          ],
          "sourceSize": [
            657,
            657
          ],
          "offset": [
            28,
            16
          ]
        },
        "object": {
          "id": "clock_face",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1216,
            122,
            128,
            126
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            10,
            7
          ]
        },
        "surface": [
          0.5,
          0.34
        ]
      },
      {
        "lesson": "parse_schedule",
        "x": 538,
        "y": 246,
        "width": 224,
        "height": 208,
        "art": {
          "id": "reading_lectern",
          "url": "/assets/shared/furniture-02.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            614,
            2,
            594,
            601
          ],
          "sourceSize": [
            633,
            633
          ],
          "offset": [
            19,
            16
          ]
        },
        "object": {
          "id": "document_stand",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1216,
            2,
            129,
            116
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            3,
            14
          ]
        },
        "surface": [
          0.5,
          0.32
        ]
      },
      {
        "lesson": "date_time_parts",
        "x": 813,
        "y": 416,
        "width": 224,
        "height": 208,
        "art": {
          "id": "sorting_counter",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1239,
            618,
            611,
            547
          ],
          "sourceSize": [
            643,
            643
          ],
          "offset": [
            16,
            48
          ]
        },
        "object": {
          "id": "partition_bin",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            822,
            2,
            133,
            128
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            5,
            3
          ]
        },
        "surface": [
          0.5,
          0.28500000000000003
        ]
      },
      {
        "lesson": "duration_arithmetic",
        "x": 213,
        "y": 511,
        "width": 224,
        "height": 208,
        "art": {
          "id": "narrow_console",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            633,
            2,
            626,
            608
          ],
          "sourceSize": [
            658,
            658
          ],
          "offset": [
            16,
            25
          ]
        },
        "object": {
          "id": "sequence_rack",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1612,
            2,
            128,
            108
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            11,
            15
          ]
        },
        "surface": [
          0.5,
          0.29500000000000004
        ]
      }
    ]
  },
  "exception_and_unpacking": {
    "art": "/assets/shared/room-repair.webp",
    "overlay": "",
    "start": {
      "x": 600,
      "y": 815
    },
    "points": {
      "exception_type_dispatch": {
        "x": 270,
        "y": 472
      },
      "exception_event_flow": {
        "x": 900,
        "y": 472
      },
      "starred_manifest": {
        "x": 275,
        "y": 732
      },
      "keyword_dispatch": {
        "x": 900,
        "y": 732
      }
    },
    "anchors": {
      "exception_type_dispatch": {
        "x": 270,
        "y": 299
      },
      "exception_event_flow": {
        "x": 900,
        "y": 307
      },
      "starred_manifest": {
        "x": 275,
        "y": 565
      },
      "keyword_dispatch": {
        "x": 900,
        "y": 574
      }
    },
    "nodes": [
      {
        "x": 600,
        "y": 815
      },
      {
        "x": 270,
        "y": 472
      },
      {
        "x": 900,
        "y": 472
      },
      {
        "x": 275,
        "y": 732
      },
      {
        "x": 900,
        "y": 732
      }
    ],
    "edges": [
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        0,
        3
      ],
      [
        0,
        4
      ]
    ],
    "floor": [
      [
        {
          "x": 125,
          "y": 300
        },
        {
          "x": 1075,
          "y": 300
        },
        {
          "x": 1075,
          "y": 840
        },
        {
          "x": 125,
          "y": 840
        }
      ],
      [
        {
          "x": 188,
          "y": 356
        },
        {
          "x": 352,
          "y": 356
        },
        {
          "x": 352,
          "y": 444
        },
        {
          "x": 188,
          "y": 444
        }
      ],
      [
        {
          "x": 818,
          "y": 356
        },
        {
          "x": 982,
          "y": 356
        },
        {
          "x": 982,
          "y": 444
        },
        {
          "x": 818,
          "y": 444
        }
      ],
      [
        {
          "x": 193,
          "y": 616
        },
        {
          "x": 357,
          "y": 616
        },
        {
          "x": 357,
          "y": 704
        },
        {
          "x": 193,
          "y": 704
        }
      ],
      [
        {
          "x": 818,
          "y": 616
        },
        {
          "x": 982,
          "y": 616
        },
        {
          "x": 982,
          "y": 704
        },
        {
          "x": 818,
          "y": 704
        }
      ]
    ],
    "furniture": [
      {
        "lesson": "exception_type_dispatch",
        "x": 158,
        "y": 246,
        "width": 224,
        "height": 208,
        "art": {
          "id": "archive_cabinet",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1263,
            2,
            609,
            612
          ],
          "sourceSize": [
            644,
            644
          ],
          "offset": [
            17,
            16
          ]
        },
        "object": {
          "id": "query_cabinet",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1095,
            139,
            116,
            118
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            15,
            14
          ]
        },
        "surface": [
          0.5,
          0.255
        ]
      },
      {
        "lesson": "exception_event_flow",
        "x": 788,
        "y": 246,
        "width": 224,
        "height": 208,
        "art": {
          "id": "narrow_console",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            633,
            2,
            626,
            608
          ],
          "sourceSize": [
            658,
            658
          ],
          "offset": [
            16,
            25
          ]
        },
        "object": {
          "id": "sequence_rack",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1612,
            2,
            128,
            108
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            11,
            15
          ]
        },
        "surface": [
          0.5,
          0.29500000000000004
        ]
      },
      {
        "lesson": "starred_manifest",
        "x": 163,
        "y": 506,
        "width": 224,
        "height": 208,
        "art": {
          "id": "sorting_counter",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1239,
            618,
            611,
            547
          ],
          "sourceSize": [
            643,
            643
          ],
          "offset": [
            16,
            48
          ]
        },
        "object": {
          "id": "open_case",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            147,
            2,
            133,
            140
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            6,
            3
          ]
        },
        "surface": [
          0.5,
          0.28500000000000003
        ]
      },
      {
        "lesson": "keyword_dispatch",
        "x": 788,
        "y": 506,
        "width": 224,
        "height": 208,
        "art": {
          "id": "repair_bench",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            2,
            627,
            622
          ],
          "sourceSize": [
            659,
            659
          ],
          "offset": [
            16,
            18
          ]
        },
        "object": {
          "id": "document_stand",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1216,
            2,
            129,
            116
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            3,
            14
          ]
        },
        "surface": [
          0.5,
          0.325
        ]
      }
    ]
  },
  "regex_fieldwork": {
    "art": "/assets/shared/room-stream.webp",
    "overlay": "",
    "start": {
      "x": 600,
      "y": 815
    },
    "points": {
      "regex_signal_locations": {
        "x": 235,
        "y": 562
      },
      "regex_pattern_boundaries": {
        "x": 590,
        "y": 467
      },
      "regex_distance_report": {
        "x": 935,
        "y": 547
      },
      "regex_cleanup_frequency": {
        "x": 435,
        "y": 747
      }
    },
    "anchors": {
      "regex_signal_locations": {
        "x": 235,
        "y": 407
      },
      "regex_pattern_boundaries": {
        "x": 590,
        "y": 312
      },
      "regex_distance_report": {
        "x": 935,
        "y": 380
      },
      "regex_cleanup_frequency": {
        "x": 435,
        "y": 572
      }
    },
    "nodes": [
      {
        "x": 600,
        "y": 815
      },
      {
        "x": 235,
        "y": 562
      },
      {
        "x": 590,
        "y": 467
      },
      {
        "x": 935,
        "y": 547
      },
      {
        "x": 435,
        "y": 747
      }
    ],
    "edges": [
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        0,
        3
      ],
      [
        0,
        4
      ]
    ],
    "floor": [
      [
        {
          "x": 120,
          "y": 300
        },
        {
          "x": 1000,
          "y": 300
        },
        {
          "x": 1080,
          "y": 360
        },
        {
          "x": 1080,
          "y": 690
        },
        {
          "x": 1020,
          "y": 740
        },
        {
          "x": 940,
          "y": 790
        },
        {
          "x": 860,
          "y": 835
        },
        {
          "x": 370,
          "y": 835
        },
        {
          "x": 300,
          "y": 795
        },
        {
          "x": 245,
          "y": 770
        },
        {
          "x": 220,
          "y": 745
        },
        {
          "x": 200,
          "y": 720
        },
        {
          "x": 180,
          "y": 680
        },
        {
          "x": 120,
          "y": 640
        }
      ],
      [
        {
          "x": 153,
          "y": 446
        },
        {
          "x": 317,
          "y": 446
        },
        {
          "x": 317,
          "y": 534
        },
        {
          "x": 153,
          "y": 534
        }
      ],
      [
        {
          "x": 508,
          "y": 351
        },
        {
          "x": 672,
          "y": 351
        },
        {
          "x": 672,
          "y": 439
        },
        {
          "x": 508,
          "y": 439
        }
      ],
      [
        {
          "x": 853,
          "y": 431
        },
        {
          "x": 1017,
          "y": 431
        },
        {
          "x": 1017,
          "y": 519
        },
        {
          "x": 853,
          "y": 519
        }
      ],
      [
        {
          "x": 353,
          "y": 631
        },
        {
          "x": 517,
          "y": 631
        },
        {
          "x": 517,
          "y": 719
        },
        {
          "x": 353,
          "y": 719
        }
      ]
    ],
    "furniture": [
      {
        "lesson": "regex_signal_locations",
        "x": 123,
        "y": 336,
        "width": 224,
        "height": 208,
        "art": {
          "id": "measurement_table",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            633,
            1258,
            600,
            625
          ],
          "sourceSize": [
            657,
            657
          ],
          "offset": [
            28,
            16
          ]
        },
        "object": {
          "id": "gauge_base",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            400,
            386,
            131,
            109
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            5,
            17
          ]
        },
        "surface": [
          0.5,
          0.34
        ]
      },
      {
        "lesson": "regex_pattern_boundaries",
        "x": 478,
        "y": 241,
        "width": 224,
        "height": 208,
        "art": {
          "id": "writing_desk",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1239,
            1169,
            610,
            588
          ],
          "sourceSize": [
            642,
            642
          ],
          "offset": [
            16,
            27
          ]
        },
        "object": {
          "id": "sequence_rack",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1612,
            2,
            128,
            108
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            11,
            15
          ]
        },
        "surface": [
          0.5,
          0.34
        ]
      },
      {
        "lesson": "regex_distance_report",
        "x": 823,
        "y": 321,
        "width": 224,
        "height": 208,
        "art": {
          "id": "sorting_counter",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1239,
            618,
            611,
            547
          ],
          "sourceSize": [
            643,
            643
          ],
          "offset": [
            16,
            48
          ]
        },
        "object": {
          "id": "shallow_tray",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            138,
            140,
            113
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            2,
            23
          ]
        },
        "surface": [
          0.5,
          0.28500000000000003
        ]
      },
      {
        "lesson": "regex_cleanup_frequency",
        "x": 323,
        "y": 521,
        "width": 224,
        "height": 208,
        "art": {
          "id": "open_shelf",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            1259,
            627,
            608
          ],
          "sourceSize": [
            659,
            659
          ],
          "offset": [
            16,
            25
          ]
        },
        "object": {
          "id": "sequence_rack",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1612,
            2,
            128,
            108
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            11,
            15
          ]
        },
        "surface": [
          0.5,
          0.245
        ]
      }
    ],
    "landmarks": [
      {
        "label": "溪边拾页亭",
        "x": 557,
        "y": 233,
        "width": 95,
        "art": {
          "id": "open_paper_roll",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            2,
            141,
            132
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            2,
            6
          ]
        }
      }
    ]
  },
  "file_io_workshop": {
    "art": "/assets/shared/room-paper.webp",
    "overlay": "",
    "start": {
      "x": 600,
      "y": 815
    },
    "points": {
      "file_read_methods": {
        "x": 235,
        "y": 562
      },
      "file_modes_and_delete": {
        "x": 590,
        "y": 467
      },
      "json_persistence_lab": {
        "x": 935,
        "y": 547
      },
      "csv_schema_reader": {
        "x": 590,
        "y": 467
      },
      "excel_real_workbook": {
        "x": 935,
        "y": 547
      },
      "xml_tree_reader": {
        "x": 235,
        "y": 562
      },
      "text_file_statistics": {
        "x": 935,
        "y": 547
      },
      "country_json_ranking": {
        "x": 235,
        "y": 562
      },
      "text_similarity_pipeline": {
        "x": 590,
        "y": 467
      }
    },
    "anchors": {
      "file_read_methods": {
        "x": 235,
        "y": 389
      },
      "file_modes_and_delete": {
        "x": 590,
        "y": 308
      },
      "json_persistence_lab": {
        "x": 935,
        "y": 385
      },
      "csv_schema_reader": {
        "x": 590,
        "y": 308
      },
      "excel_real_workbook": {
        "x": 935,
        "y": 385
      },
      "xml_tree_reader": {
        "x": 235,
        "y": 389
      },
      "text_file_statistics": {
        "x": 935,
        "y": 385
      },
      "country_json_ranking": {
        "x": 235,
        "y": 389
      },
      "text_similarity_pipeline": {
        "x": 590,
        "y": 308
      }
    },
    "nodes": [
      {
        "x": 600,
        "y": 815
      },
      {
        "x": 235,
        "y": 562
      },
      {
        "x": 590,
        "y": 467
      },
      {
        "x": 935,
        "y": 547
      },
      {
        "x": 590,
        "y": 467
      },
      {
        "x": 935,
        "y": 547
      },
      {
        "x": 235,
        "y": 562
      },
      {
        "x": 935,
        "y": 547
      },
      {
        "x": 235,
        "y": 562
      },
      {
        "x": 590,
        "y": 467
      }
    ],
    "edges": [
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        0,
        3
      ],
      [
        0,
        4
      ],
      [
        0,
        5
      ],
      [
        0,
        6
      ],
      [
        0,
        7
      ],
      [
        0,
        8
      ],
      [
        0,
        9
      ]
    ],
    "floor": [
      [
        {
          "x": 125,
          "y": 300
        },
        {
          "x": 1075,
          "y": 300
        },
        {
          "x": 1075,
          "y": 840
        },
        {
          "x": 125,
          "y": 840
        }
      ],
      [
        {
          "x": 153,
          "y": 446
        },
        {
          "x": 317,
          "y": 446
        },
        {
          "x": 317,
          "y": 534
        },
        {
          "x": 153,
          "y": 534
        }
      ],
      [
        {
          "x": 508,
          "y": 351
        },
        {
          "x": 672,
          "y": 351
        },
        {
          "x": 672,
          "y": 439
        },
        {
          "x": 508,
          "y": 439
        }
      ],
      [
        {
          "x": 853,
          "y": 431
        },
        {
          "x": 1017,
          "y": 431
        },
        {
          "x": 1017,
          "y": 519
        },
        {
          "x": 853,
          "y": 519
        }
      ]
    ],
    "furniture": [
      {
        "lesson": "file_read_methods",
        "x": 123,
        "y": 336,
        "width": 224,
        "height": 208,
        "art": {
          "id": "archive_cabinet",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1263,
            2,
            609,
            612
          ],
          "sourceSize": [
            644,
            644
          ],
          "offset": [
            17,
            16
          ]
        },
        "object": {
          "id": "open_case",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            147,
            2,
            133,
            140
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            6,
            3
          ]
        },
        "surface": [
          0.5,
          0.255
        ],
        "slot": 0
      },
      {
        "lesson": "file_modes_and_delete",
        "x": 478,
        "y": 241,
        "width": 224,
        "height": 208,
        "art": {
          "id": "reading_lectern",
          "url": "/assets/shared/furniture-02.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            614,
            2,
            594,
            601
          ],
          "sourceSize": [
            633,
            633
          ],
          "offset": [
            19,
            16
          ]
        },
        "object": {
          "id": "guarded_lockbox",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            146,
            146,
            122,
            101
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            19,
            19
          ]
        },
        "surface": [
          0.5,
          0.32
        ],
        "slot": 1
      },
      {
        "lesson": "json_persistence_lab",
        "x": 823,
        "y": 321,
        "width": 224,
        "height": 208,
        "art": {
          "id": "lab_table",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            618,
            628,
            617,
            626
          ],
          "sourceSize": [
            658,
            658
          ],
          "offset": [
            20,
            16
          ]
        },
        "object": {
          "id": "persistence_dock",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1349,
            2,
            127,
            128
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            6,
            7
          ]
        },
        "surface": [
          0.5,
          0.31
        ],
        "slot": 2
      },
      {
        "lesson": "csv_schema_reader",
        "x": 478,
        "y": 241,
        "width": 224,
        "height": 208,
        "art": {
          "id": "reading_lectern",
          "url": "/assets/shared/furniture-02.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            614,
            2,
            594,
            601
          ],
          "sourceSize": [
            633,
            633
          ],
          "offset": [
            19,
            16
          ]
        },
        "object": {
          "id": "document_stand",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1216,
            2,
            129,
            116
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            3,
            14
          ]
        },
        "surface": [
          0.5,
          0.32
        ],
        "slot": 1
      },
      {
        "lesson": "excel_real_workbook",
        "x": 823,
        "y": 321,
        "width": 224,
        "height": 208,
        "art": {
          "id": "lab_table",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            618,
            628,
            617,
            626
          ],
          "sourceSize": [
            658,
            658
          ],
          "offset": [
            20,
            16
          ]
        },
        "object": {
          "id": "document_stand",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1216,
            2,
            129,
            116
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            3,
            14
          ]
        },
        "surface": [
          0.5,
          0.31
        ],
        "slot": 2
      },
      {
        "lesson": "xml_tree_reader",
        "x": 123,
        "y": 336,
        "width": 224,
        "height": 208,
        "art": {
          "id": "archive_cabinet",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1263,
            2,
            609,
            612
          ],
          "sourceSize": [
            644,
            644
          ],
          "offset": [
            17,
            16
          ]
        },
        "object": {
          "id": "tree_shelf",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            559,
            266,
            131,
            124
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            7,
            3
          ]
        },
        "surface": [
          0.5,
          0.255
        ],
        "slot": 0
      },
      {
        "lesson": "text_file_statistics",
        "x": 823,
        "y": 321,
        "width": 224,
        "height": 208,
        "art": {
          "id": "lab_table",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            618,
            628,
            617,
            626
          ],
          "sourceSize": [
            658,
            658
          ],
          "offset": [
            20,
            16
          ]
        },
        "object": {
          "id": "shallow_tray",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            138,
            140,
            113
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            2,
            23
          ]
        },
        "surface": [
          0.5,
          0.31
        ],
        "slot": 2
      },
      {
        "lesson": "country_json_ranking",
        "x": 123,
        "y": 336,
        "width": 224,
        "height": 208,
        "art": {
          "id": "archive_cabinet",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1263,
            2,
            609,
            612
          ],
          "sourceSize": [
            644,
            644
          ],
          "offset": [
            17,
            16
          ]
        },
        "object": {
          "id": "query_cabinet",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1095,
            139,
            116,
            118
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            15,
            14
          ]
        },
        "surface": [
          0.5,
          0.255
        ],
        "slot": 0
      },
      {
        "lesson": "text_similarity_pipeline",
        "x": 478,
        "y": 241,
        "width": 224,
        "height": 208,
        "art": {
          "id": "reading_lectern",
          "url": "/assets/shared/furniture-02.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            614,
            2,
            594,
            601
          ],
          "sourceSize": [
            633,
            633
          ],
          "offset": [
            19,
            16
          ]
        },
        "object": {
          "id": "double_clear_stand",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            535,
            394,
            127,
            130
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            7,
            3
          ]
        },
        "surface": [
          0.5,
          0.32
        ],
        "slot": 1
      }
    ],
    "landmarks": [
      {
        "label": "东岸值班室",
        "x": 615,
        "y": 233,
        "width": 112,
        "art": {
          "id": "letter_slot_box",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            403,
            499,
            125,
            130
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            11,
            9
          ]
        }
      }
    ]
  },
  "structured_file_formats": {
    "art": "/assets/shared/room-paper.webp",
    "overlay": "",
    "start": {
      "x": 600,
      "y": 815
    },
    "points": {
      "file_read_methods": {
        "x": 235,
        "y": 562
      },
      "file_modes_and_delete": {
        "x": 590,
        "y": 467
      },
      "json_persistence_lab": {
        "x": 935,
        "y": 547
      },
      "csv_schema_reader": {
        "x": 590,
        "y": 467
      },
      "excel_real_workbook": {
        "x": 935,
        "y": 547
      },
      "xml_tree_reader": {
        "x": 235,
        "y": 562
      },
      "text_file_statistics": {
        "x": 935,
        "y": 547
      },
      "country_json_ranking": {
        "x": 235,
        "y": 562
      },
      "text_similarity_pipeline": {
        "x": 590,
        "y": 467
      }
    },
    "anchors": {
      "file_read_methods": {
        "x": 235,
        "y": 389
      },
      "file_modes_and_delete": {
        "x": 590,
        "y": 308
      },
      "json_persistence_lab": {
        "x": 935,
        "y": 385
      },
      "csv_schema_reader": {
        "x": 590,
        "y": 308
      },
      "excel_real_workbook": {
        "x": 935,
        "y": 385
      },
      "xml_tree_reader": {
        "x": 235,
        "y": 389
      },
      "text_file_statistics": {
        "x": 935,
        "y": 385
      },
      "country_json_ranking": {
        "x": 235,
        "y": 389
      },
      "text_similarity_pipeline": {
        "x": 590,
        "y": 308
      }
    },
    "nodes": [
      {
        "x": 600,
        "y": 815
      },
      {
        "x": 235,
        "y": 562
      },
      {
        "x": 590,
        "y": 467
      },
      {
        "x": 935,
        "y": 547
      },
      {
        "x": 590,
        "y": 467
      },
      {
        "x": 935,
        "y": 547
      },
      {
        "x": 235,
        "y": 562
      },
      {
        "x": 935,
        "y": 547
      },
      {
        "x": 235,
        "y": 562
      },
      {
        "x": 590,
        "y": 467
      }
    ],
    "edges": [
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        0,
        3
      ],
      [
        0,
        4
      ],
      [
        0,
        5
      ],
      [
        0,
        6
      ],
      [
        0,
        7
      ],
      [
        0,
        8
      ],
      [
        0,
        9
      ]
    ],
    "floor": [
      [
        {
          "x": 125,
          "y": 300
        },
        {
          "x": 1075,
          "y": 300
        },
        {
          "x": 1075,
          "y": 840
        },
        {
          "x": 125,
          "y": 840
        }
      ],
      [
        {
          "x": 153,
          "y": 446
        },
        {
          "x": 317,
          "y": 446
        },
        {
          "x": 317,
          "y": 534
        },
        {
          "x": 153,
          "y": 534
        }
      ],
      [
        {
          "x": 508,
          "y": 351
        },
        {
          "x": 672,
          "y": 351
        },
        {
          "x": 672,
          "y": 439
        },
        {
          "x": 508,
          "y": 439
        }
      ],
      [
        {
          "x": 853,
          "y": 431
        },
        {
          "x": 1017,
          "y": 431
        },
        {
          "x": 1017,
          "y": 519
        },
        {
          "x": 853,
          "y": 519
        }
      ]
    ],
    "furniture": [
      {
        "lesson": "file_read_methods",
        "x": 123,
        "y": 336,
        "width": 224,
        "height": 208,
        "art": {
          "id": "archive_cabinet",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1263,
            2,
            609,
            612
          ],
          "sourceSize": [
            644,
            644
          ],
          "offset": [
            17,
            16
          ]
        },
        "object": {
          "id": "open_case",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            147,
            2,
            133,
            140
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            6,
            3
          ]
        },
        "surface": [
          0.5,
          0.255
        ],
        "slot": 0
      },
      {
        "lesson": "file_modes_and_delete",
        "x": 478,
        "y": 241,
        "width": 224,
        "height": 208,
        "art": {
          "id": "reading_lectern",
          "url": "/assets/shared/furniture-02.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            614,
            2,
            594,
            601
          ],
          "sourceSize": [
            633,
            633
          ],
          "offset": [
            19,
            16
          ]
        },
        "object": {
          "id": "guarded_lockbox",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            146,
            146,
            122,
            101
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            19,
            19
          ]
        },
        "surface": [
          0.5,
          0.32
        ],
        "slot": 1
      },
      {
        "lesson": "json_persistence_lab",
        "x": 823,
        "y": 321,
        "width": 224,
        "height": 208,
        "art": {
          "id": "lab_table",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            618,
            628,
            617,
            626
          ],
          "sourceSize": [
            658,
            658
          ],
          "offset": [
            20,
            16
          ]
        },
        "object": {
          "id": "persistence_dock",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1349,
            2,
            127,
            128
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            6,
            7
          ]
        },
        "surface": [
          0.5,
          0.31
        ],
        "slot": 2
      },
      {
        "lesson": "csv_schema_reader",
        "x": 478,
        "y": 241,
        "width": 224,
        "height": 208,
        "art": {
          "id": "reading_lectern",
          "url": "/assets/shared/furniture-02.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            614,
            2,
            594,
            601
          ],
          "sourceSize": [
            633,
            633
          ],
          "offset": [
            19,
            16
          ]
        },
        "object": {
          "id": "document_stand",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1216,
            2,
            129,
            116
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            3,
            14
          ]
        },
        "surface": [
          0.5,
          0.32
        ],
        "slot": 1
      },
      {
        "lesson": "excel_real_workbook",
        "x": 823,
        "y": 321,
        "width": 224,
        "height": 208,
        "art": {
          "id": "lab_table",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            618,
            628,
            617,
            626
          ],
          "sourceSize": [
            658,
            658
          ],
          "offset": [
            20,
            16
          ]
        },
        "object": {
          "id": "document_stand",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1216,
            2,
            129,
            116
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            3,
            14
          ]
        },
        "surface": [
          0.5,
          0.31
        ],
        "slot": 2
      },
      {
        "lesson": "xml_tree_reader",
        "x": 123,
        "y": 336,
        "width": 224,
        "height": 208,
        "art": {
          "id": "archive_cabinet",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1263,
            2,
            609,
            612
          ],
          "sourceSize": [
            644,
            644
          ],
          "offset": [
            17,
            16
          ]
        },
        "object": {
          "id": "tree_shelf",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            559,
            266,
            131,
            124
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            7,
            3
          ]
        },
        "surface": [
          0.5,
          0.255
        ],
        "slot": 0
      },
      {
        "lesson": "text_file_statistics",
        "x": 823,
        "y": 321,
        "width": 224,
        "height": 208,
        "art": {
          "id": "lab_table",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            618,
            628,
            617,
            626
          ],
          "sourceSize": [
            658,
            658
          ],
          "offset": [
            20,
            16
          ]
        },
        "object": {
          "id": "shallow_tray",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            138,
            140,
            113
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            2,
            23
          ]
        },
        "surface": [
          0.5,
          0.31
        ],
        "slot": 2
      },
      {
        "lesson": "country_json_ranking",
        "x": 123,
        "y": 336,
        "width": 224,
        "height": 208,
        "art": {
          "id": "archive_cabinet",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1263,
            2,
            609,
            612
          ],
          "sourceSize": [
            644,
            644
          ],
          "offset": [
            17,
            16
          ]
        },
        "object": {
          "id": "query_cabinet",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1095,
            139,
            116,
            118
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            15,
            14
          ]
        },
        "surface": [
          0.5,
          0.255
        ],
        "slot": 0
      },
      {
        "lesson": "text_similarity_pipeline",
        "x": 478,
        "y": 241,
        "width": 224,
        "height": 208,
        "art": {
          "id": "reading_lectern",
          "url": "/assets/shared/furniture-02.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            614,
            2,
            594,
            601
          ],
          "sourceSize": [
            633,
            633
          ],
          "offset": [
            19,
            16
          ]
        },
        "object": {
          "id": "double_clear_stand",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            535,
            394,
            127,
            130
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            7,
            3
          ]
        },
        "surface": [
          0.5,
          0.32
        ],
        "slot": 1
      }
    ],
    "landmarks": [
      {
        "label": "东岸值班室",
        "x": 615,
        "y": 233,
        "width": 112,
        "art": {
          "id": "letter_slot_box",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            403,
            499,
            125,
            130
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            11,
            9
          ]
        }
      }
    ]
  },
  "file_analysis_pipeline": {
    "art": "/assets/shared/room-paper.webp",
    "overlay": "",
    "start": {
      "x": 600,
      "y": 815
    },
    "points": {
      "file_read_methods": {
        "x": 235,
        "y": 562
      },
      "file_modes_and_delete": {
        "x": 590,
        "y": 467
      },
      "json_persistence_lab": {
        "x": 935,
        "y": 547
      },
      "csv_schema_reader": {
        "x": 590,
        "y": 467
      },
      "excel_real_workbook": {
        "x": 935,
        "y": 547
      },
      "xml_tree_reader": {
        "x": 235,
        "y": 562
      },
      "text_file_statistics": {
        "x": 935,
        "y": 547
      },
      "country_json_ranking": {
        "x": 235,
        "y": 562
      },
      "text_similarity_pipeline": {
        "x": 590,
        "y": 467
      }
    },
    "anchors": {
      "file_read_methods": {
        "x": 235,
        "y": 389
      },
      "file_modes_and_delete": {
        "x": 590,
        "y": 308
      },
      "json_persistence_lab": {
        "x": 935,
        "y": 385
      },
      "csv_schema_reader": {
        "x": 590,
        "y": 308
      },
      "excel_real_workbook": {
        "x": 935,
        "y": 385
      },
      "xml_tree_reader": {
        "x": 235,
        "y": 389
      },
      "text_file_statistics": {
        "x": 935,
        "y": 385
      },
      "country_json_ranking": {
        "x": 235,
        "y": 389
      },
      "text_similarity_pipeline": {
        "x": 590,
        "y": 308
      }
    },
    "nodes": [
      {
        "x": 600,
        "y": 815
      },
      {
        "x": 235,
        "y": 562
      },
      {
        "x": 590,
        "y": 467
      },
      {
        "x": 935,
        "y": 547
      },
      {
        "x": 590,
        "y": 467
      },
      {
        "x": 935,
        "y": 547
      },
      {
        "x": 235,
        "y": 562
      },
      {
        "x": 935,
        "y": 547
      },
      {
        "x": 235,
        "y": 562
      },
      {
        "x": 590,
        "y": 467
      }
    ],
    "edges": [
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        0,
        3
      ],
      [
        0,
        4
      ],
      [
        0,
        5
      ],
      [
        0,
        6
      ],
      [
        0,
        7
      ],
      [
        0,
        8
      ],
      [
        0,
        9
      ]
    ],
    "floor": [
      [
        {
          "x": 125,
          "y": 300
        },
        {
          "x": 1075,
          "y": 300
        },
        {
          "x": 1075,
          "y": 840
        },
        {
          "x": 125,
          "y": 840
        }
      ],
      [
        {
          "x": 153,
          "y": 446
        },
        {
          "x": 317,
          "y": 446
        },
        {
          "x": 317,
          "y": 534
        },
        {
          "x": 153,
          "y": 534
        }
      ],
      [
        {
          "x": 508,
          "y": 351
        },
        {
          "x": 672,
          "y": 351
        },
        {
          "x": 672,
          "y": 439
        },
        {
          "x": 508,
          "y": 439
        }
      ],
      [
        {
          "x": 853,
          "y": 431
        },
        {
          "x": 1017,
          "y": 431
        },
        {
          "x": 1017,
          "y": 519
        },
        {
          "x": 853,
          "y": 519
        }
      ]
    ],
    "furniture": [
      {
        "lesson": "file_read_methods",
        "x": 123,
        "y": 336,
        "width": 224,
        "height": 208,
        "art": {
          "id": "archive_cabinet",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1263,
            2,
            609,
            612
          ],
          "sourceSize": [
            644,
            644
          ],
          "offset": [
            17,
            16
          ]
        },
        "object": {
          "id": "open_case",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            147,
            2,
            133,
            140
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            6,
            3
          ]
        },
        "surface": [
          0.5,
          0.255
        ],
        "slot": 0
      },
      {
        "lesson": "file_modes_and_delete",
        "x": 478,
        "y": 241,
        "width": 224,
        "height": 208,
        "art": {
          "id": "reading_lectern",
          "url": "/assets/shared/furniture-02.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            614,
            2,
            594,
            601
          ],
          "sourceSize": [
            633,
            633
          ],
          "offset": [
            19,
            16
          ]
        },
        "object": {
          "id": "guarded_lockbox",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            146,
            146,
            122,
            101
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            19,
            19
          ]
        },
        "surface": [
          0.5,
          0.32
        ],
        "slot": 1
      },
      {
        "lesson": "json_persistence_lab",
        "x": 823,
        "y": 321,
        "width": 224,
        "height": 208,
        "art": {
          "id": "lab_table",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            618,
            628,
            617,
            626
          ],
          "sourceSize": [
            658,
            658
          ],
          "offset": [
            20,
            16
          ]
        },
        "object": {
          "id": "persistence_dock",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1349,
            2,
            127,
            128
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            6,
            7
          ]
        },
        "surface": [
          0.5,
          0.31
        ],
        "slot": 2
      },
      {
        "lesson": "csv_schema_reader",
        "x": 478,
        "y": 241,
        "width": 224,
        "height": 208,
        "art": {
          "id": "reading_lectern",
          "url": "/assets/shared/furniture-02.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            614,
            2,
            594,
            601
          ],
          "sourceSize": [
            633,
            633
          ],
          "offset": [
            19,
            16
          ]
        },
        "object": {
          "id": "document_stand",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1216,
            2,
            129,
            116
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            3,
            14
          ]
        },
        "surface": [
          0.5,
          0.32
        ],
        "slot": 1
      },
      {
        "lesson": "excel_real_workbook",
        "x": 823,
        "y": 321,
        "width": 224,
        "height": 208,
        "art": {
          "id": "lab_table",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            618,
            628,
            617,
            626
          ],
          "sourceSize": [
            658,
            658
          ],
          "offset": [
            20,
            16
          ]
        },
        "object": {
          "id": "document_stand",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1216,
            2,
            129,
            116
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            3,
            14
          ]
        },
        "surface": [
          0.5,
          0.31
        ],
        "slot": 2
      },
      {
        "lesson": "xml_tree_reader",
        "x": 123,
        "y": 336,
        "width": 224,
        "height": 208,
        "art": {
          "id": "archive_cabinet",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1263,
            2,
            609,
            612
          ],
          "sourceSize": [
            644,
            644
          ],
          "offset": [
            17,
            16
          ]
        },
        "object": {
          "id": "tree_shelf",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            559,
            266,
            131,
            124
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            7,
            3
          ]
        },
        "surface": [
          0.5,
          0.255
        ],
        "slot": 0
      },
      {
        "lesson": "text_file_statistics",
        "x": 823,
        "y": 321,
        "width": 224,
        "height": 208,
        "art": {
          "id": "lab_table",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            618,
            628,
            617,
            626
          ],
          "sourceSize": [
            658,
            658
          ],
          "offset": [
            20,
            16
          ]
        },
        "object": {
          "id": "shallow_tray",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            138,
            140,
            113
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            2,
            23
          ]
        },
        "surface": [
          0.5,
          0.31
        ],
        "slot": 2
      },
      {
        "lesson": "country_json_ranking",
        "x": 123,
        "y": 336,
        "width": 224,
        "height": 208,
        "art": {
          "id": "archive_cabinet",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1263,
            2,
            609,
            612
          ],
          "sourceSize": [
            644,
            644
          ],
          "offset": [
            17,
            16
          ]
        },
        "object": {
          "id": "query_cabinet",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1095,
            139,
            116,
            118
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            15,
            14
          ]
        },
        "surface": [
          0.5,
          0.255
        ],
        "slot": 0
      },
      {
        "lesson": "text_similarity_pipeline",
        "x": 478,
        "y": 241,
        "width": 224,
        "height": 208,
        "art": {
          "id": "reading_lectern",
          "url": "/assets/shared/furniture-02.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            614,
            2,
            594,
            601
          ],
          "sourceSize": [
            633,
            633
          ],
          "offset": [
            19,
            16
          ]
        },
        "object": {
          "id": "double_clear_stand",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            535,
            394,
            127,
            130
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            7,
            3
          ]
        },
        "surface": [
          0.5,
          0.32
        ],
        "slot": 1
      }
    ],
    "landmarks": [
      {
        "label": "东岸值班室",
        "x": 615,
        "y": 233,
        "width": 112,
        "art": {
          "id": "letter_slot_box",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            403,
            499,
            125,
            130
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            11,
            9
          ]
        }
      }
    ]
  },
  "real_http_clients": {
    "art": "/assets/shared/room-service.webp",
    "overlay": "",
    "start": {
      "x": 600,
      "y": 815
    },
    "points": {
      "requests_real_text": {
        "x": 285,
        "y": 477
      },
      "requests_json_analysis": {
        "x": 650,
        "y": 472
      },
      "webbrowser_open_request": {
        "x": 925,
        "y": 642
      }
    },
    "anchors": {
      "requests_real_text": {
        "x": 285,
        "y": 319
      },
      "requests_json_analysis": {
        "x": 650,
        "y": 305
      },
      "webbrowser_open_request": {
        "x": 925,
        "y": 477
      }
    },
    "nodes": [
      {
        "x": 600,
        "y": 815
      },
      {
        "x": 285,
        "y": 477
      },
      {
        "x": 650,
        "y": 472
      },
      {
        "x": 925,
        "y": 642
      }
    ],
    "edges": [
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        0,
        3
      ]
    ],
    "floor": [
      [
        {
          "x": 125,
          "y": 300
        },
        {
          "x": 1075,
          "y": 300
        },
        {
          "x": 1075,
          "y": 840
        },
        {
          "x": 125,
          "y": 840
        }
      ],
      [
        {
          "x": 203,
          "y": 361
        },
        {
          "x": 367,
          "y": 361
        },
        {
          "x": 367,
          "y": 449
        },
        {
          "x": 203,
          "y": 449
        }
      ],
      [
        {
          "x": 568,
          "y": 356
        },
        {
          "x": 732,
          "y": 356
        },
        {
          "x": 732,
          "y": 444
        },
        {
          "x": 568,
          "y": 444
        }
      ],
      [
        {
          "x": 843,
          "y": 526
        },
        {
          "x": 1007,
          "y": 526
        },
        {
          "x": 1007,
          "y": 614
        },
        {
          "x": 843,
          "y": 614
        }
      ]
    ],
    "furniture": [
      {
        "lesson": "requests_real_text",
        "x": 173,
        "y": 251,
        "width": 224,
        "height": 208,
        "art": {
          "id": "repair_bench",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            2,
            627,
            622
          ],
          "sourceSize": [
            659,
            659
          ],
          "offset": [
            16,
            18
          ]
        },
        "object": {
          "id": "pin_socket",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            567,
            127,
            134,
            135
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            6,
            5
          ]
        },
        "surface": [
          0.5,
          0.325
        ]
      },
      {
        "lesson": "requests_json_analysis",
        "x": 538,
        "y": 246,
        "width": 224,
        "height": 208,
        "art": {
          "id": "sorting_counter",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1239,
            618,
            611,
            547
          ],
          "sourceSize": [
            643,
            643
          ],
          "offset": [
            16,
            48
          ]
        },
        "object": {
          "id": "open_case",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            147,
            2,
            133,
            140
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            6,
            3
          ]
        },
        "surface": [
          0.5,
          0.28500000000000003
        ]
      },
      {
        "lesson": "webbrowser_open_request",
        "x": 813,
        "y": 416,
        "width": 224,
        "height": 208,
        "art": {
          "id": "narrow_console",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            633,
            2,
            626,
            608
          ],
          "sourceSize": [
            658,
            658
          ],
          "offset": [
            16,
            25
          ]
        },
        "object": {
          "id": "door_base",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1869,
            127,
            119,
            122
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            14,
            4
          ]
        },
        "surface": [
          0.5,
          0.29500000000000004
        ]
      }
    ]
  },
  "local_package_workshop": {
    "art": "/assets/shared/room-workshop.webp",
    "overlay": "",
    "start": {
      "x": 600,
      "y": 815
    },
    "points": {
      "local_package_modules": {
        "x": 270,
        "y": 512
      },
      "instance_defaults_isolation": {
        "x": 840,
        "y": 487
      },
      "inheritance_dispatch": {
        "x": 330,
        "y": 732
      },
      "statistics_class_report": {
        "x": 890,
        "y": 737
      },
      "person_account_ledger": {
        "x": 585,
        "y": 592
      }
    },
    "anchors": {
      "local_package_modules": {
        "x": 270,
        "y": 354
      },
      "instance_defaults_isolation": {
        "x": 840,
        "y": 314
      },
      "inheritance_dispatch": {
        "x": 330,
        "y": 574
      },
      "statistics_class_report": {
        "x": 890,
        "y": 578
      },
      "person_account_ledger": {
        "x": 585,
        "y": 437
      }
    },
    "nodes": [
      {
        "x": 600,
        "y": 815
      },
      {
        "x": 270,
        "y": 512
      },
      {
        "x": 840,
        "y": 487
      },
      {
        "x": 330,
        "y": 732
      },
      {
        "x": 890,
        "y": 737
      },
      {
        "x": 585,
        "y": 592
      }
    ],
    "edges": [
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        0,
        3
      ],
      [
        0,
        4
      ],
      [
        0,
        5
      ]
    ],
    "floor": [
      [
        {
          "x": 125,
          "y": 300
        },
        {
          "x": 1075,
          "y": 300
        },
        {
          "x": 1075,
          "y": 840
        },
        {
          "x": 125,
          "y": 840
        }
      ],
      [
        {
          "x": 188,
          "y": 396
        },
        {
          "x": 352,
          "y": 396
        },
        {
          "x": 352,
          "y": 484
        },
        {
          "x": 188,
          "y": 484
        }
      ],
      [
        {
          "x": 758,
          "y": 371
        },
        {
          "x": 922,
          "y": 371
        },
        {
          "x": 922,
          "y": 459
        },
        {
          "x": 758,
          "y": 459
        }
      ],
      [
        {
          "x": 248,
          "y": 616
        },
        {
          "x": 412,
          "y": 616
        },
        {
          "x": 412,
          "y": 704
        },
        {
          "x": 248,
          "y": 704
        }
      ],
      [
        {
          "x": 808,
          "y": 621
        },
        {
          "x": 972,
          "y": 621
        },
        {
          "x": 972,
          "y": 709
        },
        {
          "x": 808,
          "y": 709
        }
      ],
      [
        {
          "x": 503,
          "y": 476
        },
        {
          "x": 667,
          "y": 476
        },
        {
          "x": 667,
          "y": 564
        },
        {
          "x": 503,
          "y": 564
        }
      ]
    ],
    "furniture": [
      {
        "lesson": "local_package_modules",
        "x": 158,
        "y": 286,
        "width": 224,
        "height": 208,
        "art": {
          "id": "repair_bench",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            2,
            627,
            622
          ],
          "sourceSize": [
            659,
            659
          ],
          "offset": [
            16,
            18
          ]
        },
        "object": {
          "id": "query_cabinet",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1095,
            139,
            116,
            118
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            15,
            14
          ]
        },
        "surface": [
          0.5,
          0.325
        ]
      },
      {
        "lesson": "instance_defaults_isolation",
        "x": 728,
        "y": 261,
        "width": 224,
        "height": 208,
        "art": {
          "id": "archive_cabinet",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1263,
            2,
            609,
            612
          ],
          "sourceSize": [
            644,
            644
          ],
          "offset": [
            17,
            16
          ]
        },
        "object": {
          "id": "partition_bin",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            822,
            2,
            133,
            128
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            5,
            3
          ]
        },
        "surface": [
          0.5,
          0.255
        ]
      },
      {
        "lesson": "inheritance_dispatch",
        "x": 218,
        "y": 506,
        "width": 224,
        "height": 208,
        "art": {
          "id": "repair_bench",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            2,
            627,
            622
          ],
          "sourceSize": [
            659,
            659
          ],
          "offset": [
            16,
            18
          ]
        },
        "object": {
          "id": "tool_socket",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            137,
            524,
            130,
            122
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            4,
            18
          ]
        },
        "surface": [
          0.5,
          0.325
        ]
      },
      {
        "lesson": "statistics_class_report",
        "x": 778,
        "y": 511,
        "width": 224,
        "height": 208,
        "art": {
          "id": "reading_lectern",
          "url": "/assets/shared/furniture-02.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            614,
            2,
            594,
            601
          ],
          "sourceSize": [
            633,
            633
          ],
          "offset": [
            19,
            16
          ]
        },
        "object": {
          "id": "document_stand",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1216,
            2,
            129,
            116
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            3,
            14
          ]
        },
        "surface": [
          0.5,
          0.32
        ]
      },
      {
        "lesson": "person_account_ledger",
        "x": 473,
        "y": 366,
        "width": 224,
        "height": 208,
        "art": {
          "id": "writing_desk",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1239,
            1169,
            610,
            588
          ],
          "sourceSize": [
            642,
            642
          ],
          "offset": [
            16,
            27
          ]
        },
        "object": {
          "id": "shallow_tray",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            138,
            140,
            113
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            2,
            23
          ]
        },
        "surface": [
          0.5,
          0.34
        ]
      }
    ]
  },
  "objects_state_models": {
    "art": "/assets/shared/room-workshop.webp",
    "overlay": "",
    "start": {
      "x": 600,
      "y": 815
    },
    "points": {
      "local_package_modules": {
        "x": 270,
        "y": 512
      },
      "instance_defaults_isolation": {
        "x": 840,
        "y": 487
      },
      "inheritance_dispatch": {
        "x": 330,
        "y": 732
      },
      "statistics_class_report": {
        "x": 890,
        "y": 737
      },
      "person_account_ledger": {
        "x": 585,
        "y": 592
      }
    },
    "anchors": {
      "local_package_modules": {
        "x": 270,
        "y": 354
      },
      "instance_defaults_isolation": {
        "x": 840,
        "y": 314
      },
      "inheritance_dispatch": {
        "x": 330,
        "y": 574
      },
      "statistics_class_report": {
        "x": 890,
        "y": 578
      },
      "person_account_ledger": {
        "x": 585,
        "y": 437
      }
    },
    "nodes": [
      {
        "x": 600,
        "y": 815
      },
      {
        "x": 270,
        "y": 512
      },
      {
        "x": 840,
        "y": 487
      },
      {
        "x": 330,
        "y": 732
      },
      {
        "x": 890,
        "y": 737
      },
      {
        "x": 585,
        "y": 592
      }
    ],
    "edges": [
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        0,
        3
      ],
      [
        0,
        4
      ],
      [
        0,
        5
      ]
    ],
    "floor": [
      [
        {
          "x": 125,
          "y": 300
        },
        {
          "x": 1075,
          "y": 300
        },
        {
          "x": 1075,
          "y": 840
        },
        {
          "x": 125,
          "y": 840
        }
      ],
      [
        {
          "x": 188,
          "y": 396
        },
        {
          "x": 352,
          "y": 396
        },
        {
          "x": 352,
          "y": 484
        },
        {
          "x": 188,
          "y": 484
        }
      ],
      [
        {
          "x": 758,
          "y": 371
        },
        {
          "x": 922,
          "y": 371
        },
        {
          "x": 922,
          "y": 459
        },
        {
          "x": 758,
          "y": 459
        }
      ],
      [
        {
          "x": 248,
          "y": 616
        },
        {
          "x": 412,
          "y": 616
        },
        {
          "x": 412,
          "y": 704
        },
        {
          "x": 248,
          "y": 704
        }
      ],
      [
        {
          "x": 808,
          "y": 621
        },
        {
          "x": 972,
          "y": 621
        },
        {
          "x": 972,
          "y": 709
        },
        {
          "x": 808,
          "y": 709
        }
      ],
      [
        {
          "x": 503,
          "y": 476
        },
        {
          "x": 667,
          "y": 476
        },
        {
          "x": 667,
          "y": 564
        },
        {
          "x": 503,
          "y": 564
        }
      ]
    ],
    "furniture": [
      {
        "lesson": "local_package_modules",
        "x": 158,
        "y": 286,
        "width": 224,
        "height": 208,
        "art": {
          "id": "repair_bench",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            2,
            627,
            622
          ],
          "sourceSize": [
            659,
            659
          ],
          "offset": [
            16,
            18
          ]
        },
        "object": {
          "id": "query_cabinet",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1095,
            139,
            116,
            118
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            15,
            14
          ]
        },
        "surface": [
          0.5,
          0.325
        ]
      },
      {
        "lesson": "instance_defaults_isolation",
        "x": 728,
        "y": 261,
        "width": 224,
        "height": 208,
        "art": {
          "id": "archive_cabinet",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1263,
            2,
            609,
            612
          ],
          "sourceSize": [
            644,
            644
          ],
          "offset": [
            17,
            16
          ]
        },
        "object": {
          "id": "partition_bin",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            822,
            2,
            133,
            128
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            5,
            3
          ]
        },
        "surface": [
          0.5,
          0.255
        ]
      },
      {
        "lesson": "inheritance_dispatch",
        "x": 218,
        "y": 506,
        "width": 224,
        "height": 208,
        "art": {
          "id": "repair_bench",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            2,
            627,
            622
          ],
          "sourceSize": [
            659,
            659
          ],
          "offset": [
            16,
            18
          ]
        },
        "object": {
          "id": "tool_socket",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            137,
            524,
            130,
            122
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            4,
            18
          ]
        },
        "surface": [
          0.5,
          0.325
        ]
      },
      {
        "lesson": "statistics_class_report",
        "x": 778,
        "y": 511,
        "width": 224,
        "height": 208,
        "art": {
          "id": "reading_lectern",
          "url": "/assets/shared/furniture-02.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            614,
            2,
            594,
            601
          ],
          "sourceSize": [
            633,
            633
          ],
          "offset": [
            19,
            16
          ]
        },
        "object": {
          "id": "document_stand",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1216,
            2,
            129,
            116
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            3,
            14
          ]
        },
        "surface": [
          0.5,
          0.32
        ]
      },
      {
        "lesson": "person_account_ledger",
        "x": 473,
        "y": 366,
        "width": 224,
        "height": 208,
        "art": {
          "id": "writing_desk",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1239,
            1169,
            610,
            588
          ],
          "sourceSize": [
            642,
            642
          ],
          "offset": [
            16,
            27
          ]
        },
        "object": {
          "id": "shallow_tray",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            138,
            140,
            113
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            2,
            23
          ]
        },
        "surface": [
          0.5,
          0.34
        ]
      }
    ]
  },
  "html_scraping_workshop": {
    "art": "/assets/shared/room-service.webp",
    "overlay": "",
    "start": {
      "x": 600,
      "y": 815
    },
    "points": {
      "html_table_to_json": {
        "x": 285,
        "y": 477
      }
    },
    "anchors": {
      "html_table_to_json": {
        "x": 285,
        "y": 318
      }
    },
    "nodes": [
      {
        "x": 600,
        "y": 815
      },
      {
        "x": 285,
        "y": 477
      }
    ],
    "edges": [
      [
        0,
        1
      ]
    ],
    "floor": [
      [
        {
          "x": 125,
          "y": 300
        },
        {
          "x": 1075,
          "y": 300
        },
        {
          "x": 1075,
          "y": 840
        },
        {
          "x": 125,
          "y": 840
        }
      ],
      [
        {
          "x": 203,
          "y": 361
        },
        {
          "x": 367,
          "y": 361
        },
        {
          "x": 367,
          "y": 449
        },
        {
          "x": 203,
          "y": 449
        }
      ]
    ],
    "furniture": [
      {
        "lesson": "html_table_to_json",
        "x": 173,
        "y": 251,
        "width": 224,
        "height": 208,
        "art": {
          "id": "reading_lectern",
          "url": "/assets/shared/furniture-02.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            614,
            2,
            594,
            601
          ],
          "sourceSize": [
            633,
            633
          ],
          "offset": [
            19,
            16
          ]
        },
        "object": {
          "id": "sequence_rack",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1612,
            2,
            128,
            108
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            11,
            15
          ]
        },
        "surface": [
          0.5,
          0.32
        ]
      }
    ]
  },
  "isolated_python_environment": {
    "art": "/assets/shared/room-repair.webp",
    "overlay": "",
    "start": {
      "x": 600,
      "y": 815
    },
    "points": {
      "venv_dependency_lifecycle": {
        "x": 235,
        "y": 562
      }
    },
    "anchors": {
      "venv_dependency_lifecycle": {
        "x": 235,
        "y": 397
      }
    },
    "nodes": [
      {
        "x": 600,
        "y": 815
      },
      {
        "x": 235,
        "y": 562
      }
    ],
    "edges": [
      [
        0,
        1
      ]
    ],
    "floor": [
      [
        {
          "x": 125,
          "y": 300
        },
        {
          "x": 1075,
          "y": 300
        },
        {
          "x": 1075,
          "y": 840
        },
        {
          "x": 125,
          "y": 840
        }
      ],
      [
        {
          "x": 153,
          "y": 446
        },
        {
          "x": 317,
          "y": 446
        },
        {
          "x": 317,
          "y": 534
        },
        {
          "x": 153,
          "y": 534
        }
      ]
    ],
    "furniture": [
      {
        "lesson": "venv_dependency_lifecycle",
        "x": 123,
        "y": 336,
        "width": 224,
        "height": 208,
        "art": {
          "id": "narrow_console",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            633,
            2,
            626,
            608
          ],
          "sourceSize": [
            658,
            658
          ],
          "offset": [
            16,
            25
          ]
        },
        "object": {
          "id": "lock_socket",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1612,
            114,
            119,
            127
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            14,
            7
          ]
        },
        "surface": [
          0.5,
          0.29500000000000004
        ]
      }
    ]
  },
  "numpy_array_basics": {
    "art": "/assets/shared/room-lab.webp",
    "overlay": "",
    "start": {
      "x": 600,
      "y": 815
    },
    "points": {
      "numpy_array_types": {
        "x": 270,
        "y": 472
      },
      "numpy_vector_operations": {
        "x": 900,
        "y": 472
      },
      "numpy_index_grids": {
        "x": 275,
        "y": 732
      }
    },
    "anchors": {
      "numpy_array_types": {
        "x": 270,
        "y": 310
      },
      "numpy_vector_operations": {
        "x": 900,
        "y": 317
      },
      "numpy_index_grids": {
        "x": 275,
        "y": 570
      }
    },
    "nodes": [
      {
        "x": 600,
        "y": 815
      },
      {
        "x": 270,
        "y": 472
      },
      {
        "x": 900,
        "y": 472
      },
      {
        "x": 275,
        "y": 732
      }
    ],
    "edges": [
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        0,
        3
      ]
    ],
    "floor": [
      [
        {
          "x": 125,
          "y": 300
        },
        {
          "x": 1075,
          "y": 300
        },
        {
          "x": 1075,
          "y": 840
        },
        {
          "x": 125,
          "y": 840
        }
      ],
      [
        {
          "x": 188,
          "y": 356
        },
        {
          "x": 352,
          "y": 356
        },
        {
          "x": 352,
          "y": 444
        },
        {
          "x": 188,
          "y": 444
        }
      ],
      [
        {
          "x": 818,
          "y": 356
        },
        {
          "x": 982,
          "y": 356
        },
        {
          "x": 982,
          "y": 444
        },
        {
          "x": 818,
          "y": 444
        }
      ],
      [
        {
          "x": 193,
          "y": 616
        },
        {
          "x": 357,
          "y": 616
        },
        {
          "x": 357,
          "y": 704
        },
        {
          "x": 193,
          "y": 704
        }
      ]
    ],
    "furniture": [
      {
        "lesson": "numpy_array_types",
        "x": 158,
        "y": 246,
        "width": 224,
        "height": 208,
        "art": {
          "id": "lab_table",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            618,
            628,
            617,
            626
          ],
          "sourceSize": [
            658,
            658
          ],
          "offset": [
            20,
            16
          ]
        },
        "object": {
          "id": "open_case",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            147,
            2,
            133,
            140
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            6,
            3
          ]
        },
        "surface": [
          0.5,
          0.31
        ]
      },
      {
        "lesson": "numpy_vector_operations",
        "x": 788,
        "y": 246,
        "width": 224,
        "height": 208,
        "art": {
          "id": "measurement_table",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            633,
            1258,
            600,
            625
          ],
          "sourceSize": [
            657,
            657
          ],
          "offset": [
            28,
            16
          ]
        },
        "object": {
          "id": "gauge_base",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            400,
            386,
            131,
            109
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            5,
            17
          ]
        },
        "surface": [
          0.5,
          0.34
        ]
      },
      {
        "lesson": "numpy_index_grids",
        "x": 163,
        "y": 506,
        "width": 224,
        "height": 208,
        "art": {
          "id": "lab_table",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            618,
            628,
            617,
            626
          ],
          "sourceSize": [
            658,
            658
          ],
          "offset": [
            20,
            16
          ]
        },
        "object": {
          "id": "gauge_base",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            400,
            386,
            131,
            109
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            5,
            17
          ]
        },
        "surface": [
          0.5,
          0.31
        ]
      }
    ]
  },
  "numpy_shape_patterns": {
    "art": "/assets/shared/room-outdoor.webp",
    "overlay": "",
    "start": {
      "x": 600,
      "y": 815
    },
    "points": {
      "numpy_reshape_copy": {
        "x": 270,
        "y": 512
      },
      "numpy_stack_repeat": {
        "x": 840,
        "y": 487
      },
      "numpy_checkerboard": {
        "x": 330,
        "y": 732
      }
    },
    "anchors": {
      "numpy_reshape_copy": {
        "x": 270,
        "y": 357
      },
      "numpy_stack_repeat": {
        "x": 840,
        "y": 325
      },
      "numpy_checkerboard": {
        "x": 330,
        "y": 576
      }
    },
    "nodes": [
      {
        "x": 600,
        "y": 815
      },
      {
        "x": 270,
        "y": 512
      },
      {
        "x": 840,
        "y": 487
      },
      {
        "x": 330,
        "y": 732
      }
    ],
    "edges": [
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        0,
        3
      ]
    ],
    "floor": [
      [
        {
          "x": 120,
          "y": 300
        },
        {
          "x": 1080,
          "y": 300
        },
        {
          "x": 1080,
          "y": 730
        },
        {
          "x": 1020,
          "y": 760
        },
        {
          "x": 910,
          "y": 835
        },
        {
          "x": 200,
          "y": 835
        },
        {
          "x": 170,
          "y": 790
        },
        {
          "x": 120,
          "y": 780
        }
      ],
      [
        {
          "x": 188,
          "y": 396
        },
        {
          "x": 352,
          "y": 396
        },
        {
          "x": 352,
          "y": 484
        },
        {
          "x": 188,
          "y": 484
        }
      ],
      [
        {
          "x": 758,
          "y": 371
        },
        {
          "x": 922,
          "y": 371
        },
        {
          "x": 922,
          "y": 459
        },
        {
          "x": 758,
          "y": 459
        }
      ],
      [
        {
          "x": 248,
          "y": 616
        },
        {
          "x": 412,
          "y": 616
        },
        {
          "x": 412,
          "y": 704
        },
        {
          "x": 248,
          "y": 704
        }
      ]
    ],
    "furniture": [
      {
        "lesson": "numpy_reshape_copy",
        "x": 158,
        "y": 286,
        "width": 224,
        "height": 208,
        "art": {
          "id": "measurement_table",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            633,
            1258,
            600,
            625
          ],
          "sourceSize": [
            657,
            657
          ],
          "offset": [
            28,
            16
          ]
        },
        "object": {
          "id": "gauge_base",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            400,
            386,
            131,
            109
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            5,
            17
          ]
        },
        "surface": [
          0.5,
          0.34
        ]
      },
      {
        "lesson": "numpy_stack_repeat",
        "x": 728,
        "y": 261,
        "width": 224,
        "height": 208,
        "art": {
          "id": "display_pedestal",
          "url": "/assets/shared/furniture-02.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            597,
            578,
            594
          ],
          "sourceSize": [
            626,
            626
          ],
          "offset": [
            24,
            16
          ]
        },
        "object": {
          "id": "stack_tray",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            516,
            131,
            133
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            9,
            4
          ]
        },
        "surface": [
          0.5,
          0.31
        ]
      },
      {
        "lesson": "numpy_checkerboard",
        "x": 218,
        "y": 506,
        "width": 224,
        "height": 208,
        "art": {
          "id": "folding_table",
          "url": "/assets/shared/furniture-02.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            2,
            608,
            591
          ],
          "sourceSize": [
            640,
            640
          ],
          "offset": [
            16,
            24
          ]
        },
        "object": {
          "id": "checker_grid",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1480,
            125,
            122,
            124
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            10,
            12
          ]
        },
        "surface": [
          0.5,
          0.335
        ]
      }
    ],
    "landmarks": [
      {
        "label": "育苗盘架",
        "x": 595,
        "y": 244,
        "width": 160,
        "art": {
          "id": "checker_grid",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1480,
            125,
            122,
            124
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            10,
            12
          ]
        }
      },
      {
        "label": "温室的苗",
        "x": 702,
        "y": 250,
        "width": 105,
        "art": {
          "id": "seed_core",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            694,
            266,
            118,
            131
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            6,
            9
          ]
        }
      }
    ]
  },
  "numpy_numeric_tools": {
    "art": "/assets/shared/room-measurement.webp",
    "overlay": "",
    "start": {
      "x": 600,
      "y": 815
    },
    "points": {
      "numpy_sequences_complex": {
        "x": 270,
        "y": 472
      },
      "numpy_linear_algebra": {
        "x": 900,
        "y": 472
      },
      "numpy_axis_statistics": {
        "x": 275,
        "y": 732
      }
    },
    "anchors": {
      "numpy_sequences_complex": {
        "x": 270,
        "y": 317
      },
      "numpy_linear_algebra": {
        "x": 900,
        "y": 314
      },
      "numpy_axis_statistics": {
        "x": 275,
        "y": 577
      }
    },
    "nodes": [
      {
        "x": 600,
        "y": 815
      },
      {
        "x": 270,
        "y": 472
      },
      {
        "x": 900,
        "y": 472
      },
      {
        "x": 275,
        "y": 732
      }
    ],
    "edges": [
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        0,
        3
      ]
    ],
    "floor": [
      [
        {
          "x": 270,
          "y": 300
        },
        {
          "x": 960,
          "y": 300
        },
        {
          "x": 1020,
          "y": 330
        },
        {
          "x": 1080,
          "y": 390
        },
        {
          "x": 1080,
          "y": 700
        },
        {
          "x": 1030,
          "y": 740
        },
        {
          "x": 1010,
          "y": 835
        },
        {
          "x": 190,
          "y": 835
        },
        {
          "x": 175,
          "y": 770
        },
        {
          "x": 120,
          "y": 730
        },
        {
          "x": 120,
          "y": 420
        },
        {
          "x": 180,
          "y": 360
        }
      ],
      [
        {
          "x": 188,
          "y": 356
        },
        {
          "x": 352,
          "y": 356
        },
        {
          "x": 352,
          "y": 444
        },
        {
          "x": 188,
          "y": 444
        }
      ],
      [
        {
          "x": 818,
          "y": 356
        },
        {
          "x": 982,
          "y": 356
        },
        {
          "x": 982,
          "y": 444
        },
        {
          "x": 818,
          "y": 444
        }
      ],
      [
        {
          "x": 193,
          "y": 616
        },
        {
          "x": 357,
          "y": 616
        },
        {
          "x": 357,
          "y": 704
        },
        {
          "x": 193,
          "y": 704
        }
      ]
    ],
    "furniture": [
      {
        "lesson": "numpy_sequences_complex",
        "x": 158,
        "y": 246,
        "width": 224,
        "height": 208,
        "art": {
          "id": "measurement_table",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            633,
            1258,
            600,
            625
          ],
          "sourceSize": [
            657,
            657
          ],
          "offset": [
            28,
            16
          ]
        },
        "object": {
          "id": "gauge_base",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            400,
            386,
            131,
            109
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            5,
            17
          ]
        },
        "surface": [
          0.5,
          0.34
        ]
      },
      {
        "lesson": "numpy_linear_algebra",
        "x": 788,
        "y": 246,
        "width": 224,
        "height": 208,
        "art": {
          "id": "repair_bench",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            2,
            627,
            622
          ],
          "sourceSize": [
            659,
            659
          ],
          "offset": [
            16,
            18
          ]
        },
        "object": {
          "id": "matrix_socket",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            142,
            386,
            126,
            134
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            8,
            6
          ]
        },
        "surface": [
          0.5,
          0.325
        ]
      },
      {
        "lesson": "numpy_axis_statistics",
        "x": 163,
        "y": 506,
        "width": 224,
        "height": 208,
        "art": {
          "id": "measurement_table",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            633,
            1258,
            600,
            625
          ],
          "sourceSize": [
            657,
            657
          ],
          "offset": [
            28,
            16
          ]
        },
        "object": {
          "id": "gauge_base",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            400,
            386,
            131,
            109
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            5,
            17
          ]
        },
        "surface": [
          0.5,
          0.34
        ]
      }
    ],
    "landmarks": [
      {
        "label": "岸灯底座",
        "x": 606,
        "y": 249,
        "width": 154,
        "art": {
          "id": "flag_socket",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1096,
            2,
            116,
            133
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            14,
            4
          ]
        }
      },
      {
        "label": "受力测点",
        "x": 747,
        "y": 247,
        "width": 95,
        "art": {
          "id": "brass_pointer_dial",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            959,
            133,
            132,
            129
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            6,
            7
          ]
        }
      }
    ]
  },
  "numpy_samples_missing": {
    "art": "/assets/shared/room-stream.webp",
    "overlay": "<ellipse class=\"map-scene-mist\" cx=\"870\" cy=\"186\" rx=\"304\" ry=\"142\"/>",
    "start": {
      "x": 600,
      "y": 815
    },
    "points": {
      "numpy_missing_values": {
        "x": 235,
        "y": 562
      },
      "numpy_uniform_random": {
        "x": 590,
        "y": 467
      },
      "numpy_normal_samples": {
        "x": 935,
        "y": 547
      }
    },
    "anchors": {
      "numpy_missing_values": {
        "x": 235,
        "y": 406
      },
      "numpy_uniform_random": {
        "x": 590,
        "y": 312
      },
      "numpy_normal_samples": {
        "x": 935,
        "y": 392
      }
    },
    "nodes": [
      {
        "x": 600,
        "y": 815
      },
      {
        "x": 235,
        "y": 562
      },
      {
        "x": 590,
        "y": 467
      },
      {
        "x": 935,
        "y": 547
      }
    ],
    "edges": [
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        0,
        3
      ]
    ],
    "floor": [
      [
        {
          "x": 120,
          "y": 300
        },
        {
          "x": 1000,
          "y": 300
        },
        {
          "x": 1080,
          "y": 360
        },
        {
          "x": 1080,
          "y": 690
        },
        {
          "x": 1020,
          "y": 740
        },
        {
          "x": 940,
          "y": 790
        },
        {
          "x": 860,
          "y": 835
        },
        {
          "x": 370,
          "y": 835
        },
        {
          "x": 300,
          "y": 795
        },
        {
          "x": 245,
          "y": 770
        },
        {
          "x": 220,
          "y": 745
        },
        {
          "x": 200,
          "y": 720
        },
        {
          "x": 180,
          "y": 680
        },
        {
          "x": 120,
          "y": 640
        }
      ],
      [
        {
          "x": 153,
          "y": 446
        },
        {
          "x": 317,
          "y": 446
        },
        {
          "x": 317,
          "y": 534
        },
        {
          "x": 153,
          "y": 534
        }
      ],
      [
        {
          "x": 508,
          "y": 351
        },
        {
          "x": 672,
          "y": 351
        },
        {
          "x": 672,
          "y": 439
        },
        {
          "x": 508,
          "y": 439
        }
      ],
      [
        {
          "x": 853,
          "y": 431
        },
        {
          "x": 1017,
          "y": 431
        },
        {
          "x": 1017,
          "y": 519
        },
        {
          "x": 853,
          "y": 519
        }
      ]
    ],
    "furniture": [
      {
        "lesson": "numpy_missing_values",
        "x": 123,
        "y": 336,
        "width": 224,
        "height": 208,
        "art": {
          "id": "folding_table",
          "url": "/assets/shared/furniture-02.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            2,
            608,
            591
          ],
          "sourceSize": [
            640,
            640
          ],
          "offset": [
            16,
            24
          ]
        },
        "object": {
          "id": "shallow_tray",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            138,
            140,
            113
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            2,
            23
          ]
        },
        "surface": [
          0.5,
          0.335
        ]
      },
      {
        "lesson": "numpy_uniform_random",
        "x": 478,
        "y": 241,
        "width": 224,
        "height": 208,
        "art": {
          "id": "measurement_table",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            633,
            1258,
            600,
            625
          ],
          "sourceSize": [
            657,
            657
          ],
          "offset": [
            28,
            16
          ]
        },
        "object": {
          "id": "sample_face",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1744,
            2,
            121,
            127
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            16,
            7
          ]
        },
        "surface": [
          0.5,
          0.34
        ]
      },
      {
        "lesson": "numpy_normal_samples",
        "x": 823,
        "y": 321,
        "width": 224,
        "height": 208,
        "art": {
          "id": "measurement_table",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            633,
            1258,
            600,
            625
          ],
          "sourceSize": [
            657,
            657
          ],
          "offset": [
            28,
            16
          ]
        },
        "object": {
          "id": "sample_face",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1744,
            2,
            121,
            127
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            16,
            7
          ]
        },
        "surface": [
          0.5,
          0.34
        ]
      }
    ],
    "landmarks": [
      {
        "label": "外侧风标",
        "x": 877,
        "y": 252,
        "width": 136,
        "art": {
          "id": "terminal_flag",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            282,
            266,
            114,
            135
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            24,
            3
          ]
        }
      },
      {
        "label": "待补测点",
        "x": 722,
        "y": 253,
        "width": 110,
        "art": {
          "id": "sample_face",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1744,
            2,
            121,
            127
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            16,
            7
          ]
        }
      }
    ]
  },
  "scientific_plot_workshop": {
    "art": "/assets/shared/room-lab.webp",
    "overlay": "",
    "start": {
      "x": 600,
      "y": 815
    },
    "points": {
      "matplotlib_histogram": {
        "x": 235,
        "y": 562
      },
      "matplotlib_relation_line": {
        "x": 590,
        "y": 467
      },
      "seaborn_normal_distribution": {
        "x": 935,
        "y": 547
      },
      "pandas_series_sources": {
        "x": 590,
        "y": 467
      },
      "pandas_dataframe_sources": {
        "x": 935,
        "y": 547
      },
      "pandas_csv_exploration": {
        "x": 235,
        "y": 562
      },
      "pandas_aligned_columns": {
        "x": 935,
        "y": 547
      },
      "pandas_outlier_replacement": {
        "x": 235,
        "y": 562
      },
      "pandas_title_report": {
        "x": 590,
        "y": 467
      }
    },
    "anchors": {
      "matplotlib_histogram": {
        "x": 235,
        "y": 407
      },
      "matplotlib_relation_line": {
        "x": 590,
        "y": 294
      },
      "seaborn_normal_distribution": {
        "x": 935,
        "y": 388
      },
      "pandas_series_sources": {
        "x": 590,
        "y": 294
      },
      "pandas_dataframe_sources": {
        "x": 935,
        "y": 388
      },
      "pandas_csv_exploration": {
        "x": 235,
        "y": 407
      },
      "pandas_aligned_columns": {
        "x": 935,
        "y": 388
      },
      "pandas_outlier_replacement": {
        "x": 235,
        "y": 407
      },
      "pandas_title_report": {
        "x": 590,
        "y": 294
      }
    },
    "nodes": [
      {
        "x": 600,
        "y": 815
      },
      {
        "x": 235,
        "y": 562
      },
      {
        "x": 590,
        "y": 467
      },
      {
        "x": 935,
        "y": 547
      },
      {
        "x": 590,
        "y": 467
      },
      {
        "x": 935,
        "y": 547
      },
      {
        "x": 235,
        "y": 562
      },
      {
        "x": 935,
        "y": 547
      },
      {
        "x": 235,
        "y": 562
      },
      {
        "x": 590,
        "y": 467
      }
    ],
    "edges": [
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        0,
        3
      ],
      [
        0,
        4
      ],
      [
        0,
        5
      ],
      [
        0,
        6
      ],
      [
        0,
        7
      ],
      [
        0,
        8
      ],
      [
        0,
        9
      ]
    ],
    "floor": [
      [
        {
          "x": 125,
          "y": 300
        },
        {
          "x": 1075,
          "y": 300
        },
        {
          "x": 1075,
          "y": 840
        },
        {
          "x": 125,
          "y": 840
        }
      ],
      [
        {
          "x": 153,
          "y": 446
        },
        {
          "x": 317,
          "y": 446
        },
        {
          "x": 317,
          "y": 534
        },
        {
          "x": 153,
          "y": 534
        }
      ],
      [
        {
          "x": 508,
          "y": 351
        },
        {
          "x": 672,
          "y": 351
        },
        {
          "x": 672,
          "y": 439
        },
        {
          "x": 508,
          "y": 439
        }
      ],
      [
        {
          "x": 853,
          "y": 431
        },
        {
          "x": 1017,
          "y": 431
        },
        {
          "x": 1017,
          "y": 519
        },
        {
          "x": 853,
          "y": 519
        }
      ]
    ],
    "furniture": [
      {
        "lesson": "matplotlib_histogram",
        "x": 123,
        "y": 336,
        "width": 224,
        "height": 208,
        "art": {
          "id": "measurement_table",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            633,
            1258,
            600,
            625
          ],
          "sourceSize": [
            657,
            657
          ],
          "offset": [
            28,
            16
          ]
        },
        "object": {
          "id": "sample_face",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1744,
            2,
            121,
            127
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            16,
            7
          ]
        },
        "surface": [
          0.5,
          0.34
        ],
        "slot": 0
      },
      {
        "lesson": "matplotlib_relation_line",
        "x": 478,
        "y": 241,
        "width": 224,
        "height": 208,
        "art": {
          "id": "archive_cabinet",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1263,
            2,
            609,
            612
          ],
          "sourceSize": [
            644,
            644
          ],
          "offset": [
            17,
            16
          ]
        },
        "object": {
          "id": "sequence_rack",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1612,
            2,
            128,
            108
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            11,
            15
          ]
        },
        "surface": [
          0.5,
          0.255
        ],
        "slot": 1
      },
      {
        "lesson": "seaborn_normal_distribution",
        "x": 823,
        "y": 321,
        "width": 224,
        "height": 208,
        "art": {
          "id": "reading_lectern",
          "url": "/assets/shared/furniture-02.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            614,
            2,
            594,
            601
          ],
          "sourceSize": [
            633,
            633
          ],
          "offset": [
            19,
            16
          ]
        },
        "object": {
          "id": "tool_cradle",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            400,
            268,
            131,
            114
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            9,
            16
          ]
        },
        "surface": [
          0.5,
          0.32
        ],
        "slot": 2
      },
      {
        "lesson": "pandas_series_sources",
        "x": 478,
        "y": 241,
        "width": 224,
        "height": 208,
        "art": {
          "id": "archive_cabinet",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1263,
            2,
            609,
            612
          ],
          "sourceSize": [
            644,
            644
          ],
          "offset": [
            17,
            16
          ]
        },
        "object": {
          "id": "open_case",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            147,
            2,
            133,
            140
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            6,
            3
          ]
        },
        "surface": [
          0.5,
          0.255
        ],
        "slot": 1
      },
      {
        "lesson": "pandas_dataframe_sources",
        "x": 823,
        "y": 321,
        "width": 224,
        "height": 208,
        "art": {
          "id": "reading_lectern",
          "url": "/assets/shared/furniture-02.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            614,
            2,
            594,
            601
          ],
          "sourceSize": [
            633,
            633
          ],
          "offset": [
            19,
            16
          ]
        },
        "object": {
          "id": "sequence_rack",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1612,
            2,
            128,
            108
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            11,
            15
          ]
        },
        "surface": [
          0.5,
          0.32
        ],
        "slot": 2
      },
      {
        "lesson": "pandas_csv_exploration",
        "x": 123,
        "y": 336,
        "width": 224,
        "height": 208,
        "art": {
          "id": "measurement_table",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            633,
            1258,
            600,
            625
          ],
          "sourceSize": [
            657,
            657
          ],
          "offset": [
            28,
            16
          ]
        },
        "object": {
          "id": "document_stand",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1216,
            2,
            129,
            116
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            3,
            14
          ]
        },
        "surface": [
          0.5,
          0.34
        ],
        "slot": 0
      },
      {
        "lesson": "pandas_aligned_columns",
        "x": 823,
        "y": 321,
        "width": 224,
        "height": 208,
        "art": {
          "id": "reading_lectern",
          "url": "/assets/shared/furniture-02.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            614,
            2,
            594,
            601
          ],
          "sourceSize": [
            633,
            633
          ],
          "offset": [
            19,
            16
          ]
        },
        "object": {
          "id": "link_bracket",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            284,
            125,
            132,
            137
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            5,
            3
          ]
        },
        "surface": [
          0.5,
          0.32
        ],
        "slot": 2
      },
      {
        "lesson": "pandas_outlier_replacement",
        "x": 123,
        "y": 336,
        "width": 224,
        "height": 208,
        "art": {
          "id": "measurement_table",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            633,
            1258,
            600,
            625
          ],
          "sourceSize": [
            657,
            657
          ],
          "offset": [
            28,
            16
          ]
        },
        "object": {
          "id": "shallow_tray",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            138,
            140,
            113
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            2,
            23
          ]
        },
        "surface": [
          0.5,
          0.34
        ],
        "slot": 0
      },
      {
        "lesson": "pandas_title_report",
        "x": 478,
        "y": 241,
        "width": 224,
        "height": 208,
        "art": {
          "id": "archive_cabinet",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1263,
            2,
            609,
            612
          ],
          "sourceSize": [
            644,
            644
          ],
          "offset": [
            17,
            16
          ]
        },
        "object": {
          "id": "document_stand",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1216,
            2,
            129,
            116
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            3,
            14
          ]
        },
        "surface": [
          0.5,
          0.255
        ],
        "slot": 1
      }
    ],
    "landmarks": [
      {
        "label": "东岸观测站",
        "x": 604,
        "y": 237,
        "width": 110,
        "art": {
          "id": "sample_face",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1744,
            2,
            121,
            127
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            16,
            7
          ]
        }
      }
    ]
  },
  "pandas_table_basics": {
    "art": "/assets/shared/room-lab.webp",
    "overlay": "",
    "start": {
      "x": 600,
      "y": 815
    },
    "points": {
      "matplotlib_histogram": {
        "x": 235,
        "y": 562
      },
      "matplotlib_relation_line": {
        "x": 590,
        "y": 467
      },
      "seaborn_normal_distribution": {
        "x": 935,
        "y": 547
      },
      "pandas_series_sources": {
        "x": 590,
        "y": 467
      },
      "pandas_dataframe_sources": {
        "x": 935,
        "y": 547
      },
      "pandas_csv_exploration": {
        "x": 235,
        "y": 562
      },
      "pandas_aligned_columns": {
        "x": 935,
        "y": 547
      },
      "pandas_outlier_replacement": {
        "x": 235,
        "y": 562
      },
      "pandas_title_report": {
        "x": 590,
        "y": 467
      }
    },
    "anchors": {
      "matplotlib_histogram": {
        "x": 235,
        "y": 407
      },
      "matplotlib_relation_line": {
        "x": 590,
        "y": 294
      },
      "seaborn_normal_distribution": {
        "x": 935,
        "y": 388
      },
      "pandas_series_sources": {
        "x": 590,
        "y": 294
      },
      "pandas_dataframe_sources": {
        "x": 935,
        "y": 388
      },
      "pandas_csv_exploration": {
        "x": 235,
        "y": 407
      },
      "pandas_aligned_columns": {
        "x": 935,
        "y": 388
      },
      "pandas_outlier_replacement": {
        "x": 235,
        "y": 407
      },
      "pandas_title_report": {
        "x": 590,
        "y": 294
      }
    },
    "nodes": [
      {
        "x": 600,
        "y": 815
      },
      {
        "x": 235,
        "y": 562
      },
      {
        "x": 590,
        "y": 467
      },
      {
        "x": 935,
        "y": 547
      },
      {
        "x": 590,
        "y": 467
      },
      {
        "x": 935,
        "y": 547
      },
      {
        "x": 235,
        "y": 562
      },
      {
        "x": 935,
        "y": 547
      },
      {
        "x": 235,
        "y": 562
      },
      {
        "x": 590,
        "y": 467
      }
    ],
    "edges": [
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        0,
        3
      ],
      [
        0,
        4
      ],
      [
        0,
        5
      ],
      [
        0,
        6
      ],
      [
        0,
        7
      ],
      [
        0,
        8
      ],
      [
        0,
        9
      ]
    ],
    "floor": [
      [
        {
          "x": 125,
          "y": 300
        },
        {
          "x": 1075,
          "y": 300
        },
        {
          "x": 1075,
          "y": 840
        },
        {
          "x": 125,
          "y": 840
        }
      ],
      [
        {
          "x": 153,
          "y": 446
        },
        {
          "x": 317,
          "y": 446
        },
        {
          "x": 317,
          "y": 534
        },
        {
          "x": 153,
          "y": 534
        }
      ],
      [
        {
          "x": 508,
          "y": 351
        },
        {
          "x": 672,
          "y": 351
        },
        {
          "x": 672,
          "y": 439
        },
        {
          "x": 508,
          "y": 439
        }
      ],
      [
        {
          "x": 853,
          "y": 431
        },
        {
          "x": 1017,
          "y": 431
        },
        {
          "x": 1017,
          "y": 519
        },
        {
          "x": 853,
          "y": 519
        }
      ]
    ],
    "furniture": [
      {
        "lesson": "matplotlib_histogram",
        "x": 123,
        "y": 336,
        "width": 224,
        "height": 208,
        "art": {
          "id": "measurement_table",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            633,
            1258,
            600,
            625
          ],
          "sourceSize": [
            657,
            657
          ],
          "offset": [
            28,
            16
          ]
        },
        "object": {
          "id": "sample_face",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1744,
            2,
            121,
            127
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            16,
            7
          ]
        },
        "surface": [
          0.5,
          0.34
        ],
        "slot": 0
      },
      {
        "lesson": "matplotlib_relation_line",
        "x": 478,
        "y": 241,
        "width": 224,
        "height": 208,
        "art": {
          "id": "archive_cabinet",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1263,
            2,
            609,
            612
          ],
          "sourceSize": [
            644,
            644
          ],
          "offset": [
            17,
            16
          ]
        },
        "object": {
          "id": "sequence_rack",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1612,
            2,
            128,
            108
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            11,
            15
          ]
        },
        "surface": [
          0.5,
          0.255
        ],
        "slot": 1
      },
      {
        "lesson": "seaborn_normal_distribution",
        "x": 823,
        "y": 321,
        "width": 224,
        "height": 208,
        "art": {
          "id": "reading_lectern",
          "url": "/assets/shared/furniture-02.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            614,
            2,
            594,
            601
          ],
          "sourceSize": [
            633,
            633
          ],
          "offset": [
            19,
            16
          ]
        },
        "object": {
          "id": "tool_cradle",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            400,
            268,
            131,
            114
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            9,
            16
          ]
        },
        "surface": [
          0.5,
          0.32
        ],
        "slot": 2
      },
      {
        "lesson": "pandas_series_sources",
        "x": 478,
        "y": 241,
        "width": 224,
        "height": 208,
        "art": {
          "id": "archive_cabinet",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1263,
            2,
            609,
            612
          ],
          "sourceSize": [
            644,
            644
          ],
          "offset": [
            17,
            16
          ]
        },
        "object": {
          "id": "open_case",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            147,
            2,
            133,
            140
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            6,
            3
          ]
        },
        "surface": [
          0.5,
          0.255
        ],
        "slot": 1
      },
      {
        "lesson": "pandas_dataframe_sources",
        "x": 823,
        "y": 321,
        "width": 224,
        "height": 208,
        "art": {
          "id": "reading_lectern",
          "url": "/assets/shared/furniture-02.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            614,
            2,
            594,
            601
          ],
          "sourceSize": [
            633,
            633
          ],
          "offset": [
            19,
            16
          ]
        },
        "object": {
          "id": "sequence_rack",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1612,
            2,
            128,
            108
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            11,
            15
          ]
        },
        "surface": [
          0.5,
          0.32
        ],
        "slot": 2
      },
      {
        "lesson": "pandas_csv_exploration",
        "x": 123,
        "y": 336,
        "width": 224,
        "height": 208,
        "art": {
          "id": "measurement_table",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            633,
            1258,
            600,
            625
          ],
          "sourceSize": [
            657,
            657
          ],
          "offset": [
            28,
            16
          ]
        },
        "object": {
          "id": "document_stand",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1216,
            2,
            129,
            116
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            3,
            14
          ]
        },
        "surface": [
          0.5,
          0.34
        ],
        "slot": 0
      },
      {
        "lesson": "pandas_aligned_columns",
        "x": 823,
        "y": 321,
        "width": 224,
        "height": 208,
        "art": {
          "id": "reading_lectern",
          "url": "/assets/shared/furniture-02.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            614,
            2,
            594,
            601
          ],
          "sourceSize": [
            633,
            633
          ],
          "offset": [
            19,
            16
          ]
        },
        "object": {
          "id": "link_bracket",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            284,
            125,
            132,
            137
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            5,
            3
          ]
        },
        "surface": [
          0.5,
          0.32
        ],
        "slot": 2
      },
      {
        "lesson": "pandas_outlier_replacement",
        "x": 123,
        "y": 336,
        "width": 224,
        "height": 208,
        "art": {
          "id": "measurement_table",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            633,
            1258,
            600,
            625
          ],
          "sourceSize": [
            657,
            657
          ],
          "offset": [
            28,
            16
          ]
        },
        "object": {
          "id": "shallow_tray",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            138,
            140,
            113
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            2,
            23
          ]
        },
        "surface": [
          0.5,
          0.34
        ],
        "slot": 0
      },
      {
        "lesson": "pandas_title_report",
        "x": 478,
        "y": 241,
        "width": 224,
        "height": 208,
        "art": {
          "id": "archive_cabinet",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1263,
            2,
            609,
            612
          ],
          "sourceSize": [
            644,
            644
          ],
          "offset": [
            17,
            16
          ]
        },
        "object": {
          "id": "document_stand",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1216,
            2,
            129,
            116
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            3,
            14
          ]
        },
        "surface": [
          0.5,
          0.255
        ],
        "slot": 1
      }
    ],
    "landmarks": [
      {
        "label": "东岸观测站",
        "x": 604,
        "y": 237,
        "width": 110,
        "art": {
          "id": "sample_face",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1744,
            2,
            121,
            127
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            16,
            7
          ]
        }
      }
    ]
  },
  "pandas_transform_report": {
    "art": "/assets/shared/room-lab.webp",
    "overlay": "",
    "start": {
      "x": 600,
      "y": 815
    },
    "points": {
      "matplotlib_histogram": {
        "x": 235,
        "y": 562
      },
      "matplotlib_relation_line": {
        "x": 590,
        "y": 467
      },
      "seaborn_normal_distribution": {
        "x": 935,
        "y": 547
      },
      "pandas_series_sources": {
        "x": 590,
        "y": 467
      },
      "pandas_dataframe_sources": {
        "x": 935,
        "y": 547
      },
      "pandas_csv_exploration": {
        "x": 235,
        "y": 562
      },
      "pandas_aligned_columns": {
        "x": 935,
        "y": 547
      },
      "pandas_outlier_replacement": {
        "x": 235,
        "y": 562
      },
      "pandas_title_report": {
        "x": 590,
        "y": 467
      }
    },
    "anchors": {
      "matplotlib_histogram": {
        "x": 235,
        "y": 407
      },
      "matplotlib_relation_line": {
        "x": 590,
        "y": 294
      },
      "seaborn_normal_distribution": {
        "x": 935,
        "y": 388
      },
      "pandas_series_sources": {
        "x": 590,
        "y": 294
      },
      "pandas_dataframe_sources": {
        "x": 935,
        "y": 388
      },
      "pandas_csv_exploration": {
        "x": 235,
        "y": 407
      },
      "pandas_aligned_columns": {
        "x": 935,
        "y": 388
      },
      "pandas_outlier_replacement": {
        "x": 235,
        "y": 407
      },
      "pandas_title_report": {
        "x": 590,
        "y": 294
      }
    },
    "nodes": [
      {
        "x": 600,
        "y": 815
      },
      {
        "x": 235,
        "y": 562
      },
      {
        "x": 590,
        "y": 467
      },
      {
        "x": 935,
        "y": 547
      },
      {
        "x": 590,
        "y": 467
      },
      {
        "x": 935,
        "y": 547
      },
      {
        "x": 235,
        "y": 562
      },
      {
        "x": 935,
        "y": 547
      },
      {
        "x": 235,
        "y": 562
      },
      {
        "x": 590,
        "y": 467
      }
    ],
    "edges": [
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        0,
        3
      ],
      [
        0,
        4
      ],
      [
        0,
        5
      ],
      [
        0,
        6
      ],
      [
        0,
        7
      ],
      [
        0,
        8
      ],
      [
        0,
        9
      ]
    ],
    "floor": [
      [
        {
          "x": 125,
          "y": 300
        },
        {
          "x": 1075,
          "y": 300
        },
        {
          "x": 1075,
          "y": 840
        },
        {
          "x": 125,
          "y": 840
        }
      ],
      [
        {
          "x": 153,
          "y": 446
        },
        {
          "x": 317,
          "y": 446
        },
        {
          "x": 317,
          "y": 534
        },
        {
          "x": 153,
          "y": 534
        }
      ],
      [
        {
          "x": 508,
          "y": 351
        },
        {
          "x": 672,
          "y": 351
        },
        {
          "x": 672,
          "y": 439
        },
        {
          "x": 508,
          "y": 439
        }
      ],
      [
        {
          "x": 853,
          "y": 431
        },
        {
          "x": 1017,
          "y": 431
        },
        {
          "x": 1017,
          "y": 519
        },
        {
          "x": 853,
          "y": 519
        }
      ]
    ],
    "furniture": [
      {
        "lesson": "matplotlib_histogram",
        "x": 123,
        "y": 336,
        "width": 224,
        "height": 208,
        "art": {
          "id": "measurement_table",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            633,
            1258,
            600,
            625
          ],
          "sourceSize": [
            657,
            657
          ],
          "offset": [
            28,
            16
          ]
        },
        "object": {
          "id": "sample_face",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1744,
            2,
            121,
            127
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            16,
            7
          ]
        },
        "surface": [
          0.5,
          0.34
        ],
        "slot": 0
      },
      {
        "lesson": "matplotlib_relation_line",
        "x": 478,
        "y": 241,
        "width": 224,
        "height": 208,
        "art": {
          "id": "archive_cabinet",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1263,
            2,
            609,
            612
          ],
          "sourceSize": [
            644,
            644
          ],
          "offset": [
            17,
            16
          ]
        },
        "object": {
          "id": "sequence_rack",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1612,
            2,
            128,
            108
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            11,
            15
          ]
        },
        "surface": [
          0.5,
          0.255
        ],
        "slot": 1
      },
      {
        "lesson": "seaborn_normal_distribution",
        "x": 823,
        "y": 321,
        "width": 224,
        "height": 208,
        "art": {
          "id": "reading_lectern",
          "url": "/assets/shared/furniture-02.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            614,
            2,
            594,
            601
          ],
          "sourceSize": [
            633,
            633
          ],
          "offset": [
            19,
            16
          ]
        },
        "object": {
          "id": "tool_cradle",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            400,
            268,
            131,
            114
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            9,
            16
          ]
        },
        "surface": [
          0.5,
          0.32
        ],
        "slot": 2
      },
      {
        "lesson": "pandas_series_sources",
        "x": 478,
        "y": 241,
        "width": 224,
        "height": 208,
        "art": {
          "id": "archive_cabinet",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1263,
            2,
            609,
            612
          ],
          "sourceSize": [
            644,
            644
          ],
          "offset": [
            17,
            16
          ]
        },
        "object": {
          "id": "open_case",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            147,
            2,
            133,
            140
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            6,
            3
          ]
        },
        "surface": [
          0.5,
          0.255
        ],
        "slot": 1
      },
      {
        "lesson": "pandas_dataframe_sources",
        "x": 823,
        "y": 321,
        "width": 224,
        "height": 208,
        "art": {
          "id": "reading_lectern",
          "url": "/assets/shared/furniture-02.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            614,
            2,
            594,
            601
          ],
          "sourceSize": [
            633,
            633
          ],
          "offset": [
            19,
            16
          ]
        },
        "object": {
          "id": "sequence_rack",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1612,
            2,
            128,
            108
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            11,
            15
          ]
        },
        "surface": [
          0.5,
          0.32
        ],
        "slot": 2
      },
      {
        "lesson": "pandas_csv_exploration",
        "x": 123,
        "y": 336,
        "width": 224,
        "height": 208,
        "art": {
          "id": "measurement_table",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            633,
            1258,
            600,
            625
          ],
          "sourceSize": [
            657,
            657
          ],
          "offset": [
            28,
            16
          ]
        },
        "object": {
          "id": "document_stand",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1216,
            2,
            129,
            116
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            3,
            14
          ]
        },
        "surface": [
          0.5,
          0.34
        ],
        "slot": 0
      },
      {
        "lesson": "pandas_aligned_columns",
        "x": 823,
        "y": 321,
        "width": 224,
        "height": 208,
        "art": {
          "id": "reading_lectern",
          "url": "/assets/shared/furniture-02.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            614,
            2,
            594,
            601
          ],
          "sourceSize": [
            633,
            633
          ],
          "offset": [
            19,
            16
          ]
        },
        "object": {
          "id": "link_bracket",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            284,
            125,
            132,
            137
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            5,
            3
          ]
        },
        "surface": [
          0.5,
          0.32
        ],
        "slot": 2
      },
      {
        "lesson": "pandas_outlier_replacement",
        "x": 123,
        "y": 336,
        "width": 224,
        "height": 208,
        "art": {
          "id": "measurement_table",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            633,
            1258,
            600,
            625
          ],
          "sourceSize": [
            657,
            657
          ],
          "offset": [
            28,
            16
          ]
        },
        "object": {
          "id": "shallow_tray",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            138,
            140,
            113
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            2,
            23
          ]
        },
        "surface": [
          0.5,
          0.34
        ],
        "slot": 0
      },
      {
        "lesson": "pandas_title_report",
        "x": 478,
        "y": 241,
        "width": 224,
        "height": 208,
        "art": {
          "id": "archive_cabinet",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1263,
            2,
            609,
            612
          ],
          "sourceSize": [
            644,
            644
          ],
          "offset": [
            17,
            16
          ]
        },
        "object": {
          "id": "document_stand",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1216,
            2,
            129,
            116
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            3,
            14
          ]
        },
        "surface": [
          0.5,
          0.255
        ],
        "slot": 1
      }
    ],
    "landmarks": [
      {
        "label": "东岸观测站",
        "x": 604,
        "y": 237,
        "width": 110,
        "art": {
          "id": "sample_face",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1744,
            2,
            121,
            127
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            16,
            7
          ]
        }
      }
    ]
  },
  "complete_flask": {
    "art": "/assets/shared/room-service.webp",
    "overlay": "",
    "start": {
      "x": 600,
      "y": 815
    },
    "points": {
      "flask_routes_templates": {
        "x": 270,
        "y": 472
      },
      "flask_forms_layout": {
        "x": 900,
        "y": 472
      },
      "flask_production_delivery": {
        "x": 275,
        "y": 732
      }
    },
    "anchors": {
      "flask_routes_templates": {
        "x": 270,
        "y": 307
      },
      "flask_forms_layout": {
        "x": 900,
        "y": 317
      },
      "flask_production_delivery": {
        "x": 275,
        "y": 570
      }
    },
    "nodes": [
      {
        "x": 600,
        "y": 815
      },
      {
        "x": 270,
        "y": 472
      },
      {
        "x": 900,
        "y": 472
      },
      {
        "x": 275,
        "y": 732
      }
    ],
    "edges": [
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        0,
        3
      ]
    ],
    "floor": [
      [
        {
          "x": 125,
          "y": 300
        },
        {
          "x": 1075,
          "y": 300
        },
        {
          "x": 1075,
          "y": 840
        },
        {
          "x": 125,
          "y": 840
        }
      ],
      [
        {
          "x": 188,
          "y": 356
        },
        {
          "x": 352,
          "y": 356
        },
        {
          "x": 352,
          "y": 444
        },
        {
          "x": 188,
          "y": 444
        }
      ],
      [
        {
          "x": 818,
          "y": 356
        },
        {
          "x": 982,
          "y": 356
        },
        {
          "x": 982,
          "y": 444
        },
        {
          "x": 818,
          "y": 444
        }
      ],
      [
        {
          "x": 193,
          "y": 616
        },
        {
          "x": 357,
          "y": 616
        },
        {
          "x": 357,
          "y": 704
        },
        {
          "x": 193,
          "y": 704
        }
      ]
    ],
    "furniture": [
      {
        "lesson": "flask_routes_templates",
        "x": 158,
        "y": 246,
        "width": 224,
        "height": 208,
        "art": {
          "id": "narrow_console",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            633,
            2,
            626,
            608
          ],
          "sourceSize": [
            658,
            658
          ],
          "offset": [
            16,
            25
          ]
        },
        "object": {
          "id": "document_stand",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1216,
            2,
            129,
            116
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            3,
            14
          ]
        },
        "surface": [
          0.5,
          0.29500000000000004
        ]
      },
      {
        "lesson": "flask_forms_layout",
        "x": 788,
        "y": 246,
        "width": 224,
        "height": 208,
        "art": {
          "id": "writing_desk",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1239,
            1169,
            610,
            588
          ],
          "sourceSize": [
            642,
            642
          ],
          "offset": [
            16,
            27
          ]
        },
        "object": {
          "id": "shallow_tray",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            138,
            140,
            113
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            2,
            23
          ]
        },
        "surface": [
          0.5,
          0.34
        ]
      },
      {
        "lesson": "flask_production_delivery",
        "x": 163,
        "y": 506,
        "width": 224,
        "height": 208,
        "art": {
          "id": "display_pedestal",
          "url": "/assets/shared/furniture-02.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            597,
            578,
            594
          ],
          "sourceSize": [
            626,
            626
          ],
          "offset": [
            24,
            16
          ]
        },
        "object": {
          "id": "lock_socket",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1612,
            114,
            119,
            127
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            14,
            7
          ]
        },
        "surface": [
          0.5,
          0.31
        ]
      }
    ],
    "landmarks": [
      {
        "label": "温室 · 沿岸小路",
        "x": 700,
        "y": 252,
        "width": 133,
        "art": {
          "id": "standing_sign",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            707,
            2,
            111,
            136
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            17,
            4
          ]
        }
      }
    ]
  },
  "complete_mongodb": {
    "art": "/assets/shared/room-storage.webp",
    "overlay": "",
    "start": {
      "x": 600,
      "y": 815
    },
    "points": {
      "mongo_connect_documents": {
        "x": 285,
        "y": 477
      },
      "mongo_filter_update": {
        "x": 650,
        "y": 472
      },
      "mongo_delete_scope": {
        "x": 925,
        "y": 642
      }
    },
    "anchors": {
      "mongo_connect_documents": {
        "x": 285,
        "y": 319
      },
      "mongo_filter_update": {
        "x": 650,
        "y": 299
      },
      "mongo_delete_scope": {
        "x": 925,
        "y": 469
      }
    },
    "nodes": [
      {
        "x": 600,
        "y": 815
      },
      {
        "x": 285,
        "y": 477
      },
      {
        "x": 650,
        "y": 472
      },
      {
        "x": 925,
        "y": 642
      }
    ],
    "edges": [
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        0,
        3
      ]
    ],
    "floor": [
      [
        {
          "x": 125,
          "y": 300
        },
        {
          "x": 1075,
          "y": 300
        },
        {
          "x": 1075,
          "y": 840
        },
        {
          "x": 125,
          "y": 840
        }
      ],
      [
        {
          "x": 203,
          "y": 361
        },
        {
          "x": 367,
          "y": 361
        },
        {
          "x": 367,
          "y": 449
        },
        {
          "x": 203,
          "y": 449
        }
      ],
      [
        {
          "x": 568,
          "y": 356
        },
        {
          "x": 732,
          "y": 356
        },
        {
          "x": 732,
          "y": 444
        },
        {
          "x": 568,
          "y": 444
        }
      ],
      [
        {
          "x": 843,
          "y": 526
        },
        {
          "x": 1007,
          "y": 526
        },
        {
          "x": 1007,
          "y": 614
        },
        {
          "x": 843,
          "y": 614
        }
      ]
    ],
    "furniture": [
      {
        "lesson": "mongo_connect_documents",
        "x": 173,
        "y": 251,
        "width": 224,
        "height": 208,
        "art": {
          "id": "repair_bench",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            2,
            627,
            622
          ],
          "sourceSize": [
            659,
            659
          ],
          "offset": [
            16,
            18
          ]
        },
        "object": {
          "id": "pin_socket",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            567,
            127,
            134,
            135
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            6,
            5
          ]
        },
        "surface": [
          0.5,
          0.325
        ]
      },
      {
        "lesson": "mongo_filter_update",
        "x": 538,
        "y": 246,
        "width": 224,
        "height": 208,
        "art": {
          "id": "archive_cabinet",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1263,
            2,
            609,
            612
          ],
          "sourceSize": [
            644,
            644
          ],
          "offset": [
            17,
            16
          ]
        },
        "object": {
          "id": "query_cabinet",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1095,
            139,
            116,
            118
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            15,
            14
          ]
        },
        "surface": [
          0.5,
          0.255
        ]
      },
      {
        "lesson": "mongo_delete_scope",
        "x": 813,
        "y": 416,
        "width": 224,
        "height": 208,
        "art": {
          "id": "archive_cabinet",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1263,
            2,
            609,
            612
          ],
          "sourceSize": [
            644,
            644
          ],
          "offset": [
            17,
            16
          ]
        },
        "object": {
          "id": "guarded_lockbox",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            146,
            146,
            122,
            101
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            19,
            19
          ]
        },
        "surface": [
          0.5,
          0.255
        ]
      }
    ]
  },
  "complete_http": {
    "art": "/assets/shared/room-service.webp",
    "overlay": "",
    "start": {
      "x": 600,
      "y": 815
    },
    "points": {
      "http_resource_contract": {
        "x": 270,
        "y": 512
      },
      "http_wire_headers": {
        "x": 840,
        "y": 487
      },
      "http_methods_lifecycle": {
        "x": 330,
        "y": 732
      },
      "rest_mongo_reads": {
        "x": 330,
        "y": 732
      },
      "rest_validated_writes": {
        "x": 270,
        "y": 512
      },
      "rest_client_delivery": {
        "x": 840,
        "y": 487
      }
    },
    "anchors": {
      "http_resource_contract": {
        "x": 270,
        "y": 347
      },
      "http_wire_headers": {
        "x": 840,
        "y": 312
      },
      "http_methods_lifecycle": {
        "x": 330,
        "y": 565
      },
      "rest_mongo_reads": {
        "x": 330,
        "y": 565
      },
      "rest_validated_writes": {
        "x": 270,
        "y": 347
      },
      "rest_client_delivery": {
        "x": 840,
        "y": 312
      }
    },
    "nodes": [
      {
        "x": 600,
        "y": 815
      },
      {
        "x": 270,
        "y": 512
      },
      {
        "x": 840,
        "y": 487
      },
      {
        "x": 330,
        "y": 732
      },
      {
        "x": 330,
        "y": 732
      },
      {
        "x": 270,
        "y": 512
      },
      {
        "x": 840,
        "y": 487
      }
    ],
    "edges": [
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        0,
        3
      ],
      [
        0,
        4
      ],
      [
        0,
        5
      ],
      [
        0,
        6
      ]
    ],
    "floor": [
      [
        {
          "x": 125,
          "y": 300
        },
        {
          "x": 1075,
          "y": 300
        },
        {
          "x": 1075,
          "y": 840
        },
        {
          "x": 125,
          "y": 840
        }
      ],
      [
        {
          "x": 188,
          "y": 396
        },
        {
          "x": 352,
          "y": 396
        },
        {
          "x": 352,
          "y": 484
        },
        {
          "x": 188,
          "y": 484
        }
      ],
      [
        {
          "x": 758,
          "y": 371
        },
        {
          "x": 922,
          "y": 371
        },
        {
          "x": 922,
          "y": 459
        },
        {
          "x": 758,
          "y": 459
        }
      ],
      [
        {
          "x": 248,
          "y": 616
        },
        {
          "x": 412,
          "y": 616
        },
        {
          "x": 412,
          "y": 704
        },
        {
          "x": 248,
          "y": 704
        }
      ]
    ],
    "furniture": [
      {
        "lesson": "http_resource_contract",
        "x": 158,
        "y": 286,
        "width": 224,
        "height": 208,
        "art": {
          "id": "narrow_console",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            633,
            2,
            626,
            608
          ],
          "sourceSize": [
            658,
            658
          ],
          "offset": [
            16,
            25
          ]
        },
        "object": {
          "id": "document_stand",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1216,
            2,
            129,
            116
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            3,
            14
          ]
        },
        "surface": [
          0.5,
          0.29500000000000004
        ],
        "slot": 0
      },
      {
        "lesson": "http_wire_headers",
        "x": 728,
        "y": 261,
        "width": 224,
        "height": 208,
        "art": {
          "id": "open_shelf",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            1259,
            627,
            608
          ],
          "sourceSize": [
            659,
            659
          ],
          "offset": [
            16,
            25
          ]
        },
        "object": {
          "id": "sequence_rack",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1612,
            2,
            128,
            108
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            11,
            15
          ]
        },
        "surface": [
          0.5,
          0.245
        ],
        "slot": 1
      },
      {
        "lesson": "http_methods_lifecycle",
        "x": 218,
        "y": 506,
        "width": 224,
        "height": 208,
        "art": {
          "id": "sorting_counter",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1239,
            618,
            611,
            547
          ],
          "sourceSize": [
            643,
            643
          ],
          "offset": [
            16,
            48
          ]
        },
        "object": {
          "id": "shallow_tray",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            138,
            140,
            113
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            2,
            23
          ]
        },
        "surface": [
          0.5,
          0.28500000000000003
        ],
        "slot": 2
      },
      {
        "lesson": "rest_mongo_reads",
        "x": 218,
        "y": 506,
        "width": 224,
        "height": 208,
        "art": {
          "id": "sorting_counter",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1239,
            618,
            611,
            547
          ],
          "sourceSize": [
            643,
            643
          ],
          "offset": [
            16,
            48
          ]
        },
        "object": {
          "id": "lock_socket",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1612,
            114,
            119,
            127
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            14,
            7
          ]
        },
        "surface": [
          0.5,
          0.28500000000000003
        ],
        "slot": 2
      },
      {
        "lesson": "rest_validated_writes",
        "x": 158,
        "y": 286,
        "width": 224,
        "height": 208,
        "art": {
          "id": "narrow_console",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            633,
            2,
            626,
            608
          ],
          "sourceSize": [
            658,
            658
          ],
          "offset": [
            16,
            25
          ]
        },
        "object": {
          "id": "shallow_tray",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            138,
            140,
            113
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            2,
            23
          ]
        },
        "surface": [
          0.5,
          0.29500000000000004
        ],
        "slot": 0
      },
      {
        "lesson": "rest_client_delivery",
        "x": 728,
        "y": 261,
        "width": 224,
        "height": 208,
        "art": {
          "id": "open_shelf",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            1259,
            627,
            608
          ],
          "sourceSize": [
            659,
            659
          ],
          "offset": [
            16,
            25
          ]
        },
        "object": {
          "id": "sequence_rack",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1612,
            2,
            128,
            108
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            11,
            15
          ]
        },
        "surface": [
          0.5,
          0.245
        ],
        "slot": 1
      }
    ],
    "landmarks": [
      {
        "label": "东岸服务站",
        "x": 600,
        "y": 244,
        "width": 110,
        "art": {
          "id": "letter_slot_box",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            403,
            499,
            125,
            130
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            11,
            9
          ]
        }
      }
    ]
  },
  "complete_rest": {
    "art": "/assets/shared/room-service.webp",
    "overlay": "",
    "start": {
      "x": 600,
      "y": 815
    },
    "points": {
      "http_resource_contract": {
        "x": 270,
        "y": 512
      },
      "http_wire_headers": {
        "x": 840,
        "y": 487
      },
      "http_methods_lifecycle": {
        "x": 330,
        "y": 732
      },
      "rest_mongo_reads": {
        "x": 330,
        "y": 732
      },
      "rest_validated_writes": {
        "x": 270,
        "y": 512
      },
      "rest_client_delivery": {
        "x": 840,
        "y": 487
      }
    },
    "anchors": {
      "http_resource_contract": {
        "x": 270,
        "y": 347
      },
      "http_wire_headers": {
        "x": 840,
        "y": 312
      },
      "http_methods_lifecycle": {
        "x": 330,
        "y": 565
      },
      "rest_mongo_reads": {
        "x": 330,
        "y": 565
      },
      "rest_validated_writes": {
        "x": 270,
        "y": 347
      },
      "rest_client_delivery": {
        "x": 840,
        "y": 312
      }
    },
    "nodes": [
      {
        "x": 600,
        "y": 815
      },
      {
        "x": 270,
        "y": 512
      },
      {
        "x": 840,
        "y": 487
      },
      {
        "x": 330,
        "y": 732
      },
      {
        "x": 330,
        "y": 732
      },
      {
        "x": 270,
        "y": 512
      },
      {
        "x": 840,
        "y": 487
      }
    ],
    "edges": [
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        0,
        3
      ],
      [
        0,
        4
      ],
      [
        0,
        5
      ],
      [
        0,
        6
      ]
    ],
    "floor": [
      [
        {
          "x": 125,
          "y": 300
        },
        {
          "x": 1075,
          "y": 300
        },
        {
          "x": 1075,
          "y": 840
        },
        {
          "x": 125,
          "y": 840
        }
      ],
      [
        {
          "x": 188,
          "y": 396
        },
        {
          "x": 352,
          "y": 396
        },
        {
          "x": 352,
          "y": 484
        },
        {
          "x": 188,
          "y": 484
        }
      ],
      [
        {
          "x": 758,
          "y": 371
        },
        {
          "x": 922,
          "y": 371
        },
        {
          "x": 922,
          "y": 459
        },
        {
          "x": 758,
          "y": 459
        }
      ],
      [
        {
          "x": 248,
          "y": 616
        },
        {
          "x": 412,
          "y": 616
        },
        {
          "x": 412,
          "y": 704
        },
        {
          "x": 248,
          "y": 704
        }
      ]
    ],
    "furniture": [
      {
        "lesson": "http_resource_contract",
        "x": 158,
        "y": 286,
        "width": 224,
        "height": 208,
        "art": {
          "id": "narrow_console",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            633,
            2,
            626,
            608
          ],
          "sourceSize": [
            658,
            658
          ],
          "offset": [
            16,
            25
          ]
        },
        "object": {
          "id": "document_stand",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1216,
            2,
            129,
            116
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            3,
            14
          ]
        },
        "surface": [
          0.5,
          0.29500000000000004
        ],
        "slot": 0
      },
      {
        "lesson": "http_wire_headers",
        "x": 728,
        "y": 261,
        "width": 224,
        "height": 208,
        "art": {
          "id": "open_shelf",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            1259,
            627,
            608
          ],
          "sourceSize": [
            659,
            659
          ],
          "offset": [
            16,
            25
          ]
        },
        "object": {
          "id": "sequence_rack",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1612,
            2,
            128,
            108
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            11,
            15
          ]
        },
        "surface": [
          0.5,
          0.245
        ],
        "slot": 1
      },
      {
        "lesson": "http_methods_lifecycle",
        "x": 218,
        "y": 506,
        "width": 224,
        "height": 208,
        "art": {
          "id": "sorting_counter",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1239,
            618,
            611,
            547
          ],
          "sourceSize": [
            643,
            643
          ],
          "offset": [
            16,
            48
          ]
        },
        "object": {
          "id": "shallow_tray",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            138,
            140,
            113
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            2,
            23
          ]
        },
        "surface": [
          0.5,
          0.28500000000000003
        ],
        "slot": 2
      },
      {
        "lesson": "rest_mongo_reads",
        "x": 218,
        "y": 506,
        "width": 224,
        "height": 208,
        "art": {
          "id": "sorting_counter",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1239,
            618,
            611,
            547
          ],
          "sourceSize": [
            643,
            643
          ],
          "offset": [
            16,
            48
          ]
        },
        "object": {
          "id": "lock_socket",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1612,
            114,
            119,
            127
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            14,
            7
          ]
        },
        "surface": [
          0.5,
          0.28500000000000003
        ],
        "slot": 2
      },
      {
        "lesson": "rest_validated_writes",
        "x": 158,
        "y": 286,
        "width": 224,
        "height": 208,
        "art": {
          "id": "narrow_console",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            633,
            2,
            626,
            608
          ],
          "sourceSize": [
            658,
            658
          ],
          "offset": [
            16,
            25
          ]
        },
        "object": {
          "id": "shallow_tray",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            138,
            140,
            113
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            2,
            23
          ]
        },
        "surface": [
          0.5,
          0.29500000000000004
        ],
        "slot": 0
      },
      {
        "lesson": "rest_client_delivery",
        "x": 728,
        "y": 261,
        "width": 224,
        "height": 208,
        "art": {
          "id": "open_shelf",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            1259,
            627,
            608
          ],
          "sourceSize": [
            659,
            659
          ],
          "offset": [
            16,
            25
          ]
        },
        "object": {
          "id": "sequence_rack",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1612,
            2,
            128,
            108
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            11,
            15
          ]
        },
        "surface": [
          0.5,
          0.245
        ],
        "slot": 1
      }
    ],
    "landmarks": [
      {
        "label": "东岸服务站",
        "x": 600,
        "y": 244,
        "width": 110,
        "art": {
          "id": "letter_slot_box",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            403,
            499,
            125,
            130
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            11,
            9
          ]
        }
      }
    ]
  },
  "complete_capstone": {
    "art": "/assets/shared/room-plaza.webp",
    "overlay": "",
    "start": {
      "x": 600,
      "y": 815
    },
    "points": {
      "capstone_manifest": {
        "x": 285,
        "y": 477
      },
      "capstone_failure_repair": {
        "x": 650,
        "y": 472
      },
      "capstone_independent_delivery": {
        "x": 925,
        "y": 642
      }
    },
    "anchors": {
      "capstone_manifest": {
        "x": 285,
        "y": 322
      },
      "capstone_failure_repair": {
        "x": 650,
        "y": 314
      },
      "capstone_independent_delivery": {
        "x": 925,
        "y": 480
      }
    },
    "nodes": [
      {
        "x": 600,
        "y": 815
      },
      {
        "x": 285,
        "y": 477
      },
      {
        "x": 650,
        "y": 472
      },
      {
        "x": 925,
        "y": 642
      }
    ],
    "edges": [
      [
        0,
        1
      ],
      [
        0,
        2
      ],
      [
        0,
        3
      ]
    ],
    "floor": [
      [
        {
          "x": 120,
          "y": 300
        },
        {
          "x": 1080,
          "y": 300
        },
        {
          "x": 1080,
          "y": 600
        },
        {
          "x": 1020,
          "y": 640
        },
        {
          "x": 995,
          "y": 700
        },
        {
          "x": 980,
          "y": 760
        },
        {
          "x": 960,
          "y": 835
        },
        {
          "x": 210,
          "y": 835
        },
        {
          "x": 170,
          "y": 780
        },
        {
          "x": 145,
          "y": 700
        },
        {
          "x": 120,
          "y": 650
        }
      ],
      [
        {
          "x": 203,
          "y": 361
        },
        {
          "x": 367,
          "y": 361
        },
        {
          "x": 367,
          "y": 449
        },
        {
          "x": 203,
          "y": 449
        }
      ],
      [
        {
          "x": 568,
          "y": 356
        },
        {
          "x": 732,
          "y": 356
        },
        {
          "x": 732,
          "y": 444
        },
        {
          "x": 568,
          "y": 444
        }
      ],
      [
        {
          "x": 843,
          "y": 526
        },
        {
          "x": 1007,
          "y": 526
        },
        {
          "x": 1007,
          "y": 614
        },
        {
          "x": 843,
          "y": 614
        }
      ]
    ],
    "furniture": [
      {
        "lesson": "capstone_manifest",
        "x": 173,
        "y": 251,
        "width": 224,
        "height": 208,
        "art": {
          "id": "writing_desk",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1239,
            1169,
            610,
            588
          ],
          "sourceSize": [
            642,
            642
          ],
          "offset": [
            16,
            27
          ]
        },
        "object": {
          "id": "shallow_tray",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            138,
            140,
            113
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            2,
            23
          ]
        },
        "surface": [
          0.5,
          0.34
        ]
      },
      {
        "lesson": "capstone_failure_repair",
        "x": 538,
        "y": 246,
        "width": 224,
        "height": 208,
        "art": {
          "id": "repair_bench",
          "url": "/assets/shared/furniture-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            2,
            627,
            622
          ],
          "sourceSize": [
            659,
            659
          ],
          "offset": [
            16,
            18
          ]
        },
        "object": {
          "id": "link_bracket",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            284,
            125,
            132,
            137
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            5,
            3
          ]
        },
        "surface": [
          0.5,
          0.325
        ]
      },
      {
        "lesson": "capstone_independent_delivery",
        "x": 813,
        "y": 416,
        "width": 224,
        "height": 208,
        "art": {
          "id": "display_pedestal",
          "url": "/assets/shared/furniture-02.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            2,
            597,
            578,
            594
          ],
          "sourceSize": [
            626,
            626
          ],
          "offset": [
            24,
            16
          ]
        },
        "object": {
          "id": "lock_socket",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            1612,
            114,
            119,
            127
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            14,
            7
          ]
        },
        "surface": [
          0.5,
          0.31
        ]
      }
    ],
    "landmarks": [
      {
        "label": "接应船的补给",
        "x": 656,
        "y": 250,
        "width": 151,
        "art": {
          "id": "cargo_rack",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            427,
            2,
            136,
            137
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            3,
            3
          ]
        }
      },
      {
        "label": "东岸交接旗",
        "x": 843,
        "y": 247,
        "width": 119,
        "art": {
          "id": "terminal_flag",
          "url": "/assets/shared/map-props-01.webp",
          "pageSize": [
            2048,
            2048
          ],
          "frame": [
            282,
            266,
            114,
            135
          ],
          "sourceSize": [
            144,
            144
          ],
          "offset": [
            24,
            3
          ]
        }
      }
    ]
  }
};
