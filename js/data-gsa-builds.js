/* AgroRobot Academy — GrainStorage Academy build and verification record.
   Written by the build script from what the tools actually reported. Not written by hand,
   and not optimistic: the fields that say something was not done are the important ones.

   What was done on 2026-12-15:
     - the portable control core and its test program compiled for AVR with -Wall -Wextra
     - every Raspberry Pi service syntax-checked, self-tested and run in replay mode
       against a generated fixture, writing a real SQLite database that was then queried
     - every FreeCAD macro syntax-checked as Python
     - every install script checked with sh -n
   What was NOT done, and why:
     - the ESP32 sketches were not compiled: this machine has an AVR toolchain and no
       Xtensa toolchain, so no ESP32 firmware here has been through a compiler at all
     - the ngspice netlists were not simulated: ngspice is not installed here
     - the KiCad netlists were not imported: KiCad is not installed here
     - the core test program was compiled but never executed: there is no host C++ compiler
       and no AVR simulator on this machine. The same arithmetic is executed by the Python
       self-test, which did run, and again by the site test suite.
   Nothing here has been built in hardware. Compiling is not testing, and a replay run is
   not a measurement. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  var G = (AR.gsa = AR.gsa || {});
  G.builds = {
    date: '2026-12-15',
    tools: {
      'avr-g++': "avr-g++.exe (GCC) 7.3.0",
      python: "Python 3.7.9",
      sqlite: "SQLite 3.31.1",
      missing: ['Xtensa / ESP32 toolchain', 'ngspice', 'KiCad', 'host C++ compiler', 'AVR simulator', 'FreeCAD']
    },
    projects: {
          "GSA-P1": {
                "cad": {
                      "hash": "9f2addf91d6edd3a",
                      "ok": true
                },
                "cols": 7,
                "core": {
                      "bytes": 15216,
                      "errors": 0,
                      "hash": "ab26ba8f270d9474",
                      "ok": true,
                      "testHash": "f20a055746f5d464",
                      "warnings": 0
                },
                "fw": {
                      "compiled": false,
                      "hash": "5fb4386605359988",
                      "why": "No Xtensa toolchain on the build machine: the ESP32 sketch has not been through a compiler."
                },
                "install": {
                      "diag": "",
                      "ok": true
                },
                "net": {
                      "checked": false,
                      "hash": "fdbe23bec2dec2c8",
                      "why": "No KiCad on the build machine: the netlist is well-formed by construction and has not been imported."
                },
                "py": {
                      "hash": "a492913266d7cee3",
                      "ok": true
                },
                "replay": {
                      "channels": 6,
                      "events": {
                            "parse_error": 1,
                            "start": 1,
                            "stop": 1
                      },
                      "everyRowHasCal": true,
                      "everyRowHasUnit": true,
                      "naKeptRaw": 1,
                      "ok": true,
                      "quality": {
                            "missing": 1,
                            "ok": 143
                      },
                      "rows": 144,
                      "samples": 24
                },
                "selftest": {
                      "ok": true,
                      "report": "GSA-P1 selftest: 0 check failures"
                },
                "spice": {
                      "hash": "1e8463495463cbb0",
                      "run": false,
                      "why": "ngspice is not installed on the build machine: the netlist has not been simulated."
                }
          },
          "GSA-P2": {
                "cad": {
                      "hash": "d28bb48bda634cfc",
                      "ok": true
                },
                "cols": 7,
                "core": {
                      "bytes": 15216,
                      "errors": 0,
                      "hash": "896e021d2566ed04",
                      "ok": true,
                      "testHash": "1fc81a6e69673af2",
                      "warnings": 0
                },
                "fw": {
                      "compiled": false,
                      "hash": "37b4f96c3ea2e039",
                      "why": "No Xtensa toolchain on the build machine: the ESP32 sketch has not been through a compiler."
                },
                "install": {
                      "diag": "",
                      "ok": true
                },
                "net": {
                      "checked": false,
                      "hash": "58de34e713a7ad34",
                      "why": "No KiCad on the build machine: the netlist is well-formed by construction and has not been imported."
                },
                "py": {
                      "hash": "3eca6ce159eed07a",
                      "ok": true
                },
                "replay": {
                      "channels": 6,
                      "events": {
                            "parse_error": 1,
                            "start": 1,
                            "stop": 1
                      },
                      "everyRowHasCal": true,
                      "everyRowHasUnit": true,
                      "naKeptRaw": 1,
                      "ok": true,
                      "quality": {
                            "missing": 1,
                            "ok": 143
                      },
                      "rows": 144,
                      "samples": 24
                },
                "selftest": {
                      "ok": true,
                      "report": "GSA-P2 selftest: 0 check failures"
                },
                "spice": {
                      "hash": "78020d502abf785b",
                      "run": false,
                      "why": "ngspice is not installed on the build machine: the netlist has not been simulated."
                }
          },
          "GSA-P3": {
                "cad": {
                      "hash": "b81a44a1f1e991b2",
                      "ok": true
                },
                "cols": 11,
                "core": {
                      "bytes": 15216,
                      "errors": 0,
                      "hash": "daaef7c0e98f4835",
                      "ok": true,
                      "testHash": "1283fc87e0e52e6b",
                      "warnings": 0
                },
                "fw": {
                      "compiled": false,
                      "hash": "f7a24e6d6f87bd60",
                      "why": "No Xtensa toolchain on the build machine: the ESP32 sketch has not been through a compiler."
                },
                "install": {
                      "diag": "",
                      "ok": true
                },
                "net": {
                      "checked": false,
                      "hash": "5e33d8f8c8c0ce06",
                      "why": "No KiCad on the build machine: the netlist is well-formed by construction and has not been imported."
                },
                "py": {
                      "hash": "26c1fc47350691ed",
                      "ok": true
                },
                "replay": {
                      "channels": 10,
                      "events": {
                            "parse_error": 1,
                            "start": 1,
                            "stop": 1
                      },
                      "everyRowHasCal": true,
                      "everyRowHasUnit": true,
                      "naKeptRaw": 1,
                      "ok": true,
                      "quality": {
                            "missing": 1,
                            "ok": 239
                      },
                      "rows": 240,
                      "samples": 24
                },
                "selftest": {
                      "ok": true,
                      "report": "GSA-P3 selftest: 0 check failures"
                },
                "spice": {
                      "hash": "3537113dc3f04369",
                      "run": false,
                      "why": "ngspice is not installed on the build machine: the netlist has not been simulated."
                }
          },
          "GSA-P4": {
                "cad": {
                      "hash": "e83ff2447ea1f7d6",
                      "ok": true
                },
                "cols": 22,
                "core": {
                      "bytes": 15216,
                      "errors": 0,
                      "hash": "65964b2226358ae4",
                      "ok": true,
                      "testHash": "4d621a1665340c02",
                      "warnings": 0
                },
                "fw": {
                      "compiled": false,
                      "hash": "e0e90068f688455f",
                      "why": "No Xtensa toolchain on the build machine: the ESP32 sketch has not been through a compiler."
                },
                "install": {
                      "diag": "",
                      "ok": true
                },
                "net": {
                      "checked": false,
                      "hash": "6476d6935914dc06",
                      "why": "No KiCad on the build machine: the netlist is well-formed by construction and has not been imported."
                },
                "py": {
                      "hash": "c6de1b0cfc4e8972",
                      "ok": true
                },
                "replay": {
                      "channels": 21,
                      "events": {
                            "parse_error": 1,
                            "start": 1,
                            "stop": 1
                      },
                      "everyRowHasCal": true,
                      "everyRowHasUnit": true,
                      "naKeptRaw": 1,
                      "ok": true,
                      "quality": {
                            "missing": 1,
                            "ok": 503
                      },
                      "rows": 504,
                      "samples": 24
                },
                "selftest": {
                      "ok": true,
                      "report": "GSA-P4 selftest: 0 check failures"
                },
                "spice": {
                      "hash": "ffbd9053358e4665",
                      "run": false,
                      "why": "ngspice is not installed on the build machine: the netlist has not been simulated."
                }
          },
          "GSA-P5": {
                "cad": {
                      "hash": "17d614077d6e96e0",
                      "ok": true
                },
                "cols": 33,
                "core": {
                      "bytes": 15216,
                      "errors": 0,
                      "hash": "8c8934917df71d3c",
                      "ok": true,
                      "testHash": "f10d433e67aed94d",
                      "warnings": 0
                },
                "fw": {
                      "compiled": false,
                      "hash": "0c81f5a731abca78",
                      "why": "No Xtensa toolchain on the build machine: the ESP32 sketch has not been through a compiler."
                },
                "install": {
                      "diag": "",
                      "ok": true
                },
                "net": {
                      "checked": false,
                      "hash": "5ff74bc26f2fe0e6",
                      "why": "No KiCad on the build machine: the netlist is well-formed by construction and has not been imported."
                },
                "py": {
                      "hash": "029d580ac2710238",
                      "ok": true
                },
                "replay": {
                      "channels": 32,
                      "events": {
                            "parse_error": 1,
                            "start": 1,
                            "stop": 1
                      },
                      "everyRowHasCal": true,
                      "everyRowHasUnit": true,
                      "naKeptRaw": 25,
                      "ok": true,
                      "quality": {
                            "missing": 25,
                            "ok": 743
                      },
                      "rows": 768,
                      "samples": 24
                },
                "selftest": {
                      "ok": true,
                      "report": "GSA-P5 selftest: 0 check failures"
                },
                "spice": {
                      "hash": "5c614b6d4845c049",
                      "run": false,
                      "why": "ngspice is not installed on the build machine: the netlist has not been simulated."
                }
          },
          "GSA-P6": {
                "cad": {
                      "hash": "c4da3ddb27dc65cd",
                      "ok": true
                },
                "cols": 27,
                "core": {
                      "bytes": 15216,
                      "errors": 0,
                      "hash": "8493f3e82ff9c394",
                      "ok": true,
                      "testHash": "e3340c29ad8f1c97",
                      "warnings": 0
                },
                "fw": {
                      "compiled": false,
                      "hash": "c8663abd23914ae4",
                      "why": "No Xtensa toolchain on the build machine: the ESP32 sketch has not been through a compiler."
                },
                "install": {
                      "diag": "",
                      "ok": true
                },
                "net": {
                      "checked": false,
                      "hash": "6d30447222d91aa0",
                      "why": "No KiCad on the build machine: the netlist is well-formed by construction and has not been imported."
                },
                "py": {
                      "hash": "2ab4fc64c45aeb78",
                      "ok": true
                },
                "replay": {
                      "channels": 26,
                      "events": {
                            "parse_error": 1,
                            "start": 1,
                            "stop": 1
                      },
                      "everyRowHasCal": true,
                      "everyRowHasUnit": true,
                      "naKeptRaw": 1,
                      "ok": true,
                      "quality": {
                            "missing": 1,
                            "ok": 623
                      },
                      "rows": 624,
                      "samples": 24
                },
                "selftest": {
                      "ok": true,
                      "report": "GSA-P6 selftest: 0 check failures"
                },
                "spice": {
                      "hash": "f98b70885d348ef8",
                      "run": false,
                      "why": "ngspice is not installed on the build machine: the netlist has not been simulated."
                }
          },
          "GSA-P7": {
                "cad": {
                      "hash": "e9acbf6fe88c69c4",
                      "ok": true
                },
                "cols": 14,
                "core": {
                      "bytes": 15216,
                      "errors": 0,
                      "hash": "48f881c1c074bd09",
                      "ok": true,
                      "testHash": "4fb79286bab0b148",
                      "warnings": 0
                },
                "fw": {
                      "compiled": false,
                      "hash": "62fd9acda1ef59bb",
                      "why": "No Xtensa toolchain on the build machine: the ESP32 sketch has not been through a compiler."
                },
                "install": {
                      "diag": "",
                      "ok": true
                },
                "net": {
                      "checked": false,
                      "hash": "f57115e1b2b832de",
                      "why": "No KiCad on the build machine: the netlist is well-formed by construction and has not been imported."
                },
                "py": {
                      "hash": "9709fcb53f2ac78c",
                      "ok": true
                },
                "replay": {
                      "channels": 13,
                      "events": {
                            "parse_error": 1,
                            "start": 1,
                            "stop": 1
                      },
                      "everyRowHasCal": true,
                      "everyRowHasUnit": true,
                      "naKeptRaw": 1,
                      "ok": true,
                      "quality": {
                            "missing": 1,
                            "ok": 311
                      },
                      "rows": 312,
                      "samples": 24
                },
                "selftest": {
                      "ok": true,
                      "report": "GSA-P7 selftest: 0 check failures"
                },
                "spice": {
                      "hash": "dd8c1878815e10c1",
                      "run": false,
                      "why": "ngspice is not installed on the build machine: the netlist has not been simulated."
                }
          }
    },
    summary: {
          "cadChecked": 7,
          "coreWarnings": 0,
          "coresCompiled": 7,
          "firmwareCompiled": 0,
          "installChecked": 7,
          "projects": 7,
          "pyCompiled": 7,
          "replaysRun": 7,
          "rowsWritten": 2736,
          "selftestsPassed": 7,
          "spiceRun": 0
    }
  };
})();
