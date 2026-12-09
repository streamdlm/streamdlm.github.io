// Values and emphasis transcribed programmatically from the report tables.
const TABLES = {
  "main": [
    {
      "name": "LLaVA-OneVision",
      "ref": "li2024llava",
      "group": "Offline",
      "cells": [
        {
          "value": "7B",
          "rank": 0
        },
        {
          "value": "52.90",
          "rank": 0
        },
        {
          "value": "71.10",
          "rank": 0
        },
        {
          "value": "49.50",
          "rank": 0
        },
        {
          "value": "16.21",
          "rank": 0
        },
        {
          "value": "30.15",
          "rank": 0
        },
        {
          "value": "9.82",
          "rank": 0
        },
        {
          "value": "4.40",
          "rank": 0
        },
        {
          "value": "29.55",
          "rank": 0
        },
        {
          "value": "10.88",
          "rank": 0
        }
      ]
    },
    {
      "name": "Qwen2.5-VL",
      "ref": "bai2025qwen25vl",
      "group": "Offline",
      "cells": [
        {
          "value": "7B",
          "rank": 0
        },
        {
          "value": "50.50",
          "rank": 0
        },
        {
          "value": "73.68",
          "rank": 0
        },
        {
          "value": "50.61",
          "rank": 0
        },
        {
          "value": "19.10",
          "rank": 0
        },
        {
          "value": "68.20",
          "rank": 0
        },
        {
          "value": "40.80",
          "rank": 0
        },
        {
          "value": "7.13",
          "rank": 0
        },
        {
          "value": "23.20",
          "rank": 0
        },
        {
          "value": "7.98",
          "rank": 0
        }
      ]
    },
    {
      "name": "InternVL3.5",
      "ref": "internvl2025internvl35",
      "group": "Offline",
      "cells": [
        {
          "value": "8B",
          "rank": 0
        },
        {
          "value": "53.78",
          "rank": 0
        },
        {
          "value": "77.96",
          "rank": 0
        },
        {
          "value": "50.96",
          "rank": 0
        },
        {
          "value": "24.20",
          "rank": 0
        },
        {
          "value": "81.60",
          "rank": 0
        },
        {
          "value": "55.60",
          "rank": 0
        },
        {
          "value": "20.26",
          "rank": 0
        },
        {
          "value": "42.80",
          "rank": 0
        },
        {
          "value": "20.52",
          "rank": 0
        }
      ]
    },
    {
      "name": "MiniCPM-o 4.5",
      "ref": "cui2026minicpm",
      "group": "Offline",
      "cells": [
        {
          "value": "9B",
          "rank": 0
        },
        {
          "value": "59.70",
          "rank": 0
        },
        {
          "value": "78.20",
          "rank": 0
        },
        {
          "value": "49.30",
          "rank": 0
        },
        {
          "value": "28.70",
          "rank": 0
        },
        {
          "value": "78.92",
          "rank": 0
        },
        {
          "value": "51.22",
          "rank": 0
        },
        {
          "value": "20.22",
          "rank": 0
        },
        {
          "value": "47.60",
          "rank": 0
        },
        {
          "value": "21.30",
          "rank": 0
        }
      ]
    },
    {
      "name": "Flash-VStream",
      "ref": "zhang2024flash",
      "group": "Streaming",
      "cells": [
        {
          "value": "7B",
          "rank": 0
        },
        {
          "value": "33.20",
          "rank": 0
        },
        {
          "value": "23.20",
          "rank": 0
        },
        {
          "value": "31.20",
          "rank": 0
        },
        {
          "value": "23.40",
          "rank": 0
        },
        {
          "value": "78.50",
          "rank": 0
        },
        {
          "value": "34.70",
          "rank": 0
        },
        {
          "value": "10.79",
          "rank": 0
        },
        {
          "value": "1.96",
          "rank": 0
        },
        {
          "value": "4.77",
          "rank": 0
        }
      ]
    },
    {
      "name": "VideoLLM-Online",
      "ref": "chen2024videollm",
      "group": "Streaming",
      "cells": [
        {
          "value": "8B",
          "rank": 0
        },
        {
          "value": "21.12",
          "rank": 0
        },
        {
          "value": "36.00",
          "rank": 0
        },
        {
          "value": "9.60",
          "rank": 0
        },
        {
          "value": "10.94",
          "rank": 0
        },
        {
          "value": "70.31",
          "rank": 0
        },
        {
          "value": "22.81",
          "rank": 0
        },
        {
          "value": "4.83",
          "rank": 0
        },
        {
          "value": "3.92",
          "rank": 0
        },
        {
          "value": "6.93",
          "rank": 0
        }
      ]
    },
    {
      "name": "VideoChat-Online",
      "ref": "huang2025online",
      "group": "Streaming",
      "cells": [
        {
          "value": "4B",
          "rank": 0
        },
        {
          "value": "40.40",
          "rank": 0
        },
        {
          "value": "58.81",
          "rank": 0
        },
        {
          "value": "54.90",
          "rank": 0
        },
        {
          "value": "18.84",
          "rank": 0
        },
        {
          "value": "82.60",
          "rank": 0
        },
        {
          "value": "33.36",
          "rank": 0
        },
        {
          "value": "17.58",
          "rank": 0
        },
        {
          "value": "1.20",
          "rank": 0
        },
        {
          "value": "24.30",
          "rank": 0
        }
      ]
    },
    {
      "name": "Dispider",
      "ref": "qian2025dispiderenablingvideollms",
      "group": "Streaming",
      "cells": [
        {
          "value": "7B",
          "rank": 0
        },
        {
          "value": "41.80",
          "rank": 0
        },
        {
          "value": "67.60",
          "rank": 0
        },
        {
          "value": "43.85",
          "rank": 0
        },
        {
          "value": "7.70",
          "rank": 0
        },
        {
          "value": "34.80",
          "rank": 0
        },
        {
          "value": "15.50",
          "rank": 0
        },
        {
          "value": "14.25",
          "rank": 0
        },
        {
          "value": "2.00",
          "rank": 0
        },
        {
          "value": "5.98",
          "rank": 0
        }
      ]
    },
    {
      "name": "ViSpeak",
      "ref": "fu2025vispeak",
      "group": "Streaming",
      "cells": [
        {
          "value": "7B",
          "rank": 0
        },
        {
          "value": "59.40",
          "rank": 0
        },
        {
          "value": "70.40",
          "rank": 0
        },
        {
          "value": "45.24",
          "rank": 0
        },
        {
          "value": "22.37",
          "rank": 0
        },
        {
          "value": "66.37",
          "rank": 0
        },
        {
          "value": "42.64",
          "rank": 0
        },
        {
          "value": "14.36",
          "rank": 0
        },
        {
          "value": "44.40",
          "rank": 0
        },
        {
          "value": "31.87",
          "rank": 0
        }
      ]
    },
    {
      "name": "TimeChat-Online",
      "ref": "yao2025timechat",
      "group": "Streaming",
      "cells": [
        {
          "value": "7B",
          "rank": 0
        },
        {
          "value": "45.70",
          "rank": 0
        },
        {
          "value": "75.40",
          "rank": 0
        },
        {
          "value": "45.48",
          "rank": 0
        },
        {
          "value": "22.55",
          "rank": 0
        },
        {
          "value": "80.15",
          "rank": 0
        },
        {
          "value": "35.59",
          "rank": 0
        },
        {
          "value": "14.60",
          "rank": 0
        },
        {
          "value": "8.40",
          "rank": 0
        },
        {
          "value": "5.51",
          "rank": 0
        }
      ]
    },
    {
      "name": "StreamForest",
      "ref": "zeng2026streamforest",
      "group": "Streaming",
      "cells": [
        {
          "value": "7B",
          "rank": 0
        },
        {
          "value": "55.57",
          "rank": 0
        },
        {
          "value": "77.26",
          "rank": 0
        },
        {
          "value": "65.37",
          "rank": 2
        },
        {
          "value": "22.41",
          "rank": 0
        },
        {
          "value": "83.27",
          "rank": 0
        },
        {
          "value": "37.36",
          "rank": 0
        },
        {
          "value": "22.21",
          "rank": 0
        },
        {
          "value": "29.50",
          "rank": 0
        },
        {
          "value": "13.95",
          "rank": 0
        }
      ]
    },
    {
      "name": "StreamingVLM",
      "ref": "xu2026streamingvlm",
      "group": "Streaming",
      "cells": [
        {
          "value": "7B",
          "rank": 0
        },
        {
          "value": "50.93",
          "rank": 0
        },
        {
          "value": "73.20",
          "rank": 0
        },
        {
          "value": "47.80",
          "rank": 0
        },
        {
          "value": "19.10",
          "rank": 0
        },
        {
          "value": "68.10",
          "rank": 0
        },
        {
          "value": "50.30",
          "rank": 1
        },
        {
          "value": "14.40",
          "rank": 0
        },
        {
          "value": "1.20",
          "rank": 0
        },
        {
          "value": "11.14",
          "rank": 0
        }
      ]
    },
    {
      "name": "VST",
      "ref": "guan2026video",
      "group": "Streaming",
      "cells": [
        {
          "value": "7B",
          "rank": 0
        },
        {
          "value": "59.30",
          "rank": 0
        },
        {
          "value": "79.50",
          "rank": 0
        },
        {
          "value": "49.18",
          "rank": 0
        },
        {
          "value": "20.01",
          "rank": 0
        },
        {
          "value": "66.17",
          "rank": 0
        },
        {
          "value": "43.96",
          "rank": 0
        },
        {
          "value": "17.90",
          "rank": 0
        },
        {
          "value": "4.00",
          "rank": 0
        },
        {
          "value": "19.15",
          "rank": 0
        }
      ]
    },
    {
      "name": "AURA",
      "ref": "lu2026aura",
      "group": "Streaming",
      "cells": [
        {
          "value": "8B",
          "rank": 0
        },
        {
          "value": "65.30",
          "rank": 2
        },
        {
          "value": "83.20",
          "rank": 1
        },
        {
          "value": "58.30",
          "rank": 0
        },
        {
          "value": "28.91",
          "rank": 0
        },
        {
          "value": "74.43",
          "rank": 0
        },
        {
          "value": "39.86",
          "rank": 0
        },
        {
          "value": "24.84",
          "rank": 2
        },
        {
          "value": "36.40",
          "rank": 0
        },
        {
          "value": "11.10",
          "rank": 0
        }
      ]
    },
    {
      "name": "JoyAI-VL-Interaction",
      "ref": "yao2026joyaivlinteractionrealtimevisionlanguageinteraction",
      "group": "Streaming",
      "cells": [
        {
          "value": "8B",
          "rank": 0
        },
        {
          "value": "59.10",
          "rank": 0
        },
        {
          "value": "82.70",
          "rank": 0
        },
        {
          "value": "62.30",
          "rank": 0
        },
        {
          "value": "30.82",
          "rank": 2
        },
        {
          "value": "82.66",
          "rank": 0
        },
        {
          "value": "49.80",
          "rank": 2
        },
        {
          "value": "20.57",
          "rank": 0
        },
        {
          "value": "35.20",
          "rank": 0
        },
        {
          "value": "20.00",
          "rank": 0
        }
      ]
    },
    {
      "name": "VideoChat3",
      "ref": "li2026videochat3fullyopenvideo",
      "group": "Streaming",
      "cells": [
        {
          "value": "4B",
          "rank": 0
        },
        {
          "value": "58.50",
          "rank": 0
        },
        {
          "value": "81.90",
          "rank": 0
        },
        {
          "value": "62.50",
          "rank": 0
        },
        {
          "value": "16.84",
          "rank": 0
        },
        {
          "value": "62.29",
          "rank": 0
        },
        {
          "value": "34.93",
          "rank": 0
        },
        {
          "value": "16.60",
          "rank": 0
        },
        {
          "value": "14.00",
          "rank": 0
        },
        {
          "value": "33.60",
          "rank": 0
        }
      ]
    },
    {
      "name": "Mage-VL",
      "ref": "yang2026magevlefficientcodecnativestreaming",
      "group": "Streaming",
      "cells": [
        {
          "value": "4B",
          "rank": 0
        },
        {
          "value": "58.50",
          "rank": 0
        },
        {
          "value": "82.10",
          "rank": 0
        },
        {
          "value": "57.50",
          "rank": 0
        },
        {
          "value": "26.78",
          "rank": 0
        },
        {
          "value": "56.31",
          "rank": 0
        },
        {
          "value": "34.33",
          "rank": 0
        },
        {
          "value": "20.64",
          "rank": 0
        },
        {
          "value": "6.80",
          "rank": 0
        },
        {
          "value": "21.70",
          "rank": 0
        }
      ]
    },
    {
      "name": "Foresight",
      "ref": "neupane2026foresight",
      "group": "Streaming",
      "cells": [
        {
          "value": "8B",
          "rank": 0
        },
        {
          "value": "62.16",
          "rank": 0
        },
        {
          "value": "79.30",
          "rank": 0
        },
        {
          "value": "52.88",
          "rank": 0
        },
        {
          "value": "24.93",
          "rank": 0
        },
        {
          "value": "84.55",
          "rank": 1
        },
        {
          "value": "47.28",
          "rank": 0
        },
        {
          "value": "17.50",
          "rank": 0
        },
        {
          "value": "41.60",
          "rank": 0
        },
        {
          "value": "20.60",
          "rank": 0
        }
      ]
    },
    {
      "name": "MOSS-VL-Realtime",
      "ref": "wang2026mossvl",
      "group": "Streaming",
      "cells": [
        {
          "value": "11B",
          "rank": 0
        },
        {
          "value": "58.56",
          "rank": 0
        },
        {
          "value": "81.20",
          "rank": 0
        },
        {
          "value": "51.46",
          "rank": 0
        },
        {
          "value": "19.99",
          "rank": 0
        },
        {
          "value": "77.95",
          "rank": 0
        },
        {
          "value": "37.40",
          "rank": 0
        },
        {
          "value": "21.70",
          "rank": 0
        },
        {
          "value": "49.20",
          "rank": 0
        },
        {
          "value": "29.64",
          "rank": 0
        }
      ]
    },
    {
      "name": "Bard-VL-4B",
      "ref": "chen2026bard",
      "group": "Backbones",
      "cells": [
        {
          "value": "4B",
          "rank": 0
        },
        {
          "value": "47.99",
          "rank": 0
        },
        {
          "value": "72.04",
          "rank": 0
        },
        {
          "value": "51.82",
          "rank": 0
        },
        {
          "value": "21.56",
          "rank": 0
        },
        {
          "value": "82.72",
          "rank": 0
        },
        {
          "value": "41.75",
          "rank": 0
        },
        {
          "value": "6.62",
          "rank": 0
        },
        {
          "value": "37.20",
          "rank": 0
        },
        {
          "value": "2.41",
          "rank": 0
        }
      ]
    },
    {
      "name": "Bard-VL-8B",
      "ref": "chen2026bard",
      "group": "Backbones",
      "cells": [
        {
          "value": "8B",
          "rank": 0
        },
        {
          "value": "48.55",
          "rank": 0
        },
        {
          "value": "73.16",
          "rank": 0
        },
        {
          "value": "52.34",
          "rank": 0
        },
        {
          "value": "21.65",
          "rank": 0
        },
        {
          "value": "65.08",
          "rank": 0
        },
        {
          "value": "40.87",
          "rank": 0
        },
        {
          "value": "7.68",
          "rank": 0
        },
        {
          "value": "37.20",
          "rank": 0
        },
        {
          "value": "0.40",
          "rank": 0
        }
      ]
    },
    {
      "name": "Qwen3-VL",
      "ref": "bai2025qwen3",
      "group": "Backbones",
      "cells": [
        {
          "value": "8B",
          "rank": 0
        },
        {
          "value": "46.80",
          "rank": 0
        },
        {
          "value": "74.10",
          "rank": 0
        },
        {
          "value": "52.00",
          "rank": 0
        },
        {
          "value": "31.00",
          "rank": 0
        },
        {
          "value": "84.30",
          "rank": 0
        },
        {
          "value": "55.10",
          "rank": 0
        },
        {
          "value": "17.83",
          "rank": 0
        },
        {
          "value": "52.80",
          "rank": 0
        },
        {
          "value": "14.27",
          "rank": 0
        }
      ]
    },
    {
      "name": "StreamDLM-4B",
      "ref": null,
      "group": "StreamDLM",
      "cells": [
        {
          "value": "4B",
          "rank": 0
        },
        {
          "value": "64.36",
          "rank": 0
        },
        {
          "value": "78.84",
          "rank": 0
        },
        {
          "value": "60.83",
          "rank": 0
        },
        {
          "value": "28.25",
          "rank": 0
        },
        {
          "value": "71.28",
          "rank": 0
        },
        {
          "value": "37.66",
          "rank": 0
        },
        {
          "value": "20.30",
          "rank": 0
        },
        {
          "value": "56.80",
          "rank": 2
        },
        {
          "value": "35.35",
          "rank": 2
        }
      ]
    },
    {
      "name": "StreamDLM-8B",
      "ref": null,
      "group": "StreamDLM",
      "cells": [
        {
          "value": "8B",
          "rank": 0
        },
        {
          "value": "68.68",
          "rank": 1
        },
        {
          "value": "83.12",
          "rank": 2
        },
        {
          "value": "65.99",
          "rank": 1
        },
        {
          "value": "32.33",
          "rank": 1
        },
        {
          "value": "83.53",
          "rank": 2
        },
        {
          "value": "44.59",
          "rank": 0
        },
        {
          "value": "26.41",
          "rank": 1
        },
        {
          "value": "65.60",
          "rank": 1
        },
        {
          "value": "36.14",
          "rank": 1
        }
      ]
    }
  ],
  "eff": [
    [
      {
        "value": "VideoChat3",
        "rank": 0
      },
      {
        "value": "4B",
        "rank": 0
      },
      {
        "value": "899.3",
        "rank": 0
      },
      {
        "value": "12.1",
        "rank": 0
      },
      {
        "value": "33.0",
        "rank": 0
      }
    ],
    [
      {
        "value": "Flash-VStream",
        "rank": 0
      },
      {
        "value": "7B",
        "rank": 0
      },
      {
        "value": "227.0",
        "rank": 0
      },
      {
        "value": "15.2",
        "rank": 0
      },
      {
        "value": "45.6",
        "rank": 0
      }
    ],
    [
      {
        "value": "ViSpeak",
        "rank": 0
      },
      {
        "value": "7B",
        "rank": 0
      },
      {
        "value": "204.0",
        "rank": 0
      },
      {
        "value": "18.8",
        "rank": 0
      },
      {
        "value": "29.9",
        "rank": 0
      }
    ],
    [
      {
        "value": "StreamForest",
        "rank": 0
      },
      {
        "value": "7B",
        "rank": 0
      },
      {
        "value": "276.4",
        "rank": 0
      },
      {
        "value": "16.9",
        "rank": 0
      },
      {
        "value": "46.8",
        "rank": 0
      }
    ],
    [
      {
        "value": "Mage-VL",
        "rank": 0
      },
      {
        "value": "4B",
        "rank": 0
      },
      {
        "value": "334.8",
        "rank": 0
      },
      {
        "value": "11.2",
        "rank": 2
      },
      {
        "value": "32.6",
        "rank": 0
      }
    ],
    [
      {
        "value": "AURA",
        "rank": 0
      },
      {
        "value": "8B",
        "rank": 0
      },
      {
        "value": "141.9",
        "rank": 0
      },
      {
        "value": "75.6",
        "rank": 0
      },
      {
        "value": "86.4",
        "rank": 0
      }
    ],
    [
      {
        "value": "VideoChat-Online",
        "rank": 0
      },
      {
        "value": "4B",
        "rank": 0
      },
      {
        "value": "147.7",
        "rank": 0
      },
      {
        "value": "9.8",
        "rank": 1
      },
      {
        "value": "33.1",
        "rank": 0
      }
    ],
    [
      {
        "value": "VideoLLM-Online",
        "rank": 0
      },
      {
        "value": "8B",
        "rank": 0
      },
      {
        "value": "126.1",
        "rank": 0
      },
      {
        "value": "19.0",
        "rank": 0
      },
      {
        "value": "25.1",
        "rank": 0
      }
    ],
    [
      {
        "value": "VST",
        "rank": 0
      },
      {
        "value": "7B",
        "rank": 0
      },
      {
        "value": "1059.7",
        "rank": 0
      },
      {
        "value": "18.1",
        "rank": 0
      },
      {
        "value": "42.1",
        "rank": 0
      }
    ],
    [
      {
        "value": "MOSS-VL-Realtime",
        "rank": 0
      },
      {
        "value": "11B",
        "rank": 0
      },
      {
        "value": "228.7",
        "rank": 0
      },
      {
        "value": "25.1",
        "rank": 0
      },
      {
        "value": "19.0",
        "rank": 0
      }
    ],
    [
      {
        "value": "Qwen3-VL",
        "rank": 0
      },
      {
        "value": "8B",
        "rank": 0
      },
      {
        "value": "292.2",
        "rank": 0
      },
      {
        "value": "20.3",
        "rank": 0
      },
      {
        "value": "13.3",
        "rank": 0
      }
    ],
    [
      {
        "value": "StreamDLM",
        "rank": 0
      },
      {
        "value": "4B",
        "rank": 0
      },
      {
        "value": "97.5",
        "rank": 1
      },
      {
        "value": "19.0",
        "rank": 0
      },
      {
        "value": "194.4",
        "rank": 1
      }
    ],
    [
      {
        "value": "StreamDLM",
        "rank": 0
      },
      {
        "value": "8B",
        "rank": 0
      },
      {
        "value": "100.9",
        "rank": 2
      },
      {
        "value": "28.3",
        "rank": 0
      },
      {
        "value": "139.1",
        "rank": 2
      }
    ]
  ],
  "context": [
    [
      "4 s window",
      {
        "value": "75.00",
        "rank": 1
      },
      {
        "value": "47.70",
        "rank": 0
      },
      {
        "value": "66.72",
        "rank": 1
      },
      {
        "value": "54.81",
        "rank": 0
      },
      {
        "value": "62.58",
        "rank": 0
      },
      {
        "value": "58.40",
        "rank": 0
      }
    ],
    [
      "16 s window",
      {
        "value": "72.31",
        "rank": 0
      },
      {
        "value": "53.85",
        "rank": 0
      },
      {
        "value": "62.21",
        "rank": 0
      },
      {
        "value": "56.01",
        "rank": 0
      },
      {
        "value": "64.16",
        "rank": 0
      },
      {
        "value": "65.20",
        "rank": 0
      }
    ],
    [
      "80 s window",
      {
        "value": "70.08",
        "rank": 0
      },
      {
        "value": "59.23",
        "rank": 0
      },
      {
        "value": "61.28",
        "rank": 0
      },
      {
        "value": "57.39",
        "rank": 0
      },
      {
        "value": "68.42",
        "rank": 0
      },
      {
        "value": "65.60",
        "rank": 1
      }
    ],
    [
      "Ours",
      {
        "value": "71.10",
        "rank": 0
      },
      {
        "value": "60.71",
        "rank": 1
      },
      {
        "value": "60.65",
        "rank": 0
      },
      {
        "value": "58.23",
        "rank": 1
      },
      {
        "value": "69.06",
        "rank": 1
      },
      {
        "value": "65.60",
        "rank": 1
      }
    ]
  ],
  "block": [
    [
      "B=8",
      {
        "value": "63.91",
        "rank": 0
      },
      {
        "value": "66.54",
        "rank": 0
      },
      {
        "value": "49.79",
        "rank": 0
      },
      {
        "value": "68.88",
        "rank": 0
      },
      {
        "value": "52.00",
        "rank": 0
      },
      {
        "value": "55.90",
        "rank": 0
      }
    ],
    [
      "B=16",
      {
        "value": "63.05",
        "rank": 0
      },
      {
        "value": "69.14",
        "rank": 1
      },
      {
        "value": "52.12",
        "rank": 0
      },
      {
        "value": "72.28",
        "rank": 0
      },
      {
        "value": "35.20",
        "rank": 0
      },
      {
        "value": "56.95",
        "rank": 0
      }
    ],
    [
      "B=32",
      {
        "value": "62.71",
        "rank": 0
      },
      {
        "value": "67.85",
        "rank": 0
      },
      {
        "value": "53.12",
        "rank": 0
      },
      {
        "value": "67.64",
        "rank": 0
      },
      {
        "value": "55.60",
        "rank": 1
      },
      {
        "value": "53.35",
        "rank": 0
      }
    ],
    [
      "B=4",
      {
        "value": "67.63",
        "rank": 1
      },
      {
        "value": "66.84",
        "rank": 0
      },
      {
        "value": "53.21",
        "rank": 1
      },
      {
        "value": "73.84",
        "rank": 1
      },
      {
        "value": "31.20",
        "rank": 0
      },
      {
        "value": "57.16",
        "rank": 1
      }
    ]
  ]
};
