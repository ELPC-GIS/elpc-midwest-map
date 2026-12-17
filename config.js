window.ELPC_CONFIG = {
 "title": "ELPC: Our Impact Across the Midwest",
 "initialBounds": [
  [
   41.54112193484356,
   -91.8051507760086
  ],
  [
   45.104210853221325,
   -82.50522401819858
  ]
 ],
 "layers": [
  {
   "id": "ELPC_States",
   "title": "ELPC States",
   "group": "Context",
   "order": 0,
   "visible": true,
   "opacity": 0.75,
   "minZoom": null,
   "maxZoom": 6.275623737833076,
   "renderer": {
    "type": "unique",
    "field": "STATE",
    "values": {
     "Illinois": {
      "label": "Illinois",
      "symbol": {
       "kind": "poly",
       "fill": "rgba(0,140,94,1.0)",
       "stroke": {
        "color": "rgba(153,153,153,0.251)",
        "width": 2.669333333333333
       }
      }
     },
     "Indiana": {
      "label": "Indiana",
      "symbol": {
       "kind": "poly",
       "fill": "rgba(117,222,67,1.0)",
       "stroke": {
        "color": "rgba(153,153,153,0.251)",
        "width": 2.669333333333333
       }
      }
     },
     "Iowa": {
      "label": "Iowa",
      "symbol": {
       "kind": "poly",
       "fill": "rgba(82,204,82,1.0)",
       "stroke": {
        "color": "rgba(153,153,153,0.251)",
        "width": 2.669333333333333
       }
      }
     },
     "Michigan": {
      "label": "Michigan",
      "symbol": {
       "kind": "poly",
       "fill": "rgba(84,153,77,1.0)",
       "stroke": {
        "color": "rgba(153,153,153,0.251)",
        "width": 2.669333333333333
       }
      }
     },
     "Ohio": {
      "label": "Ohio",
      "symbol": {
       "kind": "poly",
       "fill": "rgba(163,249,160,1.0)",
       "stroke": {
        "color": "rgba(153,153,153,0.251)",
        "width": 2.669333333333333
       }
      }
     },
     "Wisconsin": {
      "label": "Wisconsin",
      "symbol": {
       "kind": "poly",
       "fill": "rgba(0,191,175,1.0)",
       "stroke": {
        "color": "rgba(153,153,153,0.251)",
        "width": 2.669333333333333
       }
      }
     }
    },
    "default": null,
    "scaleOutline": [
     [
      5.959784068352428,
      2.669333333333333
     ],
     [
      4.315927817870825,
      1.3346666666666664
     ],
     [
      2.3159278178708247,
      0.6673333333333332
     ],
     [
      1.3159278178708247,
      0.0
     ]
    ]
   },
   "popup": {
    "titleField": "PROJECT_ID",
    "fields": [
     [
      "PROJECT",
      "Project"
     ],
     [
      "DESCRIPTION",
      "Description"
     ],
     [
      "IMPACT",
      "Impact"
     ],
     [
      "DETAILS",
      "Details"
     ]
    ]
   }
  },
  {
   "id": "Driftless_Area",
   "title": "Driftless Area",
   "group": "Regional",
   "order": 1,
   "visible": true,
   "opacity": 0.25,
   "minZoom": 6.971710885517998,
   "maxZoom": null,
   "renderer": {
    "type": "simple",
    "symbol": {
     "kind": "poly",
     "fill": "rgba(0,255,170,0.251)",
     "stroke": {
      "color": "rgba(0,0,0,1.0)",
      "width": 1.0
     }
    }
   },
   "labels": [
    {
     "field": "ISSUE_AREA",
     "minZoom": null,
     "maxZoom": 8.055706800614644,
     "size": 18.0,
     "weight": "normal",
     "color": "rgba(38,38,38,1.0)",
     "halo": "rgba(247,247,247,1.0)",
     "haloSize": 1.0
    }
   ],
   "popup": {
    "titleField": "PROJECT_ID",
    "fields": [
     [
      "PROJECT",
      "Project"
     ],
     [
      "FEATURE",
      "Site / Feature"
     ],
     [
      "STATE",
      "State"
     ],
     [
      "PROJ_STATUS",
      "Project Status"
     ],
     [
      "SITE_STATUS",
      "Site Status"
     ],
     [
      "REGION",
      "Region"
     ],
     [
      "CITY",
      "City"
     ],
     [
      "GEO_TYPE",
      "Geography Type"
     ],
     [
      "CATEGORY",
      "Category"
     ],
     [
      "ISSUE_AREA",
      "Issue Area"
     ],
     [
      "DESCRIPTION",
      "Description"
     ],
     [
      "IMPACT",
      "Impact"
     ],
     [
      "DETAILS",
      "Details"
     ],
     [
      "ELPC_FLAG",
      "ELPC Highlight"
     ],
     [
      "SOURCE",
      "Data Source"
     ]
    ]
   }
  },
  {
   "id": "IL001_Great_Lakes",
   "title": "Lake Michigan (Great Lakes)",
   "group": "Illinois",
   "order": 2,
   "visible": true,
   "opacity": 0.5,
   "minZoom": 6.665847674417737,
   "maxZoom": null,
   "renderer": {
    "type": "simple",
    "symbol": {
     "kind": "poly",
     "fill": "rgba(120,180,230,1)",
     "stroke": {
      "color": "rgba(70,130,190,1)",
      "width": 0.75
     }
    }
   },
   "popup": {
    "titleField": "PROJECT_ID",
    "fields": [
     [
      "PROJECT",
      "Project"
     ],
     [
      "STATE",
      "State"
     ],
     [
      "DESCRIPTION",
      "Description"
     ],
     [
      "IMPACT",
      "Impact"
     ]
    ]
   }
  },
  {
   "id": "IL002_Toxic_Dump_to_Park",
   "title": "Toxic Dump to Lakefront Park",
   "group": "Illinois",
   "order": 3,
   "visible": true,
   "opacity": 1,
   "minZoom": 10.783478428666047,
   "maxZoom": null,
   "renderer": {
    "type": "simple",
    "symbol": {
     "kind": "poly",
     "fill": "rgba(108,192,103,1.0)",
     "stroke": {
      "color": "rgba(0,0,0,1.0)",
      "width": 0.7506666666666666
     }
    }
   },
   "labels": [
    {
     "field": "PROJECT",
     "minZoom": 11.445975463498694,
     "maxZoom": 13.647643074418339,
     "size": 19.0,
     "weight": "normal",
     "color": "rgba(38,38,38,1.0)",
     "halo": "rgba(247,247,247,1.0)",
     "haloSize": 2.0
    }
   ],
   "popup": {
    "titleField": "PROJECT_ID",
    "fields": [
     [
      "PROJECT",
      "Project"
     ],
     [
      "STATE",
      "State"
     ],
     [
      "SITE_STATUS",
      "Site Status"
     ],
     [
      "DESCRIPTION",
      "Description"
     ],
     [
      "IMPACT",
      "Impact"
     ],
     [
      "DETAILS",
      "Details"
     ]
    ]
   }
  },
  {
   "id": "IL003_Data_Centers",
   "title": "Data Centers (statewide)",
   "group": "Illinois",
   "order": 4,
   "visible": true,
   "opacity": 0.5,
   "minZoom": 6.760775098297604,
   "maxZoom": 7.777831156269974,
   "renderer": {
    "type": "simple",
    "symbol": {
     "kind": "poly",
     "fill": "rgba(108,192,103,1.0)",
     "stroke": {
      "color": "rgba(0,0,0,1.0)",
      "width": 0.0,
      "dash": null
     }
    }
   },
   "labels": [
    {
     "field": "PROJECT",
     "minZoom": 6.760775098297604,
     "maxZoom": 7.777831156269974,
     "size": 22.0,
     "weight": "normal",
     "color": "rgba(38,38,38,1.0)",
     "halo": "rgba(247,247,247,1.0)",
     "haloSize": 1.0
    }
   ],
   "popup": {
    "titleField": "PROJECT_ID",
    "fields": [
     [
      "PROJECT",
      "Project"
     ],
     [
      "STATE",
      "State"
     ],
     [
      "DESCRIPTION",
      "Description"
     ],
     [
      "IMPACT",
      "Impact"
     ]
    ]
   }
  },
  {
   "id": "IL004_Wetlands",
   "title": "Wetlands",
   "group": "Illinois",
   "order": 5,
   "visible": true,
   "opacity": 0.5,
   "minZoom": 10.922905272976205,
   "maxZoom": null,
   "renderer": {
    "type": "simple",
    "symbol": {
     "kind": "poly",
     "fill": "rgba(0,255,157,1.0)",
     "stroke": {
      "color": "rgba(110,110,110,1.0)",
      "width": 0.9333333333333332,
      "dash": null
     }
    }
   },
   "popup": {
    "titleField": "PROJECT_ID",
    "fields": [
     [
      "PROJECT",
      "Project"
     ],
     [
      "STATE",
      "State"
     ],
     [
      "DESCRIPTION",
      "Description"
     ],
     [
      "IMPACT",
      "Impact"
     ]
    ]
   }
  },
  {
   "id": "IL006_CTA_Lines",
   "title": "CTA Rail Lines",
   "group": "Illinois",
   "order": 6,
   "visible": true,
   "opacity": 1,
   "minZoom": 10.71950526179418,
   "maxZoom": null,
   "renderer": {
    "type": "unique",
    "field": "FEATURE",
    "values": {
     "CTA Blue Line (O'Hare)": {
      "label": "CTA Blue Line (O'Hare)",
      "symbol": {
       "kind": "line",
       "stroke": {
        "color": "rgba(80,158,237,1.0)",
        "width": 5.250666666666667,
        "dash": null
       }
      }
     },
     "CTA Green Line": {
      "label": "CTA Green Line",
      "symbol": {
       "kind": "line",
       "stroke": {
        "color": "rgba(79,189,0,1.0)",
        "width": 5.250666666666667,
        "dash": null
       }
      }
     },
     "CTA Red Line": {
      "label": "CTA Red Line",
      "symbol": {
       "kind": "line",
       "stroke": {
        "color": "rgba(255,0,0,1.0)",
        "width": 5.250666666666667,
        "dash": null
       }
      }
     },
     "CTA Red, Purple Line": {
      "label": "CTA Red, Purple Line",
      "symbol": {
       "kind": "line",
       "stroke": {
        "color": "rgba(158,85,156,1.0)",
        "width": 5.253333333333333,
        "dash": null
       }
      }
     },
     "CTA Brown Line": {
      "label": "CTA Brown Line",
      "symbol": {
       "kind": "line",
       "stroke": {
        "color": "rgba(115,59,0,1.0)",
        "width": 5.250666666666667,
        "dash": null
       }
      }
     },
     "CTA Pink Line": {
      "label": "CTA Pink Line",
      "symbol": {
       "kind": "line",
       "stroke": {
        "color": "rgba(255,0,225,1.0)",
        "width": 5.250666666666667,
        "dash": null
       }
      }
     },
     "CTA Blue Line (Forest Park)": {
      "label": "CTA Blue Line (Forest Park)",
      "symbol": {
       "kind": "line",
       "stroke": {
        "color": "rgba(0,172,199,1.0)",
        "width": 5.250666666666667,
        "dash": null
       }
      }
     },
     "CTA Purple Line": {
      "label": "CTA Purple Line",
      "symbol": {
       "kind": "line",
       "stroke": {
        "color": "rgba(187,0,255,1.0)",
        "width": 5.250666666666667,
        "dash": null
       }
      }
     },
     "CTA Orange Line": {
      "label": "CTA Orange Line",
      "symbol": {
       "kind": "line",
       "stroke": {
        "color": "rgba(255,128,0,1.0)",
        "width": 5.250666666666667,
        "dash": null
       }
      }
     },
     "CTA Brown, Purple (Express), Red": {
      "label": "CTA Brown, Purple (Express), Red",
      "symbol": {
       "kind": "line",
       "stroke": {
        "color": "rgba(255,0,0,1.0)",
        "width": 5.250666666666667,
        "dash": null
       }
      }
     },
     "CTA Red Line Extension": {
      "label": "CTA Red Line Extension",
      "symbol": {
       "kind": "line",
       "stroke": {
        "color": "rgba(106,181,117,1.0)",
        "width": 2.0,
        "dash": null
       }
      }
     },
     "CTA Green, Orange": {
      "label": "CTA Green, Orange",
      "symbol": {
       "kind": "line",
       "stroke": {
        "color": "rgba(203,114,96,1.0)",
        "width": 2.0,
        "dash": null
       }
      }
     },
     "CTA Green, Pink": {
      "label": "CTA Green, Pink",
      "symbol": {
       "kind": "line",
       "stroke": {
        "color": "rgba(190,98,108,1.0)",
        "width": 2.0,
        "dash": null
       }
      }
     },
     "CTA Brown, Orange, Pink, Purple (Express)": {
      "label": "CTA Brown, Orange, Pink, Purple (Express)",
      "symbol": {
       "kind": "line",
       "stroke": {
        "color": "rgba(127,127,127,1.0)",
        "width": 2.0,
        "dash": null
       }
      }
     },
     "CTA Brown, Green, Orange, Pink, Purple (Exp)": {
      "label": "CTA Brown, Green, Orange, Pink, Purple (Exp)",
      "symbol": {
       "kind": "line",
       "stroke": {
        "color": "rgba(181,71,121,1.0)",
        "width": 2.0,
        "dash": null
       }
      }
     },
     "CTA Yellow Line": {
      "label": "CTA Yellow Line",
      "symbol": {
       "kind": "line",
       "stroke": {
        "color": "rgba(253,196,109,1.0)",
        "width": 2.0,
        "dash": null
       }
      }
     },
     "CTA Brown, Purple": {
      "label": "CTA Brown, Purple",
      "symbol": {
       "kind": "line",
       "stroke": {
        "color": "rgba(161,96,0,1.0)",
        "width": 6.250666666666666,
        "dash": null
       }
      }
     }
    },
    "default": null,
    "scaleSize": [
     [
      18.00000000012142,
      14.001493333333332
     ],
     [
      15.000000000001569,
      7.000746666666666
     ],
     [
      12.000000000001569,
      5.25056
     ],
     [
      8.999999999999694,
      3.500373333333333
     ]
    ]
   },
   "popup": {
    "titleField": "PROJECT_ID",
    "fields": [
     [
      "PROJECT",
      "Project"
     ],
     [
      "FEATURE",
      "Site / Feature"
     ],
     [
      "STATE",
      "State"
     ],
     [
      "DESCRIPTION",
      "Description"
     ],
     [
      "IMPACT",
      "Impact"
     ]
    ]
   }
  },
  {
   "id": "IN_Grand_Calumet_AOC",
   "title": "Grand Calumet River AOC",
   "group": "Indiana",
   "order": 7,
   "visible": true,
   "opacity": 1,
   "minZoom": 8.806187230609948,
   "maxZoom": null,
   "renderer": {
    "type": "simple",
    "symbol": {
     "kind": "poly",
     "fill": null,
     "stroke": null,
     "hatch": {
      "color": "rgba(255,71,71,1.0)",
      "width": 2.0,
      "angle": 45,
      "sep": 4.0
     }
    }
   },
   "popup": {
    "titleField": "PROJECT_ID",
    "fields": [
     [
      "PROJECT",
      "Project"
     ],
     [
      "FEATURE",
      "Site / Feature"
     ],
     [
      "STATE",
      "State"
     ],
     [
      "DESCRIPTION",
      "Description"
     ],
     [
      "IMPACT",
      "Impact"
     ],
     [
      "DETAILS",
      "Details"
     ]
    ]
   }
  },
  {
   "id": "MI_Great_Lakes_AOCs",
   "title": "Great Lakes Areas of Concern",
   "group": "Michigan",
   "order": 8,
   "visible": true,
   "opacity": 0.5,
   "minZoom": 7.8176774912177605,
   "maxZoom": null,
   "renderer": {
    "type": "simple",
    "symbol": {
     "kind": "poly",
     "fill": null,
     "stroke": null,
     "hatch": {
      "color": "rgba(255,71,71,1.0)",
      "width": 1.3333333333333333,
      "angle": 45,
      "sep": 5.333333333333333
     }
    }
   },
   "popup": {
    "titleField": "PROJECT_ID",
    "fields": [
     [
      "FEATURE",
      "Site / Feature"
     ],
     [
      "STATE",
      "State"
     ],
     [
      "SITE_STATUS",
      "Site Status"
     ],
     [
      "DESCRIPTION",
      "Description"
     ],
     [
      "IMPACT",
      "Impact"
     ],
     [
      "DETAILS",
      "Details"
     ]
    ]
   }
  },
  {
   "id": "MI_Kirtlands_Warbler",
   "title": "Kirtland's Warbler Habitat",
   "group": "Michigan",
   "order": 9,
   "visible": true,
   "opacity": 1,
   "minZoom": 9.795834462254676,
   "maxZoom": null,
   "renderer": {
    "type": "simple",
    "symbol": {
     "kind": "poly",
     "fill": "rgba(108,192,103,1.0)",
     "stroke": {
      "color": "rgba(0,0,0,1.0)",
      "width": 0.7506666666666666
     }
    }
   },
   "labels": [
    {
     "field": "PROJECT",
     "minZoom": 10.400792078366631,
     "maxZoom": 13.034219723119213,
     "size": 21.0,
     "weight": "normal",
     "color": "rgba(38,38,38,1.0)",
     "halo": "rgba(247,247,247,1.0)",
     "haloSize": 1.0
    }
   ],
   "popup": {
    "titleField": "PROJECT_ID",
    "fields": [
     [
      "PROJECT",
      "Project"
     ],
     [
      "STATE",
      "State"
     ],
     [
      "SITE_STATUS",
      "Site Status"
     ],
     [
      "DESCRIPTION",
      "Description"
     ],
     [
      "IMPACT",
      "Impact"
     ],
     [
      "DETAILS",
      "Details"
     ]
    ]
   }
  },
  {
   "id": "MI_Silver_Branch_Logging",
   "title": "Silver Branch Logging Area",
   "group": "Michigan",
   "order": 10,
   "visible": true,
   "opacity": 0.25,
   "minZoom": 6.916015894081078,
   "maxZoom": null,
   "renderer": {
    "type": "simple",
    "symbol": {
     "kind": "poly",
     "fill": null,
     "stroke": null,
     "hatch": {
      "color": "rgba(255,0,0,1.0)",
      "width": 1.3333333333333333,
      "angle": 45,
      "sep": 5.333333333333333
     }
    }
   },
   "labels": [
    {
     "field": "PROJECT",
     "minZoom": 7.0788285826024016,
     "maxZoom": 11.226744178802987,
     "size": 22.0,
     "weight": "normal",
     "color": "rgba(38,38,38,1.0)",
     "halo": "rgba(247,247,247,1.0)",
     "haloSize": 1.0
    }
   ],
   "popup": {
    "titleField": "PROJECT_ID",
    "fields": [
     [
      "PROJECT",
      "Project"
     ],
     [
      "FEATURE",
      "Site / Feature"
     ],
     [
      "STATE",
      "State"
     ],
     [
      "SITE_STATUS",
      "Site Status"
     ],
     [
      "DESCRIPTION",
      "Description"
     ],
     [
      "IMPACT",
      "Impact"
     ],
     [
      "DETAILS",
      "Details"
     ]
    ]
   }
  },
  {
   "id": "OH_Western_Lake_Erie_Basin",
   "title": "Western Lake Erie Basin",
   "group": "Ohio",
   "order": 11,
   "visible": true,
   "opacity": 0.25,
   "minZoom": 6.862391317658707,
   "maxZoom": null,
   "renderer": {
    "type": "simple",
    "symbol": {
     "kind": "poly",
     "fill": "rgba(60,130,210,1)",
     "stroke": {
      "color": "rgba(30,80,150,1)",
      "width": 1
     }
    }
   },
   "labels": [
    {
     "field": "PROJECT",
     "minZoom": null,
     "maxZoom": 7.353601201070435,
     "size": 15.0,
     "weight": "normal",
     "color": "rgba(38,38,38,1.0)",
     "halo": "rgba(247,247,247,1.0)",
     "haloSize": 1.0
    }
   ],
   "popup": {
    "titleField": "PROJECT_ID",
    "fields": [
     [
      "PROJECT",
      "Project"
     ],
     [
      "FEATURE",
      "Site / Feature"
     ],
     [
      "STATE",
      "State"
     ],
     [
      "SITE_STATUS",
      "Site Status"
     ],
     [
      "ISSUE_AREA",
      "Issue Area"
     ],
     [
      "DESCRIPTION",
      "Description"
     ],
     [
      "IMPACT",
      "Impact"
     ],
     [
      "DETAILS",
      "Details"
     ]
    ]
   }
  },
  {
   "id": "OH_Great_Lakes_AOCs",
   "title": "Great Lakes Areas of Concern",
   "group": "Ohio",
   "order": 12,
   "visible": true,
   "opacity": 0.5,
   "minZoom": 6.712530764808658,
   "maxZoom": null,
   "renderer": {
    "type": "simple",
    "symbol": {
     "kind": "poly",
     "fill": null,
     "stroke": null,
     "hatch": {
      "color": "rgba(255,0,0,1.0)",
      "width": 1.3333333333333333,
      "angle": 45,
      "sep": 5.333333333333333
     }
    }
   },
   "popup": {
    "titleField": "PROJECT_ID",
    "fields": [
     [
      "PROJECT",
      "Project"
     ],
     [
      "FEATURE",
      "Site / Feature"
     ],
     [
      "STATE",
      "State"
     ],
     [
      "DESCRIPTION",
      "Description"
     ],
     [
      "IMPACT",
      "Impact"
     ],
     [
      "DETAILS",
      "Details"
     ]
    ]
   }
  },
  {
   "id": "Regional_Chicago_Ozone_Area",
   "title": "Chicago Ozone Nonattainment Area",
   "group": "Regional",
   "order": 13,
   "visible": true,
   "opacity": 0.1,
   "minZoom": 7.8187407453736215,
   "maxZoom": null,
   "renderer": {
    "type": "simple",
    "symbol": {
     "kind": "poly",
     "fill": "rgba(183,0,255,1.0)",
     "stroke": {
      "color": "rgba(110,110,110,1.0)",
      "width": 0.9333333333333332,
      "dash": null
     }
    }
   },
   "popup": {
    "titleField": "PROJECT_ID",
    "fields": [
     [
      "PROJECT",
      "Project"
     ],
     [
      "STATE",
      "State"
     ],
     [
      "FEATURE",
      "Site / Feature"
     ],
     [
      "SITE_STATUS",
      "Site Status"
     ],
     [
      "DESCRIPTION",
      "Description"
     ],
     [
      "IMPACT",
      "Impact"
     ],
     [
      "DETAILS",
      "Details"
     ]
    ]
   }
  },
  {
   "id": "Regional_Electric_School_Buses",
   "title": "Electric School Buses",
   "group": "Regional",
   "order": 14,
   "visible": true,
   "opacity": 1,
   "minZoom": 7.688600734059661,
   "maxZoom": null,
   "renderer": {
    "type": "classBreaks",
    "field": "BUS_TOTAL",
    "background": {
     "kind": "poly",
     "fill": "rgba(0,0,0,0.0)",
     "stroke": {
      "color": "rgba(0,0,0,0.0)",
      "width": 1.0
     }
    },
    "breaks": [
     {
      "max": 9007199254740991,
      "label": null,
      "symbol": {
       "kind": "point",
       "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16.20 16.20\"><path d=\"M15.90,8.10 L15.78,6.74 L15.43,5.43 L14.85,4.20 L14.07,3.08 L13.12,2.13 L12.00,1.35 L10.77,0.77 L9.46,0.42 L8.10,0.30 L6.74,0.42 L5.43,0.77 L4.20,1.35 L3.08,2.13 L2.13,3.08 L1.35,4.20 L0.77,5.43 L0.42,6.74 L0.30,8.10 L0.42,9.46 L0.77,10.77 L1.35,12.00 L2.13,13.12 L3.08,14.07 L4.20,14.85 L5.43,15.43 L6.74,15.78 L8.10,15.90 L9.46,15.78 L10.77,15.43 L12.00,14.85 L13.12,14.07 L14.07,13.12 L14.85,12.00 L15.43,10.77 L15.78,9.46 L15.90,8.10 L15.90,8.10 Z\" fill=\"rgba(255,230,0,1.0)\" fill-rule=\"evenodd\" stroke=\"rgba(150,149,149,1.0)\" stroke-width=\"0.30\"/><path d=\"M6.10,4.96 L10.10,4.96 L10.10,5.53 L6.10,5.53 L6.10,4.96 Z M4.96,6.10 L11.24,6.10 L11.24,8.39 L4.96,8.39 L4.96,6.10 Z M10.39,10.10 L10.33,10.09 L10.29,10.08 L10.24,10.06 L10.20,10.03 L10.17,10.00 L10.14,9.96 L10.12,9.91 L10.11,9.87 L10.10,9.81 L10.10,9.24 L10.11,9.19 L10.12,9.15 L10.14,9.10 L10.17,9.06 L10.20,9.03 L10.24,9.00 L10.29,8.97 L10.33,8.96 L10.39,8.96 L10.96,8.96 L11.01,8.96 L11.05,8.97 L11.10,9.00 L11.14,9.03 L11.17,9.06 L11.20,9.10 L11.23,9.15 L11.24,9.19 L11.24,9.24 L11.24,9.81 L11.24,9.87 L11.23,9.91 L11.20,9.96 L11.17,10.00 L11.14,10.03 L11.10,10.06 L11.05,10.08 L11.01,10.09 L10.96,10.10 L10.39,10.10 Z M5.24,10.10 L5.19,10.09 L5.15,10.08 L5.10,10.06 L5.06,10.03 L5.03,10.00 L5.00,9.96 L4.97,9.91 L4.96,9.87 L4.96,9.81 L4.96,9.24 L4.96,9.19 L4.97,9.15 L5.00,9.10 L5.03,9.06 L5.06,9.03 L5.10,9.00 L5.15,8.97 L5.19,8.96 L5.24,8.96 L5.81,8.96 L5.87,8.96 L5.91,8.97 L5.96,9.00 L6.00,9.03 L6.03,9.06 L6.06,9.10 L6.08,9.15 L6.09,9.19 L6.10,9.24 L6.10,9.81 L6.09,9.87 L6.08,9.91 L6.06,9.96 L6.03,10.00 L6.00,10.03 L5.96,10.06 L5.91,10.08 L5.87,10.09 L5.81,10.10 L5.24,10.10 Z M5.81,11.81 L5.87,11.81 L5.91,11.80 L5.96,11.77 L6.00,11.75 L6.03,11.71 L6.06,11.67 L6.08,11.63 L6.09,11.58 L6.10,11.53 L6.10,10.67 L10.10,10.67 L10.10,11.53 L10.11,11.58 L10.12,11.63 L10.14,11.67 L10.17,11.71 L10.20,11.75 L10.24,11.77 L10.29,11.80 L10.33,11.81 L10.39,11.81 L10.96,11.81 L11.01,11.81 L11.05,11.80 L11.10,11.77 L11.14,11.75 L11.17,11.71 L11.20,11.67 L11.23,11.63 L11.24,11.58 L11.24,11.53 L11.24,10.67 L11.81,10.67 L11.81,5.53 L11.75,5.20 L11.55,4.88 L11.21,4.60 L10.76,4.34 L10.18,4.12 L9.52,3.96 L8.81,3.85 L8.10,3.81 L7.39,3.85 L6.68,3.96 L6.02,4.12 L5.44,4.34 L4.99,4.60 L4.65,4.88 L4.45,5.20 L4.39,5.53 L4.39,10.67 L4.96,10.67 L4.96,11.53 L4.96,11.58 L4.97,11.63 L5.00,11.67 L5.03,11.71 L5.06,11.75 L5.10,11.77 L5.15,11.80 L5.19,11.81 L5.24,11.81 L5.81,11.81 Z\" fill=\"rgba(0,0,0,1.0)\" fill-rule=\"evenodd\" stroke=\"none\" stroke-width=\"0.00\"/></svg>",
       "size": 16.200000000000003,
       "base": 12.0
      }
     }
    ],
    "propSize": {
     "field": "BUS_TOTAL",
     "minData": 0,
     "maxData": 105,
     "minSize": [
      [
       19.0006357409763,
       16.0
      ],
      [
       14.64146252034013,
       16.0
      ],
      [
       6.50127728426063,
       4.0
      ],
      [
       -9.959504258622363e-10,
       4.0
      ]
     ],
     "maxSize": [
      [
       19.0006357409763,
       80.0
      ],
      [
       14.64146252034013,
       80.0
      ],
      [
       6.50127728426063,
       50.0
      ],
      [
       -9.959504258622363e-10,
       50.0
      ]
     ]
    },
    "scaleOutline": [
     [
      10.560171488733266,
      2.347091072330863
     ],
     [
      8.916315004433336,
      1.1735455361654314
     ],
     [
      6.916314709908193,
      0.5867727680827157
     ],
     [
      5.916314857170758,
      0.0
     ]
    ]
   },
   "labels": [
    {
     "field": "BUS_TOTAL",
     "minZoom": 10.298819032260903,
     "maxZoom": 11.317844580459969,
     "size": 21.0,
     "weight": "bold",
     "color": "rgba(255,255,255,1.0)",
     "halo": "rgba(0,0,0,1.0)",
     "haloSize": 1.0
    }
   ],
   "popup": {
    "titleField": "PROJECT_ID",
    "fields": [
     [
      "PROJECT",
      "Project"
     ],
     [
      "STATE",
      "State"
     ],
     [
      "FEATURE",
      "Site / Feature"
     ],
     [
      "BUS_TOTAL",
      "Electric Buses"
     ],
     [
      "DESCRIPTION",
      "Description"
     ],
     [
      "IMPACT",
      "Impact"
     ],
     [
      "DETAILS",
      "Details"
     ]
    ]
   }
  },
  {
   "id": "MI_CAFO_Counties",
   "title": "CAFO Focus Counties",
   "group": "Michigan",
   "order": 15,
   "visible": true,
   "opacity": 0.25,
   "minZoom": 7.888495355831363,
   "maxZoom": null,
   "renderer": {
    "type": "simple",
    "symbol": {
     "kind": "poly",
     "fill": "rgba(190,140,70,1)",
     "stroke": {
      "color": "rgba(120,80,30,1)",
      "width": 1
     }
    }
   },
   "popup": {
    "titleField": "PROJECT_ID",
    "fields": [
     [
      "PROJECT",
      "Project"
     ],
     [
      "FEATURE",
      "Site / Feature"
     ],
     [
      "STATE",
      "State"
     ],
     [
      "SITE_STATUS",
      "Site Status"
     ],
     [
      "DESCRIPTION",
      "Description"
     ],
     [
      "IMPACT",
      "Impact"
     ],
     [
      "DETAILS",
      "Details"
     ]
    ]
   }
  },
  {
   "id": "WI_Great_Lakes_AOCs",
   "title": "Great Lakes Areas of Concern",
   "group": "Wisconsin",
   "order": 16,
   "visible": true,
   "opacity": 0.5,
   "minZoom": 9.730322275622694,
   "maxZoom": null,
   "renderer": {
    "type": "simple",
    "symbol": {
     "kind": "poly",
     "fill": null,
     "stroke": null,
     "hatch": {
      "color": "rgba(255,0,0,1.0)",
      "width": 2.0,
      "angle": 45,
      "sep": 4.0
     }
    }
   },
   "popup": {
    "titleField": "PROJECT_ID",
    "fields": [
     [
      "PROJECT",
      "Project"
     ],
     [
      "FEATURE",
      "Site / Feature"
     ],
     [
      "STATE",
      "State"
     ],
     [
      "DESCRIPTION",
      "Description"
     ],
     [
      "IMPACT",
      "Impact"
     ],
     [
      "DETAILS",
      "Details"
     ]
    ]
   }
  },
  {
   "id": "WI_Kewaunee_CAFO_County",
   "title": "Kewaunee County CAFO Area",
   "group": "Wisconsin",
   "order": 17,
   "visible": true,
   "opacity": 0.25,
   "minZoom": 7.8187407453736215,
   "maxZoom": null,
   "renderer": {
    "type": "simple",
    "symbol": {
     "kind": "poly",
     "fill": "rgba(190,140,70,1)",
     "stroke": {
      "color": "rgba(120,80,30,1)",
      "width": 1
     }
    }
   },
   "popup": {
    "titleField": "PROJECT_ID",
    "fields": [
     [
      "PROJECT",
      "Project"
     ],
     [
      "FEATURE",
      "Site / Feature"
     ],
     [
      "STATE",
      "State"
     ],
     [
      "SITE_STATUS",
      "Site Status"
     ],
     [
      "DESCRIPTION",
      "Description"
     ],
     [
      "IMPACT",
      "Impact"
     ],
     [
      "DETAILS",
      "Details"
     ]
    ]
   }
  },
  {
   "id": "IA_Nitrate_Rivers",
   "title": "Nitrate-Impaired Rivers",
   "group": "Iowa",
   "order": 18,
   "visible": true,
   "opacity": 1,
   "minZoom": 8.67809033906609,
   "maxZoom": null,
   "renderer": {
    "type": "simple",
    "symbol": {
     "kind": "line",
     "stroke": {
      "color": "rgba(179,224,200,1.0)",
      "width": 4.0,
      "dash": null
     }
    }
   },
   "popup": {
    "titleField": "PROJECT_ID",
    "fields": [
     [
      "PROJECT",
      "Project"
     ],
     [
      "FEATURE",
      "Site / Feature"
     ],
     [
      "STATE",
      "State"
     ],
     [
      "SITE_STATUS",
      "Site Status"
     ],
     [
      "DESCRIPTION",
      "Description"
     ],
     [
      "IMPACT",
      "Impact"
     ],
     [
      "DETAILS",
      "Details"
     ]
    ]
   }
  },
  {
   "id": "IL006_Rail_Network_1",
   "title": "Rail Network 1",
   "group": "Illinois",
   "order": 19,
   "visible": false,
   "opacity": 1,
   "minZoom": null,
   "maxZoom": null,
   "renderer": {
    "type": "simple",
    "symbol": {
     "kind": "line",
     "stroke": {
      "color": "rgba(104,104,104,1)",
      "width": 1.07
     }
    }
   },
   "popup": {
    "titleField": "PROJECT_ID",
    "fields": [
     [
      "PROJECT",
      "Project"
     ],
     [
      "FEATURE",
      "Site / Feature"
     ],
     [
      "STATE",
      "State"
     ],
     [
      "PROJ_STATUS",
      "Project Status"
     ],
     [
      "SITE_STATUS",
      "Site Status"
     ],
     [
      "REGION",
      "Region"
     ],
     [
      "CITY",
      "City"
     ],
     [
      "GEO_TYPE",
      "Geography Type"
     ],
     [
      "CATEGORY",
      "Category"
     ],
     [
      "ISSUE_AREA",
      "Issue Area"
     ],
     [
      "DESCRIPTION",
      "Description"
     ],
     [
      "IMPACT",
      "Impact"
     ],
     [
      "DETAILS",
      "Details"
     ],
     [
      "ELPC_FLAG",
      "ELPC Highlight"
     ],
     [
      "SOURCE",
      "Data Source"
     ]
    ]
   }
  },
  {
   "id": "IL006_Rail_Network_3",
   "title": "Rail Network 3",
   "group": "Illinois",
   "order": 20,
   "visible": true,
   "opacity": 1,
   "minZoom": 8.807242046560686,
   "maxZoom": null,
   "renderer": {
    "type": "simple",
    "symbol": {
     "kind": "line",
     "stroke": {
      "color": "rgba(104,104,104,1.0)",
      "width": 1.0666666666666667,
      "dash": null
     },
     "ties": {
      "color": "rgba(104,104,104,1.0)",
      "length": 5.333333333333333,
      "width": 0.5333333333333333,
      "spacing": 20.0
     }
    },
    "scaleSize": [
     [
      18.00000000012142,
      16.59259259259168
     ],
     [
      15.000000000001569,
      8.29629629629584
     ],
     [
      12.000000000001569,
      6.22222222222188
     ],
     [
      8.999999999999694,
      4.14814814814792
     ]
    ]
   },
   "popup": {
    "titleField": "PROJECT_ID",
    "fields": [
     [
      "PROJECT",
      "Project"
     ],
     [
      "STATE",
      "State"
     ],
     [
      "DESCRIPTION",
      "Description"
     ],
     [
      "IMPACT",
      "Impact"
     ]
    ]
   }
  },
  {
   "id": "IL007_Bus_Routes",
   "title": "Intercity Bus Routes",
   "group": "Illinois",
   "order": 21,
   "visible": true,
   "opacity": 1,
   "minZoom": 7.688600734059661,
   "maxZoom": null,
   "renderer": {
    "type": "simple",
    "symbol": {
     "kind": "line",
     "stroke": {
      "color": "rgba(131,60,140,1.0)",
      "width": 0.6506666666666666,
      "dash": null
     }
    }
   },
   "popup": {
    "titleField": "PROJECT_ID",
    "fields": [
     [
      "PROJECT",
      "Project"
     ],
     [
      "FEATURE",
      "Site / Feature"
     ],
     [
      "STATE",
      "State"
     ],
     [
      "DESCRIPTION",
      "Description"
     ],
     [
      "IMPACT",
      "Impact"
     ],
     [
      "DETAILS",
      "Details"
     ]
    ]
   }
  },
  {
   "id": "MI_Line5_Pipeline",
   "title": "Line 5 Pipeline",
   "group": "Michigan",
   "order": 22,
   "visible": true,
   "opacity": 1,
   "minZoom": 6.862391317658707,
   "maxZoom": null,
   "renderer": {
    "type": "simple",
    "symbol": {
     "kind": "line",
     "stroke": {
      "color": "rgba(135,36,32,1.0)",
      "width": 1.3333333333333333,
      "dash": [
       5.333333333333333,
       5.333333333333333
      ]
     }
    }
   },
   "popup": {
    "titleField": "PROJECT_ID",
    "fields": [
     [
      "PROJECT",
      "Project"
     ],
     [
      "FEATURE",
      "Site / Feature"
     ],
     [
      "REGION",
      "Region"
     ],
     [
      "DESCRIPTION",
      "Description"
     ],
     [
      "IMPACT",
      "Impact"
     ],
     [
      "DETAILS",
      "Details"
     ]
    ]
   }
  },
  {
   "id": "MI_Line5_Tunnel",
   "title": "Line 5 Tunnel (proposed)",
   "group": "Michigan",
   "order": 23,
   "visible": true,
   "opacity": 1,
   "minZoom": 8.253142173878285,
   "maxZoom": null,
   "renderer": {
    "type": "simple",
    "symbol": {
     "kind": "line",
     "stroke": {
      "color": "rgba(255,0,0,1.0)",
      "width": 3.0666666666666664,
      "dash": null
     }
    }
   },
   "popup": {
    "titleField": "PROJECT_ID",
    "fields": [
     [
      "PROJECT",
      "Project"
     ],
     [
      "FEATURE",
      "Site / Feature"
     ],
     [
      "STATE",
      "State"
     ],
     [
      "SITE_STATUS",
      "Site Status"
     ],
     [
      "DESCRIPTION",
      "Description"
     ],
     [
      "IMPACT",
      "Impact"
     ],
     [
      "DETAILS",
      "Details"
     ]
    ]
   }
  },
  {
   "id": "Regional_Amtrak_Rail",
   "title": "Amtrak Passenger Rail",
   "group": "Regional",
   "order": 24,
   "visible": true,
   "opacity": 1,
   "minZoom": 7.752203807784079,
   "maxZoom": null,
   "renderer": {
    "type": "simple",
    "symbol": {
     "kind": "line",
     "stroke": {
      "color": "rgba(104,104,104,1.0)",
      "width": 1.0666666666666667,
      "dash": null
     },
     "ties": {
      "color": "rgba(104,104,104,1.0)",
      "length": 5.333333333333333,
      "width": 0.5333333333333333,
      "spacing": 20.0
     }
    }
   },
   "popup": {
    "titleField": "PROJECT_ID",
    "fields": [
     [
      "PROJECT",
      "Project"
     ],
     [
      "FEATURE",
      "Site / Feature"
     ],
     [
      "DESCRIPTION",
      "Description"
     ],
     [
      "IMPACT",
      "Impact"
     ],
     [
      "DETAILS",
      "Details"
     ]
    ]
   }
  },
  {
   "id": "IL006_Rail_Network_2",
   "title": "Rail Network 2",
   "group": "Illinois",
   "order": 25,
   "visible": true,
   "opacity": 1,
   "minZoom": 7.688600734059661,
   "maxZoom": null,
   "renderer": {
    "type": "simple",
    "symbol": {
     "kind": "line",
     "stroke": {
      "color": "rgba(104,104,104,1)",
      "width": 1.07
     }
    }
   },
   "popup": {
    "titleField": "PROJECT_ID",
    "fields": [
     [
      "PROJECT",
      "Project"
     ],
     [
      "STATE",
      "State"
     ],
     [
      "DESCRIPTION",
      "Description"
     ],
     [
      "IMPACT",
      "Impact"
     ]
    ]
   }
  },
  {
   "id": "IA_Coal_Plants",
   "title": "Coal Plants",
   "group": "Iowa",
   "order": 26,
   "visible": true,
   "opacity": 1,
   "minZoom": 7.512201977907396,
   "maxZoom": null,
   "renderer": {
    "type": "unique",
    "field": "FEATURE",
    "values": {
     "George Neal North": {
      "label": "George Neal North",
      "symbol": {
       "kind": "point",
       "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 33.75 33.75\"><path d=\"M33.12,16.88 L32.88,14.05 L32.15,11.32 L30.95,8.75 L29.32,6.43 L27.32,4.43 L25.00,2.80 L22.43,1.60 L19.70,0.87 L16.88,0.62 L14.05,0.87 L11.32,1.60 L8.75,2.80 L6.43,4.43 L4.43,6.43 L2.80,8.75 L1.60,11.32 L0.87,14.05 L0.62,16.88 L0.87,19.70 L1.60,22.43 L2.80,25.00 L4.43,27.32 L6.43,29.32 L8.75,30.95 L11.32,32.15 L14.05,32.88 L16.88,33.12 L19.70,32.88 L22.43,32.15 L25.00,30.95 L27.32,29.32 L29.32,27.32 L30.95,25.00 L32.15,22.43 L32.88,19.70 L33.12,16.88 L33.12,16.88 Z\" fill=\"rgba(255,255,255,1.0)\" fill-rule=\"evenodd\" stroke=\"rgba(150,149,149,1.0)\" stroke-width=\"0.63\"/><path d=\"M13.18,19.85 L10.09,19.85 L11.77,15.09 L15.68,15.09 L12.35,18.66 L16.88,18.66 L11.40,24.73 L13.18,19.85 Z M25.57,25.80 L24.38,9.14 L21.28,9.14 L20.60,18.66 L18.66,18.66 L18.66,13.90 L7.95,13.90 L7.95,25.80 L25.57,25.80 Z\" fill=\"rgba(237,81,81,1.0)\" fill-rule=\"evenodd\" stroke=\"none\" stroke-width=\"0.00\"/></svg>",
       "size": 33.75,
       "base": 25.0
      }
     },
     "George Neal South": {
      "label": "George Neal South",
      "symbol": {
       "kind": "point",
       "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 33.75 33.75\"><path d=\"M33.12,16.88 L32.88,14.05 L32.15,11.32 L30.95,8.75 L29.32,6.43 L27.32,4.43 L25.00,2.80 L22.43,1.60 L19.70,0.87 L16.88,0.62 L14.05,0.87 L11.32,1.60 L8.75,2.80 L6.43,4.43 L4.43,6.43 L2.80,8.75 L1.60,11.32 L0.87,14.05 L0.62,16.88 L0.87,19.70 L1.60,22.43 L2.80,25.00 L4.43,27.32 L6.43,29.32 L8.75,30.95 L11.32,32.15 L14.05,32.88 L16.88,33.12 L19.70,32.88 L22.43,32.15 L25.00,30.95 L27.32,29.32 L29.32,27.32 L30.95,25.00 L32.15,22.43 L32.88,19.70 L33.12,16.88 L33.12,16.88 Z\" fill=\"rgba(255,255,255,1.0)\" fill-rule=\"evenodd\" stroke=\"rgba(150,149,149,1.0)\" stroke-width=\"0.63\"/><path d=\"M13.18,19.85 L10.09,19.85 L11.77,15.09 L15.68,15.09 L12.35,18.66 L16.88,18.66 L11.40,24.73 L13.18,19.85 Z M25.57,25.80 L24.38,9.14 L21.28,9.14 L20.60,18.66 L18.66,18.66 L18.66,13.90 L7.95,13.90 L7.95,25.80 L25.57,25.80 Z\" fill=\"rgba(20,158,206,1.0)\" fill-rule=\"evenodd\" stroke=\"none\" stroke-width=\"0.00\"/></svg>",
       "size": 33.75,
       "base": 25.0
      }
     },
     "Louisa Generating Station": {
      "label": "Louisa Generating Station",
      "symbol": {
       "kind": "point",
       "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 33.75 33.75\"><path d=\"M33.12,16.88 L32.88,14.05 L32.15,11.32 L30.95,8.75 L29.32,6.43 L27.32,4.43 L25.00,2.80 L22.43,1.60 L19.70,0.87 L16.88,0.62 L14.05,0.87 L11.32,1.60 L8.75,2.80 L6.43,4.43 L4.43,6.43 L2.80,8.75 L1.60,11.32 L0.87,14.05 L0.62,16.88 L0.87,19.70 L1.60,22.43 L2.80,25.00 L4.43,27.32 L6.43,29.32 L8.75,30.95 L11.32,32.15 L14.05,32.88 L16.88,33.12 L19.70,32.88 L22.43,32.15 L25.00,30.95 L27.32,29.32 L29.32,27.32 L30.95,25.00 L32.15,22.43 L32.88,19.70 L33.12,16.88 L33.12,16.88 Z\" fill=\"rgba(255,255,255,1.0)\" fill-rule=\"evenodd\" stroke=\"rgba(150,149,149,1.0)\" stroke-width=\"0.63\"/><path d=\"M13.18,19.85 L10.09,19.85 L11.77,15.09 L15.68,15.09 L12.35,18.66 L16.88,18.66 L11.40,24.73 L13.18,19.85 Z M25.57,25.80 L24.38,9.14 L21.28,9.14 L20.60,18.66 L18.66,18.66 L18.66,13.90 L7.95,13.90 L7.95,25.80 L25.57,25.80 Z\" fill=\"rgba(167,198,54,1.0)\" fill-rule=\"evenodd\" stroke=\"none\" stroke-width=\"0.00\"/></svg>",
       "size": 33.75,
       "base": 25.0
      }
     },
     "Ottumwa Generating Station": {
      "label": "Ottumwa Generating Station",
      "symbol": {
       "kind": "point",
       "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 33.75 33.75\"><path d=\"M33.12,16.88 L32.88,14.05 L32.15,11.32 L30.95,8.75 L29.32,6.43 L27.32,4.43 L25.00,2.80 L22.43,1.60 L19.70,0.87 L16.88,0.62 L14.05,0.87 L11.32,1.60 L8.75,2.80 L6.43,4.43 L4.43,6.43 L2.80,8.75 L1.60,11.32 L0.87,14.05 L0.62,16.88 L0.87,19.70 L1.60,22.43 L2.80,25.00 L4.43,27.32 L6.43,29.32 L8.75,30.95 L11.32,32.15 L14.05,32.88 L16.88,33.12 L19.70,32.88 L22.43,32.15 L25.00,30.95 L27.32,29.32 L29.32,27.32 L30.95,25.00 L32.15,22.43 L32.88,19.70 L33.12,16.88 L33.12,16.88 Z\" fill=\"rgba(255,255,255,1.0)\" fill-rule=\"evenodd\" stroke=\"rgba(150,149,149,1.0)\" stroke-width=\"0.63\"/><path d=\"M13.18,19.85 L10.09,19.85 L11.77,15.09 L15.68,15.09 L12.35,18.66 L16.88,18.66 L11.40,24.73 L13.18,19.85 Z M25.57,25.80 L24.38,9.14 L21.28,9.14 L20.60,18.66 L18.66,18.66 L18.66,13.90 L7.95,13.90 L7.95,25.80 L25.57,25.80 Z\" fill=\"rgba(158,85,156,1.0)\" fill-rule=\"evenodd\" stroke=\"none\" stroke-width=\"0.00\"/></svg>",
       "size": 33.75,
       "base": 25.0
      }
     },
     "Walter Scott Jr. Energy Center": {
      "label": "Walter Scott Jr. Energy Center",
      "symbol": {
       "kind": "point",
       "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 33.75 33.75\"><path d=\"M33.12,16.88 L32.88,14.05 L32.15,11.32 L30.95,8.75 L29.32,6.43 L27.32,4.43 L25.00,2.80 L22.43,1.60 L19.70,0.87 L16.88,0.62 L14.05,0.87 L11.32,1.60 L8.75,2.80 L6.43,4.43 L4.43,6.43 L2.80,8.75 L1.60,11.32 L0.87,14.05 L0.62,16.88 L0.87,19.70 L1.60,22.43 L2.80,25.00 L4.43,27.32 L6.43,29.32 L8.75,30.95 L11.32,32.15 L14.05,32.88 L16.88,33.12 L19.70,32.88 L22.43,32.15 L25.00,30.95 L27.32,29.32 L29.32,27.32 L30.95,25.00 L32.15,22.43 L32.88,19.70 L33.12,16.88 L33.12,16.88 Z\" fill=\"rgba(255,255,255,1.0)\" fill-rule=\"evenodd\" stroke=\"rgba(150,149,149,1.0)\" stroke-width=\"0.63\"/><path d=\"M13.18,19.85 L10.09,19.85 L11.77,15.09 L15.68,15.09 L12.35,18.66 L16.88,18.66 L11.40,24.73 L13.18,19.85 Z M25.57,25.80 L24.38,9.14 L21.28,9.14 L20.60,18.66 L18.66,18.66 L18.66,13.90 L7.95,13.90 L7.95,25.80 L25.57,25.80 Z\" fill=\"rgba(252,146,31,1.0)\" fill-rule=\"evenodd\" stroke=\"none\" stroke-width=\"0.00\"/></svg>",
       "size": 33.75,
       "base": 25.0
      }
     }
    },
    "default": null,
    "scaleSize": [
     [
      10.999999999999071,
      33.653846153846146
     ],
     [
      8.000000000000007,
      26.923076923076923
     ],
     [
      5.000000000000007,
      13.461538461538462
     ],
     [
      2.000000000000002,
      6.730769230769231
     ]
    ]
   },
   "popup": {
    "titleField": "PROJECT_ID",
    "fields": [
     [
      "PROJECT",
      "Project"
     ],
     [
      "FEATURE",
      "Site / Feature"
     ],
     [
      "STATE",
      "State"
     ],
     [
      "CITY",
      "City"
     ],
     [
      "ISSUE_AREA",
      "Issue Area"
     ],
     [
      "DESCRIPTION",
      "Description"
     ],
     [
      "IMPACT",
      "Impact"
     ],
     [
      "DETAILS",
      "Details"
     ]
    ]
   }
  },
  {
   "id": "IL005_Wind_Turbines",
   "title": "Wind Turbines",
   "group": "Illinois",
   "order": 27,
   "visible": true,
   "opacity": 1,
   "minZoom": 10.71950526179418,
   "maxZoom": null,
   "renderer": {
    "type": "simple",
    "symbol": {
     "kind": "point",
     "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 21.33 21.33\"><path d=\"M10.67,0.67 L12.41,0.83 L14.09,1.27 L15.67,2.01 L17.09,3.01 L18.33,4.25 L19.33,5.67 L20.07,7.25 L20.51,8.93 L20.67,10.67 L20.51,12.41 L20.07,14.09 L19.33,15.67 L18.33,17.09 L17.09,18.33 L15.67,19.33 L14.09,20.07 L12.41,20.51 L10.67,20.67 L8.93,20.51 L7.25,20.07 L5.67,19.33 L4.25,18.33 L3.01,17.09 L2.01,15.67 L1.27,14.09 L0.83,12.41 L0.67,10.67 L0.83,8.93 L1.27,7.25 L2.01,5.67 L3.01,4.25 L4.25,3.01 L5.67,2.01 L7.25,1.27 L8.93,0.83 L10.67,0.67 Z\" fill=\"rgba(255,255,255,1.0)\" fill-rule=\"evenodd\" stroke=\"rgba(0,0,0,0.251)\" stroke-width=\"0.67\"/><path d=\"M7.90,17.24 L7.80,17.75 L8.00,18.22 L8.50,18.59 L9.21,18.80 L9.97,18.81 L10.70,18.64 L11.32,18.30 L11.81,17.81 L12.26,17.01 L12.31,16.10 L12.04,14.97 L11.14,12.48 L11.90,12.00 L12.34,11.41 L12.48,10.76 L13.49,11.07 L14.56,11.57 L15.60,12.22 L17.14,13.33 L17.05,13.43 L17.56,13.53 L18.03,13.33 L18.40,12.84 L18.61,12.12 L18.62,11.36 L18.45,10.64 L18.10,10.01 L17.62,9.52 L16.78,9.10 L15.88,9.07 L14.78,9.32 L12.29,10.19 L11.81,9.43 L11.29,9.01 L10.57,8.86 L10.90,7.90 L11.42,6.86 L13.14,4.29 L13.25,3.75 L13.06,3.28 L12.57,2.90 L11.88,2.70 L11.11,2.69 L10.37,2.87 L9.73,3.22 L9.24,3.71 L8.84,4.49 L8.80,5.35 L9.04,6.37 L9.90,8.95 L9.60,9.06 L9.24,9.33 L8.81,9.95 L8.67,10.67 L7.70,10.36 L6.66,9.86 L4.10,8.10 L3.56,7.99 L3.09,8.18 L2.71,8.67 L2.50,9.36 L2.50,10.12 L2.68,10.87 L3.03,11.50 L3.52,12.00 L4.36,12.42 L5.27,12.46 L6.36,12.20 L8.86,11.33 L9.24,12.00 L9.76,12.42 L10.48,12.57 L10.17,13.54 L9.67,14.61 L7.90,17.24 Z\" fill=\"rgba(0,0,0,1.0)\" fill-rule=\"evenodd\" stroke=\"none\" stroke-width=\"0.00\"/></svg>",
     "size": 21.333333333333332,
     "base": 20.0
    }
   },
   "popup": {
    "titleField": "PROJECT_ID",
    "fields": [
     [
      "PROJECT",
      "Project"
     ],
     [
      "FEATURE",
      "Site / Feature"
     ],
     [
      "STATE",
      "State"
     ],
     [
      "PROJ_STATUS",
      "Project Status"
     ],
     [
      "SITE_STATUS",
      "Site Status"
     ],
     [
      "REGION",
      "Region"
     ],
     [
      "CITY",
      "City"
     ],
     [
      "GEO_TYPE",
      "Geography Type"
     ],
     [
      "CATEGORY",
      "Category"
     ],
     [
      "ISSUE_AREA",
      "Issue Area"
     ],
     [
      "DESCRIPTION",
      "Description"
     ],
     [
      "IMPACT",
      "Impact"
     ],
     [
      "DETAILS",
      "Details"
     ],
     [
      "ELPC_FLAG",
      "ELPC Highlight"
     ],
     [
      "SOURCE",
      "Data Source"
     ]
    ]
   }
  },
  {
   "id": "IL005_Renewable_Plants",
   "title": "Renewable Power Plants",
   "group": "Illinois",
   "order": 28,
   "visible": true,
   "opacity": 1,
   "minZoom": 7.961794732333412,
   "maxZoom": null,
   "renderer": {
    "type": "simple",
    "symbol": {
     "kind": "point",
     "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 27.00 27.00\"><path d=\"M26.50,13.50 L26.30,11.24 L25.72,9.05 L24.76,7.00 L23.46,5.14 L21.86,3.54 L20.00,2.24 L17.95,1.28 L15.76,0.70 L13.50,0.50 L11.24,0.70 L9.05,1.28 L7.00,2.24 L5.14,3.54 L3.54,5.14 L2.24,7.00 L1.28,9.05 L0.70,11.24 L0.50,13.50 L0.70,15.76 L1.28,17.95 L2.24,20.00 L3.54,21.86 L5.14,23.46 L7.00,24.76 L9.05,25.72 L11.24,26.30 L13.50,26.50 L15.76,26.30 L17.95,25.72 L20.00,24.76 L21.86,23.46 L23.46,21.86 L24.76,20.00 L25.72,17.95 L26.30,15.76 L26.50,13.50 L26.50,13.50 Z\" fill=\"rgba(0,196,16,1.0)\" fill-rule=\"evenodd\" stroke=\"rgba(150,149,149,1.0)\" stroke-width=\"0.50\"/><path d=\"M15.88,13.02 L12.74,13.02 L14.93,10.17 L12.64,10.17 L11.12,13.98 L13.40,13.98 L12.07,17.79 L15.88,13.02 Z M20.40,18.77 L19.10,17.84 L19.74,16.86 L20.20,15.80 L20.49,14.66 L20.59,13.50 L20.51,12.43 L20.27,11.40 L19.88,10.40 L19.35,9.47 L18.68,8.63 L17.90,7.91 L17.01,7.31 L15.96,6.80 L14.83,6.49 L13.67,6.36 L12.50,6.41 L11.36,6.67 L10.27,7.11 L9.87,7.32 L10.35,7.92 L11.34,7.47 L12.40,7.20 L13.48,7.11 L14.57,7.20 L15.62,7.48 L16.61,7.94 L17.51,8.56 L18.29,9.32 L18.93,10.20 L19.40,11.19 L19.71,12.23 L19.83,13.32 L19.77,14.40 L19.52,15.47 L19.08,16.47 L18.49,17.39 L17.32,16.54 L17.32,19.80 L20.40,18.77 Z M8.07,18.20 L8.90,19.01 L9.86,19.68 L10.91,20.19 L12.02,20.51 L13.19,20.64 L14.35,20.59 L15.48,20.35 L15.38,19.80 L15.38,19.59 L14.55,19.80 L13.70,19.88 L12.84,19.86 L12.00,19.73 L11.19,19.48 L10.41,19.13 L9.69,18.67 L9.03,18.13 L8.73,17.81 L8.13,17.05 L7.64,16.20 L7.30,15.28 L7.10,14.33 L7.05,13.36 L7.16,12.39 L7.40,11.44 L7.56,11.04 L8.73,11.89 L8.82,8.62 L5.65,9.65 L6.94,10.58 L6.57,11.60 L6.36,12.67 L6.32,13.77 L6.44,14.85 L6.73,15.91 L7.17,16.90 L7.76,17.82 L8.07,18.20 Z\" fill=\"rgba(255,255,255,1.0)\" fill-rule=\"evenodd\" stroke=\"none\" stroke-width=\"0.00\"/></svg>",
     "size": 26.999999999999993,
     "base": 20.0
    },
    "scaleSize": [
     [
      13.000000000001569,
      31.818181818182172
     ],
     [
      10.00000000000032,
      25.454545454545737
     ],
     [
      7.000000000000007,
      12.727272727272869
     ],
     [
      4.000000000000007,
      6.363636363636434
     ]
    ]
   },
   "popup": {
    "titleField": "PROJECT_ID",
    "fields": [
     [
      "PROJECT",
      "Project"
     ],
     [
      "FEATURE",
      "Site / Feature"
     ],
     [
      "DESCRIPTION",
      "Description"
     ],
     [
      "IMPACT",
      "Impact"
     ],
     [
      "DETAILS",
      "Details"
     ]
    ]
   }
  },
  {
   "id": "IL007_Bus_Stops",
   "title": "Intercity Bus Stops",
   "group": "Illinois",
   "order": 29,
   "visible": true,
   "opacity": 1,
   "minZoom": 7.888495355831363,
   "maxZoom": null,
   "renderer": {
    "type": "simple",
    "symbol": {
     "kind": "point",
     "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 13.33 13.33\"><path d=\"M12.00,6.67 L11.82,5.29 L11.29,4.00 L10.44,2.90 L9.33,2.05 L8.05,1.52 L6.67,1.33 L5.29,1.52 L4.00,2.05 L2.90,2.90 L2.05,4.00 L1.52,5.29 L1.33,6.67 L1.52,8.05 L2.05,9.33 L2.90,10.44 L4.00,11.29 L5.29,11.82 L6.67,12.00 L8.05,11.82 L9.33,11.29 L10.44,10.44 L11.29,9.33 L11.82,8.05 L12.00,6.67 Z\" fill=\"rgba(131,60,140,1.0)\" fill-rule=\"evenodd\" stroke=\"rgba(255,255,255,1.0)\" stroke-width=\"1.33\"/></svg>",
     "size": 13.333333333333332,
     "base": 10.666666666666666
    }
   },
   "popup": {
    "titleField": "PROJECT_ID",
    "fields": [
     [
      "PROJECT",
      "Project"
     ],
     [
      "FEATURE",
      "Site / Feature"
     ],
     [
      "DESCRIPTION",
      "Description"
     ],
     [
      "IMPACT",
      "Impact"
     ],
     [
      "DETAILS",
      "Details"
     ]
    ]
   }
  },
  {
   "id": "IL_Project_Locations",
   "title": "Illinois Project Locations",
   "group": "Illinois",
   "order": 30,
   "visible": false,
   "opacity": 1,
   "minZoom": null,
   "maxZoom": null,
   "renderer": {
    "type": "simple",
    "symbol": {
     "kind": "point",
     "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16.00 16.00\"><path d=\"M14.67,8.00 L14.44,6.27 L13.77,4.67 L12.71,3.29 L11.33,2.23 L9.73,1.56 L8.00,1.33 L6.27,1.56 L4.67,2.23 L3.29,3.29 L2.23,4.67 L1.56,6.27 L1.33,8.00 L1.56,9.73 L2.23,11.33 L3.29,12.71 L4.67,13.77 L6.27,14.44 L8.00,14.67 L9.73,14.44 L11.33,13.77 L12.71,12.71 L13.77,11.33 L14.44,9.73 L14.67,8.00 Z\" fill=\"rgba(0,140,94,1.0)\" fill-rule=\"evenodd\" stroke=\"rgba(255,255,255,1.0)\" stroke-width=\"1.33\"/></svg>",
     "size": 15.999999999999998,
     "base": 13.333333333333332
    }
   },
   "popup": {
    "titleField": "PROJECT_ID",
    "fields": [
     [
      "PROJECT",
      "Project"
     ],
     [
      "FEATURE",
      "Site / Feature"
     ],
     [
      "STATE",
      "State"
     ],
     [
      "PROJ_STATUS",
      "Project Status"
     ],
     [
      "SITE_STATUS",
      "Site Status"
     ],
     [
      "REGION",
      "Region"
     ],
     [
      "CITY",
      "City"
     ],
     [
      "GEO_TYPE",
      "Geography Type"
     ],
     [
      "CATEGORY",
      "Category"
     ],
     [
      "ISSUE_AREA",
      "Issue Area"
     ],
     [
      "DESCRIPTION",
      "Description"
     ],
     [
      "IMPACT",
      "Impact"
     ],
     [
      "DETAILS",
      "Details"
     ],
     [
      "ELPC_FLAG",
      "ELPC Highlight"
     ],
     [
      "SOURCE",
      "Data Source"
     ]
    ]
   }
  },
  {
   "id": "IN_Project_Sites",
   "title": "Project Sites",
   "group": "Indiana",
   "order": 31,
   "visible": true,
   "opacity": 1,
   "minZoom": 7.888495355831363,
   "maxZoom": null,
   "renderer": {
    "type": "unique",
    "field": "PROJECT",
    "values": {
     "Advocating for Passenger Rail": {
      "label": "Advocating for Passenger Rail",
      "symbol": {
       "kind": "point",
       "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 31.34 31.34\"><path d=\"M30.76,15.67 L30.53,13.04 L29.85,10.51 L28.74,8.12 L27.23,5.97 L25.37,4.11 L23.21,2.60 L20.83,1.49 L18.29,0.81 L15.67,0.58 L13.04,0.81 L10.51,1.49 L8.12,2.60 L5.97,4.11 L4.11,5.97 L2.60,8.12 L1.49,10.51 L0.81,13.04 L0.58,15.67 L0.81,18.29 L1.49,20.83 L2.60,23.21 L4.11,25.37 L5.97,27.23 L8.12,28.74 L10.51,29.85 L13.04,30.53 L15.67,30.76 L18.29,30.53 L20.83,29.85 L23.21,28.74 L25.37,27.23 L27.23,25.37 L28.74,23.21 L29.85,20.83 L30.53,18.29 L30.76,15.67 L30.76,15.67 Z\" fill=\"rgba(0,213,255,1.0)\" fill-rule=\"evenodd\" stroke=\"rgba(150,149,149,1.0)\" stroke-width=\"0.58\"/><path d=\"M11.58,14.01 L12.46,9.59 L18.87,9.59 L19.76,14.01 L15.67,15.12 L11.58,14.01 Z M15.04,18.50 L14.78,17.88 L14.85,17.54 L15.04,17.26 L15.33,17.06 L15.67,17.00 L16.01,17.06 L16.29,17.25 L16.49,17.54 L16.55,17.88 L16.49,18.22 L16.29,18.51 L16.01,18.70 L15.67,18.76 L15.04,18.50 Z M11.80,23.96 L12.91,20.64 L18.43,20.64 L19.54,23.96 L21.75,23.96 L19.54,20.64 L19.92,20.61 L20.29,20.51 L20.64,20.34 L20.95,20.12 L21.23,19.85 L21.45,19.54 L21.62,19.18 L21.72,18.82 L21.75,18.43 L21.75,15.61 L21.67,14.63 L20.86,9.51 L20.39,7.64 L20.06,7.00 L19.65,6.58 L19.12,6.35 L18.43,6.27 L12.91,6.27 L12.22,6.35 L11.69,6.59 L11.28,7.00 L10.95,7.64 L10.48,9.51 L9.67,14.63 L9.59,15.61 L9.59,18.43 L9.61,18.78 L9.69,19.11 L9.82,19.42 L10.00,19.71 L10.21,19.98 L10.47,20.20 L10.76,20.38 L11.07,20.51 L11.40,20.60 L11.80,20.64 L9.59,23.96 L11.80,23.96 Z\" fill=\"rgba(0,0,0,1.0)\" fill-rule=\"evenodd\" stroke=\"none\" stroke-width=\"0.00\"/></svg>",
       "size": 31.337999999999997,
       "base": 23.21333333333333
      }
     },
     "Protecting Northwest Indiana Air, Parks, & Water": {
      "label": "Protecting Northwest Indiana Air, Parks, & Water",
      "symbol": {
       "kind": "point",
       "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 31.33 31.33\"><path d=\"M30.75,15.67 L30.53,13.04 L29.85,10.51 L28.73,8.12 L27.22,5.97 L25.37,4.11 L23.21,2.60 L20.83,1.49 L18.29,0.81 L15.67,0.58 L13.04,0.81 L10.51,1.49 L8.12,2.60 L5.97,4.11 L4.11,5.97 L2.60,8.12 L1.49,10.51 L0.81,13.04 L0.58,15.67 L0.81,18.29 L1.49,20.83 L2.60,23.21 L4.11,25.37 L5.97,27.22 L8.12,28.73 L10.51,29.85 L13.04,30.53 L15.67,30.75 L18.29,30.53 L20.83,29.85 L23.21,28.73 L25.37,27.22 L27.22,25.37 L28.73,23.21 L29.85,20.83 L30.53,18.29 L30.75,15.67 L30.75,15.67 Z\" fill=\"rgba(171,0,0,1.0)\" fill-rule=\"evenodd\" stroke=\"rgba(150,149,149,1.0)\" stroke-width=\"0.58\"/><path d=\"M12.24,18.43 L9.37,18.43 L10.93,14.01 L14.56,14.01 L11.47,17.33 L15.67,17.33 L10.58,22.96 L12.24,18.43 Z M23.74,23.96 L22.63,8.48 L19.76,8.48 L19.13,17.33 L17.33,17.33 L17.33,12.90 L7.38,12.90 L7.38,23.96 L23.74,23.96 Z\" fill=\"rgba(0,0,0,1.0)\" fill-rule=\"evenodd\" stroke=\"none\" stroke-width=\"0.00\"/></svg>",
       "size": 31.334400000000002,
       "base": 23.21066666666667
      }
     },
     "Addressing the Environmental Impact of Data Centers": {
      "label": "Addressing the Environmental Impact of Data Centers",
      "symbol": {
       "kind": "point",
       "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 33.75 33.75\"><path d=\"M33.12,16.87 L32.88,14.05 L32.15,11.32 L30.95,8.75 L29.32,6.43 L27.32,4.43 L25.00,2.80 L22.43,1.60 L19.70,0.87 L16.87,0.62 L14.05,0.87 L11.32,1.60 L8.75,2.80 L6.43,4.43 L4.43,6.43 L2.80,8.75 L1.60,11.32 L0.87,14.05 L0.62,16.87 L0.87,19.70 L1.60,22.43 L2.80,25.00 L4.43,27.32 L6.43,29.32 L8.75,30.95 L11.32,32.15 L14.05,32.88 L16.87,33.12 L19.70,32.88 L22.43,32.15 L25.00,30.95 L27.32,29.32 L29.32,27.32 L30.95,25.00 L32.15,22.43 L32.88,19.70 L33.12,16.87 L33.12,16.87 Z\" fill=\"rgba(255,119,0,1.0)\" fill-rule=\"evenodd\" stroke=\"rgba(150,149,149,1.0)\" stroke-width=\"0.62\"/><path d=\"M23.42,17.47 L24.61,17.47 L24.61,19.85 L23.42,19.85 L23.42,17.47 Z M21.04,17.47 L22.23,17.47 L22.23,19.85 L21.04,19.85 L21.04,17.47 Z M23.42,21.04 L24.61,21.04 L24.61,23.42 L23.42,23.42 L23.42,21.04 Z M21.04,21.04 L22.23,21.04 L22.23,23.42 L21.04,23.42 L21.04,21.04 Z M26.99,25.80 L26.99,15.09 L25.80,15.09 L25.80,11.52 L24.61,11.52 L24.61,15.09 L21.04,15.09 L21.04,7.95 L19.85,7.95 L19.85,15.09 L18.66,15.09 L18.66,21.04 L16.28,21.04 L16.28,16.28 L11.52,21.04 L11.52,16.28 L6.76,21.04 L6.76,25.80 L26.99,25.80 Z\" fill=\"rgba(0,0,0,1.0)\" fill-rule=\"evenodd\" stroke=\"none\" stroke-width=\"0.00\"/></svg>",
       "size": 33.74999999999999,
       "base": 25.0
      }
     }
    },
    "default": null,
    "scaleSize": [
     [
      12.000000000001569,
      31.24512820512776
     ],
     [
      8.999999999999694,
      24.99610256410221
     ],
     [
      6.000000000000007,
      12.498051282051104
     ],
     [
      2.999999999999998,
      6.249025641025552
     ]
    ]
   },
   "popup": {
    "titleField": "PROJECT_ID",
    "fields": [
     [
      "PROJECT",
      "Project"
     ],
     [
      "FEATURE",
      "Site / Feature"
     ],
     [
      "SITE_STATUS",
      "Site Status"
     ],
     [
      "CITY",
      "City"
     ],
     [
      "ISSUE_AREA",
      "Issue Area"
     ],
     [
      "DESCRIPTION",
      "Description"
     ],
     [
      "IMPACT",
      "Impact"
     ],
     [
      "DETAILS",
      "Details"
     ]
    ]
   }
  },
  {
   "id": "MI_Consumers_Hydro_Dams",
   "title": "Consumers Energy Hydro Dams",
   "group": "Michigan",
   "order": 32,
   "visible": true,
   "opacity": 1,
   "minZoom": 7.961794732333412,
   "maxZoom": null,
   "renderer": {
    "type": "simple",
    "symbol": {
     "kind": "point",
     "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 22.67 22.67\"><path d=\"M21.33,11.33 L21.18,14.66 L20.99,15.87 L20.69,16.83 L20.30,17.58 L19.81,18.11 L19.20,18.43 L18.48,18.53 L4.19,18.53 L3.47,18.43 L2.86,18.11 L2.37,17.58 L1.97,16.83 L1.68,15.87 L1.49,14.66 L1.33,11.33 L1.33,11.33 L1.49,8.01 L1.68,6.80 L1.97,5.84 L2.37,5.09 L2.86,4.56 L3.47,4.24 L4.19,4.13 L18.48,4.13 L19.20,4.24 L19.81,4.56 L20.30,5.09 L20.69,5.84 L20.99,6.80 L21.18,8.01 L21.33,11.33 L21.33,11.33 Z\" fill=\"rgba(110,131,201,1.0)\" fill-rule=\"evenodd\" stroke=\"rgba(0,0,0,0.251)\" stroke-width=\"1.33\"/><path d=\"M10.93,10.10 L10.93,9.25 L10.93,9.25 L10.93,9.25 L10.44,9.29 L9.96,9.21 L9.45,8.93 L8.92,8.50 L8.13,7.73 L7.35,8.50 L6.81,8.93 L6.31,9.21 L5.83,9.29 L5.33,9.25 L5.33,10.10 L5.89,10.13 L6.53,10.03 L7.15,9.79 L7.69,9.41 L8.13,8.93 L8.58,9.41 L9.12,9.79 L9.73,10.03 L10.38,10.13 L10.93,10.10 Z M10.93,13.30 L10.93,12.45 L10.93,12.45 L10.44,12.49 L9.96,12.41 L9.45,12.13 L8.92,11.70 L8.13,10.93 L7.35,11.70 L6.81,12.13 L6.31,12.41 L5.83,12.49 L5.33,12.45 L5.33,13.30 L5.89,13.33 L6.53,13.23 L7.15,12.99 L7.69,12.61 L8.13,12.13 L8.42,12.47 L8.75,12.76 L9.12,12.99 L9.53,13.17 L9.94,13.29 L10.38,13.33 L10.93,13.30 Z M10.93,16.50 L10.93,15.65 L10.93,15.65 L10.93,15.65 L10.44,15.69 L9.96,15.61 L9.45,15.33 L8.92,14.90 L8.13,14.13 L7.35,14.90 L6.81,15.33 L6.31,15.61 L5.83,15.69 L5.33,15.65 L5.33,16.50 L5.89,16.53 L6.53,16.43 L7.15,16.19 L7.69,15.81 L8.13,15.33 L8.42,15.67 L8.75,15.96 L9.12,16.19 L9.53,16.37 L9.94,16.49 L10.38,16.53 L10.93,16.50 Z M16.53,17.33 L14.13,6.13 L11.73,6.13 L11.73,17.33 L16.53,17.33 Z\" fill=\"rgba(255,255,255,1.0)\" fill-rule=\"evenodd\" stroke=\"none\" stroke-width=\"0.00\"/></svg>",
     "size": 22.666666666666668,
     "base": 20.0
    }
   },
   "popup": {
    "titleField": "PROJECT_ID",
    "fields": [
     [
      "PROJECT",
      "Project"
     ],
     [
      "FEATURE",
      "Site / Feature"
     ],
     [
      "SITE_STATUS",
      "Site Status"
     ],
     [
      "REGION",
      "Region"
     ],
     [
      "CITY",
      "City"
     ],
     [
      "DESCRIPTION",
      "Description"
     ],
     [
      "IMPACT",
      "Impact"
     ],
     [
      "DETAILS",
      "Details"
     ]
    ]
   }
  },
  {
   "id": "MI_P2P_Coal_Plant_Sites",
   "title": "Coal Plant Sites (P2P)",
   "group": "Michigan",
   "order": 33,
   "visible": true,
   "opacity": 1,
   "minZoom": 7.688600734059661,
   "maxZoom": null,
   "renderer": {
    "type": "simple",
    "symbol": {
     "kind": "point",
     "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 33.75 33.75\"><path d=\"M33.12,16.88 L32.88,14.05 L32.15,11.32 L30.95,8.75 L29.32,6.43 L27.32,4.43 L25.00,2.80 L22.43,1.60 L19.70,0.87 L16.88,0.62 L14.05,0.87 L11.32,1.60 L8.75,2.80 L6.43,4.43 L4.43,6.43 L2.80,8.75 L1.60,11.32 L0.87,14.05 L0.62,16.88 L0.87,19.70 L1.60,22.43 L2.80,25.00 L4.43,27.32 L6.43,29.32 L8.75,30.95 L11.32,32.15 L14.05,32.88 L16.88,33.12 L19.70,32.88 L22.43,32.15 L25.00,30.95 L27.32,29.32 L29.32,27.32 L30.95,25.00 L32.15,22.43 L32.88,19.70 L33.12,16.88 L33.12,16.88 Z\" fill=\"rgba(255,255,255,1.0)\" fill-rule=\"evenodd\" stroke=\"rgba(150,149,149,1.0)\" stroke-width=\"0.62\"/><path d=\"M13.18,19.85 L10.09,19.85 L11.77,15.09 L15.68,15.09 L12.35,18.66 L16.88,18.66 L11.40,24.73 L13.18,19.85 Z M25.57,25.80 L24.38,9.14 L21.28,9.14 L20.60,18.66 L18.66,18.66 L18.66,13.90 L7.95,13.90 L7.95,25.80 L25.57,25.80 Z\" fill=\"rgba(242,162,0,1.0)\" fill-rule=\"evenodd\" stroke=\"none\" stroke-width=\"0.00\"/></svg>",
     "size": 33.75,
     "base": 25.0
    }
   },
   "popup": {
    "titleField": "PROJECT_ID",
    "fields": [
     [
      "PROJECT",
      "Project"
     ],
     [
      "FEATURE",
      "Site / Feature"
     ],
     [
      "SITE_STATUS",
      "Site Status"
     ],
     [
      "CITY",
      "City"
     ],
     [
      "ISSUE_AREA",
      "Issue Area"
     ],
     [
      "DESCRIPTION",
      "Description"
     ],
     [
      "IMPACT",
      "Impact"
     ],
     [
      "DETAILS",
      "Details"
     ]
    ]
   }
  },
  {
   "id": "OH_Midwest_Connect_Stops",
   "title": "Midwest Connect Proposed Stops",
   "group": "Ohio",
   "order": 34,
   "visible": true,
   "opacity": 1,
   "minZoom": 7.888495355831363,
   "maxZoom": null,
   "renderer": {
    "type": "simple",
    "symbol": {
     "kind": "point",
     "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 27.00 27.00\"><path d=\"M26.50,13.50 L26.30,11.24 L25.72,9.05 L24.76,7.00 L23.46,5.14 L21.86,3.54 L20.00,2.24 L17.95,1.28 L15.76,0.70 L13.50,0.50 L11.24,0.70 L9.05,1.28 L7.00,2.24 L5.14,3.54 L3.54,5.14 L2.24,7.00 L1.28,9.05 L0.70,11.24 L0.50,13.50 L0.70,15.76 L1.28,17.95 L2.24,20.00 L3.54,21.86 L5.14,23.46 L7.00,24.76 L9.05,25.72 L11.24,26.30 L13.50,26.50 L15.76,26.30 L17.95,25.72 L20.00,24.76 L21.86,23.46 L23.46,21.86 L24.76,20.00 L25.72,17.95 L26.30,15.76 L26.50,13.50 L26.50,13.50 Z\" fill=\"rgba(255,255,255,1.0)\" fill-rule=\"evenodd\" stroke=\"rgba(150,149,149,1.0)\" stroke-width=\"0.50\"/><path d=\"M9.98,12.07 L10.74,8.26 L16.26,8.26 L17.02,12.07 L13.50,13.02 L9.98,12.07 Z M12.96,15.94 L12.74,15.40 L12.80,15.11 L12.96,14.87 L13.20,14.70 L13.50,14.64 L13.80,14.70 L14.03,14.86 L14.20,15.11 L14.26,15.40 L14.20,15.70 L14.03,15.95 L13.80,16.11 L13.50,16.17 L12.96,15.94 Z M10.17,20.64 L11.12,17.79 L15.88,17.79 L16.83,20.64 L18.74,20.64 L16.83,17.79 L17.17,17.76 L17.48,17.67 L17.79,17.53 L18.05,17.34 L18.29,17.10 L18.48,16.83 L18.62,16.53 L18.71,16.21 L18.74,15.88 L18.74,13.45 L18.67,12.60 L17.98,8.20 L17.57,6.59 L17.28,6.03 L16.93,5.67 L16.47,5.47 L15.88,5.40 L11.12,5.40 L10.53,5.47 L10.07,5.68 L9.72,6.03 L9.43,6.59 L9.03,8.20 L8.33,12.60 L8.26,13.45 L8.26,15.88 L8.28,16.18 L8.35,16.46 L8.46,16.73 L8.61,16.99 L8.80,17.21 L9.02,17.40 L9.27,17.56 L9.54,17.67 L9.82,17.75 L10.17,17.79 L8.26,20.64 L10.17,20.64 Z\" fill=\"rgba(0,0,0,1.0)\" fill-rule=\"evenodd\" stroke=\"none\" stroke-width=\"0.00\"/></svg>",
     "size": 27.0,
     "base": 20.0
    }
   },
   "popup": {
    "titleField": "PROJECT_ID",
    "fields": [
     [
      "PROJECT",
      "Project"
     ],
     [
      "FEATURE",
      "Site / Feature"
     ],
     [
      "STATE",
      "State"
     ],
     [
      "SITE_STATUS",
      "Site Status"
     ],
     [
      "REGION",
      "Region"
     ],
     [
      "CITY",
      "City"
     ],
     [
      "DESCRIPTION",
      "Description"
     ],
     [
      "IMPACT",
      "Impact"
     ],
     [
      "DETAILS",
      "Details"
     ]
    ]
   }
  },
  {
   "id": "WI_Pagels_Ponderosa_CAFO",
   "title": "Pagel's Ponderosa CAFO",
   "group": "Wisconsin",
   "order": 35,
   "visible": true,
   "opacity": 1,
   "minZoom": 7.752203807784079,
   "maxZoom": null,
   "renderer": {
    "type": "simple",
    "symbol": {
     "kind": "point",
     "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 33.75 33.75\"><path d=\"M33.12,16.88 L32.88,14.05 L32.15,11.32 L30.95,8.75 L29.32,6.43 L27.32,4.43 L25.00,2.80 L22.43,1.60 L19.70,0.87 L16.88,0.62 L14.05,0.87 L11.32,1.60 L8.75,2.80 L6.43,4.43 L4.43,6.43 L2.80,8.75 L1.60,11.32 L0.87,14.05 L0.62,16.88 L0.87,19.70 L1.60,22.43 L2.80,25.00 L4.43,27.32 L6.43,29.32 L8.75,30.95 L11.32,32.15 L14.05,32.88 L16.88,33.12 L19.70,32.88 L22.43,32.15 L25.00,30.95 L27.32,29.32 L29.32,27.32 L30.95,25.00 L32.15,22.43 L32.88,19.70 L33.12,16.88 L33.12,16.88 Z\" fill=\"rgba(255,43,0,1.0)\" fill-rule=\"evenodd\" stroke=\"rgba(150,149,149,1.0)\" stroke-width=\"0.62\"/><path d=\"M23.18,10.70 L21.66,7.72 L20.09,10.72 L21.64,13.67 L23.18,10.70 Z M13.66,15.46 L12.14,12.48 L10.57,15.48 L12.11,18.43 L13.66,15.46 Z M25.80,16.21 L25.80,12.71 L22.23,15.09 L22.23,18.66 L25.80,16.21 Z M21.04,15.09 L17.47,12.71 L17.47,16.21 L21.04,18.66 L21.04,15.09 Z M25.80,21.01 L25.80,17.47 L22.23,19.83 L22.23,23.42 L25.80,21.01 Z M21.04,19.83 L17.47,17.47 L17.47,21.01 L21.04,23.42 L21.04,19.83 Z M16.28,21.01 L16.28,17.47 L12.71,19.83 L12.71,23.42 L16.28,21.01 Z M11.52,19.83 L7.95,17.47 L7.95,21.01 L11.52,23.42 L11.52,19.83 Z M22.23,26.99 L22.23,23.42 L21.04,23.42 L21.04,26.99 L22.23,26.99 Z M12.71,26.99 L12.71,23.42 L11.52,23.42 L11.52,26.99 L12.71,26.99 Z\" fill=\"rgba(255,255,255,1.0)\" fill-rule=\"evenodd\" stroke=\"none\" stroke-width=\"0.00\"/></svg>",
     "size": 33.75,
     "base": 25.0
    }
   },
   "popup": {
    "titleField": "PROJECT_ID",
    "fields": [
     [
      "PROJECT",
      "Project"
     ],
     [
      "FEATURE",
      "Site / Feature"
     ],
     [
      "SITE_STATUS",
      "Site Status"
     ],
     [
      "REGION",
      "Region"
     ],
     [
      "CITY",
      "City"
     ],
     [
      "DESCRIPTION",
      "Description"
     ],
     [
      "IMPACT",
      "Impact"
     ],
     [
      "DETAILS",
      "Details"
     ]
    ]
   }
  }
 ]
};
