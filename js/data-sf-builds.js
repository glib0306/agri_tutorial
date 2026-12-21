/* AgroRobot Academy — SF-IIMS build and verification record.
   Written by a script from what the tools actually reported, project by project. Not written by
   hand and not optimistic: the fields that say something was NOT done are the ones worth reading.

   What was done on 2026-12-16, on the machine that generated this site:
     - the portable control core of all 7 projects compiled for AVR with -Wall -Wextra, through a
       generated check translation unit that takes the address of every function in the header, so
       nothing was silently discarded as an unused static. 0 warnings.
     - every FreeCAD macro and every recording service byte-compiled as Python: 14 files.
     - every recording service ran --selftest: 156 checks in total, 0 failures. The checks are
       the published formulas against an independent Python reference — Buck saturation vapour
       pressure and VPD, the dew point by inverting Buck, Topp permittivity to water content,
       available water, Benson and Krause dissolved-oxygen saturation at 20, 30 and 28 degC — and
       then every path of the irrigation decision, including the two that matter most: a missing
       soil reading and a stale level reading must both refuse to water.
     - every recording service ran --replay 200 against real SQLite 3.31.1: 11000 rows written across
       the seven projects, 11000 duplicate rows refused when the whole batch was sent a second time,
       no orphan decisions, no row carrying an engineering value behind a bad quality flag.
     - every install script checked with sh -n: 7 of 7.
     - every netlist checked for balanced parentheses: 7 of 7.
     - every one of the 77 generated files hashed with SHA-256 by Python, and the hash compared
       against the independent JavaScript implementation this site uses to show it: 77 of 77
       agree. That is why the hash on the page can be trusted to be the hash of the file.

   What was NOT done, and why each one matters:
     - no ESP32 firmware was compiled. This machine has an AVR toolchain and no Xtensa toolchain,
       so src/main.cpp in every project is source that no compiler has read. Expect errors.
     - the host test for the control core was never compiled and never run. There is no host C++
       compiler here. Its expected values came from the Python reference, which did run — but a
       value checked in Python is not a value checked in C++, and this record does not pretend
       otherwise.
     - no ngspice deck was simulated. Every corner frequency, settling time and voltage in every
       deck is hand arithmetic from the component values, not a simulator result.
     - no KiCad netlist was imported, no footprint verified to exist, no electrical rule check run,
       no board laid out.
     - no FreeCAD macro was opened, so no solid has been built and no interference checked.
     - no install script was executed and no systemd unit was loaded.
     - no calibration in any service is a measurement. Every slope and offset is a datasheet
       starting point, and a pH electrode or a soil probe calibrated from a datasheet is a sensor
       producing confident nonsense.
   Nothing here has been built in hardware. No greenhouse, field, pond or shed has been
   instrumented, no valve has opened, and no yield, water saving, accuracy or uptime figure
   anywhere on this site is a measurement. Compiling is not testing, and a replay against
   synthetic data is not a measurement of anything in the world. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  var G = (AR.sf = AR.sf || {});
  G.builds = {
    date: '2026-12-16',
    tools: {
      'avr-g++': "avr-g++.exe (GCC) 7.3.0",
      python: "Python 3.7.9",
      sqlite: "SQLite 3.31.1 via the Python standard library",
      sh: "GNU bash, version 5.2.37(1)-release (x86_64-pc-msys), used only for sh -n",
      missing: ['Xtensa / ESP32 toolchain', 'host C++ compiler', 'ngspice', 'KiCad',
        'FreeCAD', 'AVR simulator', 'systemd', 'a Raspberry Pi', 'PostgreSQL',
        'any SF-IIMS hardware', 'any instrumented farm']
    },
    projects: {
      "SF-P1": {
            "cad": {
                  "bytes": 2611,
                  "file": "SF-P1-MEC-000.FCMacro",
                  "opened": false,
                  "pyCompiled": true,
                  "sha256": "56aee29fcec0c2121e3f6befc4e4f05fb761306a3f9c6e08336e1451200fee3e",
                  "why": "FreeCAD is not installed on this machine. The macro has been checked as Python with py_compile and nothing more: no solid has ever been built from it, no dimension has been checked against a real part, and no interference has been looked for."
            },
            "core": {
                  "bytes": 12743,
                  "checkFile": "sf-p1_core_check.cpp",
                  "checkSha256": "797a48c652806e0e537025b741eadde583138f8ad367828069ebe4791e8ef191",
                  "cmd": "avr-g++ -std=c++11 -Wall -Wextra -Os -mmcu=atmega328p -c",
                  "compiled": true,
                  "file": "sf_core.h",
                  "output": "(no output)",
                  "sha256": "61f7e39826dc034e69c5fbf6346e8996c4cff8feaad4b3b223bf760b61e75566",
                  "testBytes": 6765,
                  "testCompiled": false,
                  "testFile": "sf-p1_core_test.cpp",
                  "testRun": false,
                  "testSha256": "9f49c2e1ca818a41e1a9c45dae0b6664a10827ddef9303f6ec736492536c1f18",
                  "testWhy": "There is no host C++ compiler on this machine, and avr-g++ cannot build the test because avr-libc has no <cstdio> or <cmath>. The host test has never been compiled and never run. Its expected values come from an independent Python reference that WAS run, which is a different and weaker claim.",
                  "warnings": 0
            },
            "fw": {
                  "bytes": 7849,
                  "compiled": false,
                  "file": "main.cpp",
                  "iniSha256": "9430c189e9dc089dcc1d358efb499b659f3cf7e46320306d27872e0bccf77873",
                  "sha256": "d9faddfdce2dee84bc90a048fa0dc0afded9edee422171368fe756412172dba6",
                  "why": "No Xtensa toolchain is installed on this machine; the PlatformIO installation here has the AVR toolchain only. src/main.cpp has never been read by a compiler, and neither has platformio.ini been used to resolve a single library name."
            },
            "install": {
                  "bytes": 2046,
                  "executed": false,
                  "file": "install.sh",
                  "sha256": "3120fecbeb79c328c71c61efa0bd04c31d4977a116a9b746a35276355eeb20df",
                  "shnOk": true,
                  "unitFile": "sf-greenhouse-climate.service",
                  "unitLoaded": false,
                  "unitSha256": "16a7b5bae780ac94202c4d9391ccd5fead9a3c1da569cadb91aaeb0a74c246bb",
                  "unitWhy": "The systemd unit has never been loaded. systemd is not present on this machine, so systemd-analyze verify could not be run on it either.",
                  "why": "Checked with sh -n and never executed. This machine is not a Raspberry Pi, has no systemd and no serial device; running it would install nothing that could work."
            },
            "net": {
                  "bytes": 8862,
                  "file": "SF-P1-ELE-001.net",
                  "imported": false,
                  "parensBalanced": true,
                  "sha256": "1876cadd3c51c0ce1a9acabd8ef4060141e85e01ba3107fbe0f8ba25cac00091",
                  "why": "KiCad is not installed on this machine. The netlist is generated connectivity written to the netlist format and never read back by the tool it is written for. No footprint has been verified to exist, no electrical rule check has been run, no board laid out."
            },
            "service": {
                  "bytes": 23083,
                  "file": "sf_greenhouse_climate_service.py",
                  "pyCompiled": true,
                  "replayDupFirst": 0,
                  "replayDupRetry": 1200,
                  "replayMissingKept": 4,
                  "replayOk": true,
                  "replayReport": "# SF-P1 replay: 200 samples, 6 channels\r\nrows written          1200\r\nrows in database      1200 (expected 1200)\r\ndistinct channels     6 (expected 6)\r\ndecisions             200 (expected 200)\r\nduplicates refused    0 on the first pass, 1200 on the retry\r\nmissing readings kept 4 (stored as missing, not as zero)\r\nnon-ok with a value   0 (must be 0: a bad reading has no value)\r\norphan decisions      0 (must be 0)\r\nRESULT                pass",
                  "replayRows": 1200,
                  "replaySamples": 200,
                  "selftestChecks": 21,
                  "selftestFailures": 0,
                  "selftestOk": true,
                  "sha256": "718ba2c777ef66511a80c37a56f077c93e716fdc9d03a74ce1806a7e9cff926b"
            },
            "sim": {
                  "bytes": 969,
                  "file": "SF-P1-SIM-001.cir",
                  "run": false,
                  "sha256": "b218fce30ac7ee238aba5552028dee49168aedc7a48dcffcb8d217617c1b9903",
                  "why": "ngspice is not installed on this machine. The deck has never been simulated, so no corner frequency, settling time or waveform anywhere on this site is a simulator result. Every expected value in the deck was computed by hand."
            }
      },
      "SF-P2": {
            "cad": {
                  "bytes": 2607,
                  "file": "SF-P2-MEC-000.FCMacro",
                  "opened": false,
                  "pyCompiled": true,
                  "sha256": "83902c4ecefca16163a577ee58e610a9f27bc080253fa7287be2dbf8304a8c7c",
                  "why": "FreeCAD is not installed on this machine. The macro has been checked as Python with py_compile and nothing more: no solid has ever been built from it, no dimension has been checked against a real part, and no interference has been looked for."
            },
            "core": {
                  "bytes": 12739,
                  "checkFile": "sf-p2_core_check.cpp",
                  "checkSha256": "a108f43c064b72a9982731fe7334e7a32abc3fd93a3f818fe052747cd52ef197",
                  "cmd": "avr-g++ -std=c++11 -Wall -Wextra -Os -mmcu=atmega328p -c",
                  "compiled": true,
                  "file": "sf_core.h",
                  "output": "(no output)",
                  "sha256": "4b2e38ec29e4c0cac1214808264e42ec28edf7765bcaa0ee0098ad966e07e27c",
                  "testBytes": 6765,
                  "testCompiled": false,
                  "testFile": "sf-p2_core_test.cpp",
                  "testRun": false,
                  "testSha256": "08fe9384d5258a703bf1e196211b305161ccbdd1931157502800a92911c17e08",
                  "testWhy": "There is no host C++ compiler on this machine, and avr-g++ cannot build the test because avr-libc has no <cstdio> or <cmath>. The host test has never been compiled and never run. Its expected values come from an independent Python reference that WAS run, which is a different and weaker claim.",
                  "warnings": 0
            },
            "fw": {
                  "bytes": 9867,
                  "compiled": false,
                  "file": "main.cpp",
                  "iniSha256": "ba0ea1222944d12b3a22ab7ba0899c302e8d9f058f9d4bcd86202fbf3c34ea4e",
                  "sha256": "2acc678b744f6d98f3d7eac820aa7d1ed6a0ff5364c4d6a6cd90284bc533e2c8",
                  "why": "No Xtensa toolchain is installed on this machine; the PlatformIO installation here has the AVR toolchain only. src/main.cpp has never been read by a compiler, and neither has platformio.ini been used to resolve a single library name."
            },
            "install": {
                  "bytes": 2032,
                  "executed": false,
                  "file": "install.sh",
                  "sha256": "adc261b6a91366a7c196ad71789abc7d997206bd394ad67a687d6387ca47677a",
                  "shnOk": true,
                  "unitFile": "sf-field-station.service",
                  "unitLoaded": false,
                  "unitSha256": "c1eecd81aab8195a5ade1d1fbbc0ce7f3cb49b7bb23f2d4b9540574643b3a07c",
                  "unitWhy": "The systemd unit has never been loaded. systemd is not present on this machine, so systemd-analyze verify could not be run on it either.",
                  "why": "Checked with sh -n and never executed. This machine is not a Raspberry Pi, has no systemd and no serial device; running it would install nothing that could work."
            },
            "net": {
                  "bytes": 10869,
                  "file": "SF-P2-ELE-001.net",
                  "imported": false,
                  "parensBalanced": true,
                  "sha256": "3f5e8cebf1b3f566f70675d8e8f2dc2ca715498bafacb95c610b17313cf3908d",
                  "why": "KiCad is not installed on this machine. The netlist is generated connectivity written to the netlist format and never read back by the tool it is written for. No footprint has been verified to exist, no electrical rule check has been run, no board laid out."
            },
            "service": {
                  "bytes": 23309,
                  "file": "sf_field_station_service.py",
                  "pyCompiled": true,
                  "replayDupFirst": 0,
                  "replayDupRetry": 1800,
                  "replayMissingKept": 4,
                  "replayOk": true,
                  "replayReport": "# SF-P2 replay: 200 samples, 9 channels\r\nrows written          1800\r\nrows in database      1800 (expected 1800)\r\ndistinct channels     9 (expected 9)\r\ndecisions             200 (expected 200)\r\nduplicates refused    0 on the first pass, 1800 on the retry\r\nmissing readings kept 4 (stored as missing, not as zero)\r\nnon-ok with a value   0 (must be 0: a bad reading has no value)\r\norphan decisions      0 (must be 0)\r\nRESULT                pass",
                  "replayRows": 1800,
                  "replaySamples": 200,
                  "selftestChecks": 21,
                  "selftestFailures": 0,
                  "selftestOk": true,
                  "sha256": "e0501ac0ea368f49cfc9a1f141ed14f8c8556422a59fa7042787ef16442c2edd"
            },
            "sim": {
                  "bytes": 964,
                  "file": "SF-P2-SIM-001.cir",
                  "run": false,
                  "sha256": "a2cf6efc43e791eb9da93a9c3e2fa9fbaff7ecc6172a3f457a48a00e455efbaf",
                  "why": "ngspice is not installed on this machine. The deck has never been simulated, so no corner frequency, settling time or waveform anywhere on this site is a simulator result. Every expected value in the deck was computed by hand."
            }
      },
      "SF-P3": {
            "cad": {
                  "bytes": 2614,
                  "file": "SF-P3-MEC-000.FCMacro",
                  "opened": false,
                  "pyCompiled": true,
                  "sha256": "caac7df453eb68730d71a2704328e103f0f1d6931b068b6fe67a50f9055a8d77",
                  "why": "FreeCAD is not installed on this machine. The macro has been checked as Python with py_compile and nothing more: no solid has ever been built from it, no dimension has been checked against a real part, and no interference has been looked for."
            },
            "core": {
                  "bytes": 12746,
                  "checkFile": "sf-p3_core_check.cpp",
                  "checkSha256": "74f09aff361af7dcfaa51d8972ca3ba853556d79e36f4f2d6fe4688b30272993",
                  "cmd": "avr-g++ -std=c++11 -Wall -Wextra -Os -mmcu=atmega328p -c",
                  "compiled": true,
                  "file": "sf_core.h",
                  "output": "(no output)",
                  "sha256": "32b4adf04966a3d69510099fafa323ddea56cacb267a359ffe0b4fd1350ae2eb",
                  "testBytes": 6765,
                  "testCompiled": false,
                  "testFile": "sf-p3_core_test.cpp",
                  "testRun": false,
                  "testSha256": "4e2f8955def3689422edb68d5330a8d100d0c53df2200ed11ce126e94169da2a",
                  "testWhy": "There is no host C++ compiler on this machine, and avr-g++ cannot build the test because avr-libc has no <cstdio> or <cmath>. The host test has never been compiled and never run. Its expected values come from an independent Python reference that WAS run, which is a different and weaker claim.",
                  "warnings": 0
            },
            "fw": {
                  "bytes": 11156,
                  "compiled": false,
                  "file": "main.cpp",
                  "iniSha256": "1ea580d5d8f765c057d35ad7f85d02c7fa271214828cbad1029e0b901e4f70e9",
                  "sha256": "d4234e32e96320750d6f1defaa6d0903b72e8013f1ef8af075cbf918b5f432aa",
                  "why": "No Xtensa toolchain is installed on this machine; the PlatformIO installation here has the AVR toolchain only. src/main.cpp has never been read by a compiler, and neither has platformio.ini been used to resolve a single library name."
            },
            "install": {
                  "bytes": 2055,
                  "executed": false,
                  "file": "install.sh",
                  "sha256": "d12628afa40437ca947bfeee745af7db4cd76dd5cd62d63bf27a3d7875c11403",
                  "shnOk": true,
                  "unitFile": "sf-irrigation-controller.service",
                  "unitLoaded": false,
                  "unitSha256": "203a169a62401dfa680cd1fdbf5fc14ae024b67b60c0191b06adc98857fffc70",
                  "unitWhy": "The systemd unit has never been loaded. systemd is not present on this machine, so systemd-analyze verify could not be run on it either.",
                  "why": "Checked with sh -n and never executed. This machine is not a Raspberry Pi, has no systemd and no serial device; running it would install nothing that could work."
            },
            "net": {
                  "bytes": 15945,
                  "file": "SF-P3-ELE-001.net",
                  "imported": false,
                  "parensBalanced": true,
                  "sha256": "de070efe64655f1cc3ce1845501ba696c6e4e7577073ea8bfecbb24a543dbb36",
                  "why": "KiCad is not installed on this machine. The netlist is generated connectivity written to the netlist format and never read back by the tool it is written for. No footprint has been verified to exist, no electrical rule check has been run, no board laid out."
            },
            "service": {
                  "bytes": 23518,
                  "file": "sf_irrigation_controller_service.py",
                  "pyCompiled": true,
                  "replayDupFirst": 0,
                  "replayDupRetry": 1600,
                  "replayMissingKept": 4,
                  "replayOk": true,
                  "replayReport": "# SF-P3 replay: 200 samples, 8 channels\r\nrows written          1600\r\nrows in database      1600 (expected 1600)\r\ndistinct channels     8 (expected 8)\r\ndecisions             200 (expected 200)\r\nduplicates refused    0 on the first pass, 1600 on the retry\r\nmissing readings kept 4 (stored as missing, not as zero)\r\nnon-ok with a value   0 (must be 0: a bad reading has no value)\r\norphan decisions      0 (must be 0)\r\nRESULT                pass",
                  "replayRows": 1600,
                  "replaySamples": 200,
                  "selftestChecks": 24,
                  "selftestFailures": 0,
                  "selftestOk": true,
                  "sha256": "f479142197e3f3c4c590ad90acbe8155a435cfac21595c94a671a559eb513aeb"
            },
            "sim": {
                  "bytes": 929,
                  "file": "SF-P3-SIM-001.cir",
                  "run": false,
                  "sha256": "3a61f492f684eb9997f81ac7a06960ead732e17579cf24c76900e93692f7819b",
                  "why": "ngspice is not installed on this machine. The deck has never been simulated, so no corner frequency, settling time or waveform anywhere on this site is a simulator result. Every expected value in the deck was computed by hand."
            }
      },
      "SF-P4": {
            "cad": {
                  "bytes": 2610,
                  "file": "SF-P4-MEC-000.FCMacro",
                  "opened": false,
                  "pyCompiled": true,
                  "sha256": "8e844ea4c4afb28fe435bd55569b5f3af24ebdd5295ec86855d5688bedb905e1",
                  "why": "FreeCAD is not installed on this machine. The macro has been checked as Python with py_compile and nothing more: no solid has ever been built from it, no dimension has been checked against a real part, and no interference has been looked for."
            },
            "core": {
                  "bytes": 12742,
                  "checkFile": "sf-p4_core_check.cpp",
                  "checkSha256": "e708b8548725bae99e3dcb309212bdeca74cde79a6bb577a62381fc94933fdf9",
                  "cmd": "avr-g++ -std=c++11 -Wall -Wextra -Os -mmcu=atmega328p -c",
                  "compiled": true,
                  "file": "sf_core.h",
                  "output": "(no output)",
                  "sha256": "868cbf6eb689c6c89cb090ef3f857b9bf62dd3e4a49371e71aaa1efc4a757cd0",
                  "testBytes": 6765,
                  "testCompiled": false,
                  "testFile": "sf-p4_core_test.cpp",
                  "testRun": false,
                  "testSha256": "43a820758805571fef021254c80855549e140628504ed009275929fce8db3db0",
                  "testWhy": "There is no host C++ compiler on this machine, and avr-g++ cannot build the test because avr-libc has no <cstdio> or <cmath>. The host test has never been compiled and never run. Its expected values come from an independent Python reference that WAS run, which is a different and weaker claim.",
                  "warnings": 0
            },
            "fw": {
                  "bytes": 7212,
                  "compiled": false,
                  "file": "main.cpp",
                  "iniSha256": "876a22fbc524397ca0ff6ee94942e802116eef9782e46847b20fa2f844fa52d8",
                  "sha256": "61673ad438868330b64e04048646a6f5f986f4744f951a12ec97099f03d58480",
                  "why": "No Xtensa toolchain is installed on this machine; the PlatformIO installation here has the AVR toolchain only. src/main.cpp has never been read by a compiler, and neither has platformio.ini been used to resolve a single library name."
            },
            "install": {
                  "bytes": 2023,
                  "executed": false,
                  "file": "install.sh",
                  "sha256": "7e9c88e12075e51e0e9ce8db36c6bdcf2bcfe395c777d349bd64dee696b70da2",
                  "shnOk": true,
                  "unitFile": "sf-gateway.service",
                  "unitLoaded": false,
                  "unitSha256": "c6f0a7ddb57bfaf797fc8e6b1f5ff69564781adc3308e8aed71ff8be3e634a91",
                  "unitWhy": "The systemd unit has never been loaded. systemd is not present on this machine, so systemd-analyze verify could not be run on it either.",
                  "why": "Checked with sh -n and never executed. This machine is not a Raspberry Pi, has no systemd and no serial device; running it would install nothing that could work."
            },
            "net": {
                  "bytes": 7858,
                  "file": "SF-P4-ELE-001.net",
                  "imported": false,
                  "parensBalanced": true,
                  "sha256": "5fd7514c30c722a753c027d01cb248753bc19783e54314bceb6247e6c7310762",
                  "why": "KiCad is not installed on this machine. The netlist is generated connectivity written to the netlist format and never read back by the tool it is written for. No footprint has been verified to exist, no electrical rule check has been run, no board laid out."
            },
            "service": {
                  "bytes": 22921,
                  "file": "sf_gateway_service.py",
                  "pyCompiled": true,
                  "replayDupFirst": 0,
                  "replayDupRetry": 1000,
                  "replayMissingKept": 4,
                  "replayOk": true,
                  "replayReport": "# SF-P4 replay: 200 samples, 5 channels\r\nrows written          1000\r\nrows in database      1000 (expected 1000)\r\ndistinct channels     5 (expected 5)\r\ndecisions             200 (expected 200)\r\nduplicates refused    0 on the first pass, 1000 on the retry\r\nmissing readings kept 4 (stored as missing, not as zero)\r\nnon-ok with a value   0 (must be 0: a bad reading has no value)\r\norphan decisions      0 (must be 0)\r\nRESULT                pass",
                  "replayRows": 1000,
                  "replaySamples": 200,
                  "selftestChecks": 21,
                  "selftestFailures": 0,
                  "selftestOk": true,
                  "sha256": "cebcc236c8433ee14ec4db8b243038fa232231bdc098a8577a14d8f0111a695d"
            },
            "sim": {
                  "bytes": 770,
                  "file": "SF-P4-SIM-001.cir",
                  "run": false,
                  "sha256": "1ad66171c18a68ead973a0e0c8aae474428e3f73b034e14f1cb9f7d24a0e6108",
                  "why": "ngspice is not installed on this machine. The deck has never been simulated, so no corner frequency, settling time or waveform anywhere on this site is a simulator result. Every expected value in the deck was computed by hand."
            }
      },
      "SF-P5": {
            "cad": {
                  "bytes": 2603,
                  "file": "SF-P5-MEC-000.FCMacro",
                  "opened": false,
                  "pyCompiled": true,
                  "sha256": "e0434b279125fb1505399b4824a262ad20fb46fc87d4a142f11dff281b5f191d",
                  "why": "FreeCAD is not installed on this machine. The macro has been checked as Python with py_compile and nothing more: no solid has ever been built from it, no dimension has been checked against a real part, and no interference has been looked for."
            },
            "core": {
                  "bytes": 13820,
                  "checkFile": "sf-p5_core_check.cpp",
                  "checkSha256": "72d30da7a25003773bc43aff2de8718e392937aafb3e7bd25bada2b9c5537672",
                  "cmd": "avr-g++ -std=c++11 -Wall -Wextra -Os -mmcu=atmega328p -c",
                  "compiled": true,
                  "file": "sf_core.h",
                  "output": "(no output)",
                  "sha256": "bfae5c2aa9b4b35889baa193c0baea67174bfee3f409dfa55e80a31452690797",
                  "testBytes": 7532,
                  "testCompiled": false,
                  "testFile": "sf-p5_core_test.cpp",
                  "testRun": false,
                  "testSha256": "f89e8d40f73a7e73f216fbd23119c18537327da7526ff3428418cc95c291950e",
                  "testWhy": "There is no host C++ compiler on this machine, and avr-g++ cannot build the test because avr-libc has no <cstdio> or <cmath>. The host test has never been compiled and never run. Its expected values come from an independent Python reference that WAS run, which is a different and weaker claim.",
                  "warnings": 0
            },
            "fw": {
                  "bytes": 9343,
                  "compiled": false,
                  "file": "main.cpp",
                  "iniSha256": "2756cd43d92ec2864ad3c83170c1ee270bd0848a2db7bb8ec19c108a03f97213",
                  "sha256": "81b2fd2a355cb779afea5289ee79a130e044df6640a07af9ed554d57f7416f02",
                  "why": "No Xtensa toolchain is installed on this machine; the PlatformIO installation here has the AVR toolchain only. src/main.cpp has never been read by a compiler, and neither has platformio.ini been used to resolve a single library name."
            },
            "install": {
                  "bytes": 2026,
                  "executed": false,
                  "file": "install.sh",
                  "sha256": "e1a76fdc632c32c4505cecbe95cdd35f653e55122acc1723e836adc7ee1c6144",
                  "shnOk": true,
                  "unitFile": "sf-pond-monitor.service",
                  "unitLoaded": false,
                  "unitSha256": "7c06a4e5512fd14f06a57afa3784f6511d86ed4734a92ada994b4ddc96352e7c",
                  "unitWhy": "The systemd unit has never been loaded. systemd is not present on this machine, so systemd-analyze verify could not be run on it either.",
                  "why": "Checked with sh -n and never executed. This machine is not a Raspberry Pi, has no systemd and no serial device; running it would install nothing that could work."
            },
            "net": {
                  "bytes": 13099,
                  "file": "SF-P5-ELE-001.net",
                  "imported": false,
                  "parensBalanced": true,
                  "sha256": "86d0b38f2f8e20dabedee6186d8f9964614800bfeaa9290d5d57b5ba6cb21811",
                  "why": "KiCad is not installed on this machine. The netlist is generated connectivity written to the netlist format and never read back by the tool it is written for. No footprint has been verified to exist, no electrical rule check has been run, no board laid out."
            },
            "service": {
                  "bytes": 23296,
                  "file": "sf_pond_monitor_service.py",
                  "pyCompiled": true,
                  "replayDupFirst": 0,
                  "replayDupRetry": 1600,
                  "replayMissingKept": 4,
                  "replayOk": true,
                  "replayReport": "# SF-P5 replay: 200 samples, 8 channels\r\nrows written          1600\r\nrows in database      1600 (expected 1600)\r\ndistinct channels     8 (expected 8)\r\ndecisions             200 (expected 200)\r\nduplicates refused    0 on the first pass, 1600 on the retry\r\nmissing readings kept 4 (stored as missing, not as zero)\r\nnon-ok with a value   0 (must be 0: a bad reading has no value)\r\norphan decisions      0 (must be 0)\r\nRESULT                pass",
                  "replayRows": 1600,
                  "replaySamples": 200,
                  "selftestChecks": 24,
                  "selftestFailures": 0,
                  "selftestOk": true,
                  "sha256": "72d071c4ae213902c2b9b80c2bbc6f6c1c4ae606d222f3e3de69802537a954ee"
            },
            "sim": {
                  "bytes": 942,
                  "file": "SF-P5-SIM-001.cir",
                  "run": false,
                  "sha256": "0dab34d4b6393d574b0d85646d65a259fd4d5e5fbcac7d5a7da2f2e16db959c4",
                  "why": "ngspice is not installed on this machine. The deck has never been simulated, so no corner frequency, settling time or waveform anywhere on this site is a simulator result. Every expected value in the deck was computed by hand."
            }
      },
      "SF-P6": {
            "cad": {
                  "bytes": 2622,
                  "file": "SF-P6-MEC-000.FCMacro",
                  "opened": false,
                  "pyCompiled": true,
                  "sha256": "9c1ef767f9b3dd95edec4a221f87529293fcb41fde2d5e7b942e12400e1b2800",
                  "why": "FreeCAD is not installed on this machine. The macro has been checked as Python with py_compile and nothing more: no solid has ever been built from it, no dimension has been checked against a real part, and no interference has been looked for."
            },
            "core": {
                  "bytes": 12753,
                  "checkFile": "sf-p6_core_check.cpp",
                  "checkSha256": "978b477444b9e039a281d059e3e6b456b487f65d4f8fcfc38aaa39503583ca26",
                  "cmd": "avr-g++ -std=c++11 -Wall -Wextra -Os -mmcu=atmega328p -c",
                  "compiled": true,
                  "file": "sf_core.h",
                  "output": "(no output)",
                  "sha256": "49878a25ea25632ff57a03c5defad85d3394e04475dc3cb23e621c98ba7db194",
                  "testBytes": 6765,
                  "testCompiled": false,
                  "testFile": "sf-p6_core_test.cpp",
                  "testRun": false,
                  "testSha256": "33b8d8278a841c7462ed20f25ba65b355134b1266864e827fd4ff0eb7eedb5ce",
                  "testWhy": "There is no host C++ compiler on this machine, and avr-g++ cannot build the test because avr-libc has no <cstdio> or <cmath>. The host test has never been compiled and never run. Its expected values come from an independent Python reference that WAS run, which is a different and weaker claim.",
                  "warnings": 0
            },
            "fw": {
                  "bytes": 11288,
                  "compiled": false,
                  "file": "main.cpp",
                  "iniSha256": "ab736d5e8f0f166008d6b25c9d7fc9fa0b140fc97cf7d8b669d13e0bccc21108",
                  "sha256": "a0d75287ff0827a8568f2105c6780a84c9b7ae6bbf6a4b7d9d7ce2087a8a3f9f",
                  "why": "No Xtensa toolchain is installed on this machine; the PlatformIO installation here has the AVR toolchain only. src/main.cpp has never been read by a compiler, and neither has platformio.ini been used to resolve a single library name."
            },
            "install": {
                  "bytes": 2048,
                  "executed": false,
                  "file": "install.sh",
                  "sha256": "97a1b32ea71409c1fffb2db0a4ec6c7187642f00bd35ed24c14ef471d0ea7c09",
                  "shnOk": true,
                  "unitFile": "sf-livestock-shed.service",
                  "unitLoaded": false,
                  "unitSha256": "f8c261272add1cf6bf51258051849fa68efea95f662d4bd7af863ab8bc9e2768",
                  "unitWhy": "The systemd unit has never been loaded. systemd is not present on this machine, so systemd-analyze verify could not be run on it either.",
                  "why": "Checked with sh -n and never executed. This machine is not a Raspberry Pi, has no systemd and no serial device; running it would install nothing that could work."
            },
            "net": {
                  "bytes": 14933,
                  "file": "SF-P6-ELE-001.net",
                  "imported": false,
                  "parensBalanced": true,
                  "sha256": "a32880fb315e5230b578f0e38f76e0c39c8d189c801893923d70f9e5be6f52d7",
                  "why": "KiCad is not installed on this machine. The netlist is generated connectivity written to the netlist format and never read back by the tool it is written for. No footprint has been verified to exist, no electrical rule check has been run, no board laid out."
            },
            "service": {
                  "bytes": 23543,
                  "file": "sf_livestock_shed_service.py",
                  "pyCompiled": true,
                  "replayDupFirst": 0,
                  "replayDupRetry": 2200,
                  "replayMissingKept": 4,
                  "replayOk": true,
                  "replayReport": "# SF-P6 replay: 200 samples, 11 channels\r\nrows written          2200\r\nrows in database      2200 (expected 2200)\r\ndistinct channels     11 (expected 11)\r\ndecisions             200 (expected 200)\r\nduplicates refused    0 on the first pass, 2200 on the retry\r\nmissing readings kept 4 (stored as missing, not as zero)\r\nnon-ok with a value   0 (must be 0: a bad reading has no value)\r\norphan decisions      0 (must be 0)\r\nRESULT                pass",
                  "replayRows": 2200,
                  "replaySamples": 200,
                  "selftestChecks": 24,
                  "selftestFailures": 0,
                  "selftestOk": true,
                  "sha256": "f19df0320eccfca85bd0ee52d378f9d5a0fec56ea33cc0d4ba483c9fefa4f697"
            },
            "sim": {
                  "bytes": 930,
                  "file": "SF-P6-SIM-001.cir",
                  "run": false,
                  "sha256": "a3f62e3bc13fd4b2bdd4f85440d063baed5cb6be026c4593a0e6acf1f0c7638a",
                  "why": "ngspice is not installed on this machine. The deck has never been simulated, so no corner frequency, settling time or waveform anywhere on this site is a simulator result. Every expected value in the deck was computed by hand."
            }
      },
      "SF-P7": {
            "cad": {
                  "bytes": 2614,
                  "file": "SF-P7-MEC-000.FCMacro",
                  "opened": false,
                  "pyCompiled": true,
                  "sha256": "5848f69c835258792ba98cf5d0b8ce44f35270891a9fa2ee6d23e1797b50c42a",
                  "why": "FreeCAD is not installed on this machine. The macro has been checked as Python with py_compile and nothing more: no solid has ever been built from it, no dimension has been checked against a real part, and no interference has been looked for."
            },
            "core": {
                  "bytes": 12746,
                  "checkFile": "sf-p7_core_check.cpp",
                  "checkSha256": "ff21c22de81193bf677d51edb8e5d974d9d53f849a4b7acae69bd707873f1ca1",
                  "cmd": "avr-g++ -std=c++11 -Wall -Wextra -Os -mmcu=atmega328p -c",
                  "compiled": true,
                  "file": "sf_core.h",
                  "output": "(no output)",
                  "sha256": "fbab7ce359a47827741e4d01f86115083625e4ed5cd77f0450852d802c479803",
                  "testBytes": 6765,
                  "testCompiled": false,
                  "testFile": "sf-p7_core_test.cpp",
                  "testRun": false,
                  "testSha256": "59167874c98a5be25bad5b19136775594460a4a159d03deec462342645eccf2b",
                  "testWhy": "There is no host C++ compiler on this machine, and avr-g++ cannot build the test because avr-libc has no <cstdio> or <cmath>. The host test has never been compiled and never run. Its expected values come from an independent Python reference that WAS run, which is a different and weaker claim.",
                  "warnings": 0
            },
            "fw": {
                  "bytes": 8774,
                  "compiled": false,
                  "file": "main.cpp",
                  "iniSha256": "1e18b0262a9a139593d14fbe8c11e6b719111876539c883d95ceedfebb70e4d2",
                  "sha256": "99eab9bfb0bd2c03b3d83fb152d300cab0b04b8adce6848c38ddd5ba4926cb99",
                  "why": "No Xtensa toolchain is installed on this machine; the PlatformIO installation here has the AVR toolchain only. src/main.cpp has never been read by a compiler, and neither has platformio.ini been used to resolve a single library name."
            },
            "install": {
                  "bytes": 2035,
                  "executed": false,
                  "file": "install.sh",
                  "sha256": "0911d22f7d08a55b020388ce2fd088eceab6d6f929cb3aa21a5ee4da74ad2b71",
                  "shnOk": true,
                  "unitFile": "sf-farm-server.service",
                  "unitLoaded": false,
                  "unitSha256": "c291eec736522b2a74922e5c893252effb8788e181a4dfcc83473886ac0b8f3f",
                  "unitWhy": "The systemd unit has never been loaded. systemd is not present on this machine, so systemd-analyze verify could not be run on it either.",
                  "why": "Checked with sh -n and never executed. This machine is not a Raspberry Pi, has no systemd and no serial device; running it would install nothing that could work."
            },
            "net": {
                  "bytes": 10801,
                  "file": "SF-P7-ELE-001.net",
                  "imported": false,
                  "parensBalanced": true,
                  "sha256": "ce2dfc463ae372f53f88e8198042462ec4ba32edd6990ff729769eb4072ba3e3",
                  "why": "KiCad is not installed on this machine. The netlist is generated connectivity written to the netlist format and never read back by the tool it is written for. No footprint has been verified to exist, no electrical rule check has been run, no board laid out."
            },
            "service": {
                  "bytes": 23184,
                  "file": "sf_farm_server_service.py",
                  "pyCompiled": true,
                  "replayDupFirst": 0,
                  "replayDupRetry": 1600,
                  "replayMissingKept": 4,
                  "replayOk": true,
                  "replayReport": "# SF-P7 replay: 200 samples, 8 channels\r\nrows written          1600\r\nrows in database      1600 (expected 1600)\r\ndistinct channels     8 (expected 8)\r\ndecisions             200 (expected 200)\r\nduplicates refused    0 on the first pass, 1600 on the retry\r\nmissing readings kept 4 (stored as missing, not as zero)\r\nnon-ok with a value   0 (must be 0: a bad reading has no value)\r\norphan decisions      0 (must be 0)\r\nRESULT                pass",
                  "replayRows": 1600,
                  "replaySamples": 200,
                  "selftestChecks": 21,
                  "selftestFailures": 0,
                  "selftestOk": true,
                  "sha256": "84e322e7de749551649999a5d905e63c04863fbd9ec66810857c2f5cd78848d8"
            },
            "sim": {
                  "bytes": 770,
                  "file": "SF-P7-SIM-001.cir",
                  "run": false,
                  "sha256": "668ae7d5c57439871f006c54a0eba98a0f5dd62f56fbe3d03637ce1480fcb4bc",
                  "why": "ngspice is not installed on this machine. The deck has never been simulated, so no corner frequency, settling time or waveform anywhere on this site is a simulator result. Every expected value in the deck was computed by hand."
            }
      }
},
    summary: {
      "bytesGenerated": 516016,
      "coreWarnings": 0,
      "coresCompiled": 7,
      "decksSimulated": 0,
      "duplicatesRefused": 11000,
      "farmsInstrumented": 0,
      "filesGenerated": 77,
      "firmwareCompiled": 0,
      "hardwareBuilt": 0,
      "hashesAgreeing": 77,
      "hostTestsRun": 0,
      "installScriptsChecked": 7,
      "installScriptsRun": 0,
      "macrosOpened": 0,
      "netlistsBalanced": 7,
      "netlistsImported": 0,
      "projects": 7,
      "pythonByteCompiled": 14,
      "replayRowsWritten": 11000,
      "replaysRun": 7,
      "selftestChecks": 156,
      "selftestFailures": 0,
      "unitsLoaded": 0
}
  };
})();
