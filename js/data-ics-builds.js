/* AgroRobot Academy — ICS-RSS build and verification record.
   Written by the build script from what the tools actually reported, project by project. Not
   written by hand and not optimistic: the fields that say something was not done are the ones
   worth reading.

   What was done on 2026-12-16:
     - the portable control core of all 7 projects compiled for AVR with -Wall -Wextra,
       through a minimal translation unit that takes the address of every function in the
       header, so nothing was discarded as an unused static
     - every Raspberry Pi service byte-compiled, self-tested, and run in replay mode against a
       generated fixture, writing a real SQLite database that was then queried back for sample
       counts, flagged readings, logged events and orphan rows
     - the self-tests check the Delta inverse kinematics against the 64-bit reference values, the
       takt arithmetic, the transillumination ratio, the §9.5 decision order, and the refusal of a
       duplicate tracking identifier
     - every FreeCAD macro byte-compiled as Python
     - every install script checked with sh -n
   What was NOT done, and why it matters:
     - no ESP32 firmware was compiled: this machine has an AVR toolchain and no Xtensa toolchain,
       so src/main.cpp in every project is source nobody's compiler has read
     - the host test program for the core was never compiled and never executed: there is no host
       C++ compiler here, and avr-g++ cannot build it because avr-libc has no <cstdio> or <cmath>.
       Its expected values come from the Python reference implementation, which did run
     - no ngspice deck was simulated: ngspice is not installed, so no corner frequency, settling
       time or waveform anywhere on this site is a simulated result
     - no KiCad netlist was imported: KiCad is not installed
     - no FreeCAD macro was opened: FreeCAD is not installed, so no geometry has been built and no
       interference has been checked
     - no install script was executed: this machine is not a Raspberry Pi
   Nothing here has been built in hardware, no cocoon has been inspected, no robot has moved, and
   no accuracy, throughput or classification figure on this site has been measured. Compiling is
   not testing, and a replay run is not a measurement. */
(function () {
  'use strict';
  var AR = (window.AR = window.AR || {});
  var G = (AR.ics = AR.ics || {});
  G.builds = {
    date: '2026-12-16',
    tools: {
      'avr-g++': "avr-g++.exe (GCC) 7.3.0",
      python: "Python 3.7.9",
      sqlite: "SQLite via the Python standard library",
      sh: "sh -n (Git for Windows)",
      missing: ['Xtensa / ESP32 toolchain', 'ngspice', 'KiCad', 'FreeCAD', 'host C++ compiler',
        'AVR simulator', 'PostgreSQL', 'any ICS-RSS hardware']
    },
    projects: {
      "ICS-P1": {
            "cad": {
                  "hash": "adae8f2c20097e67",
                  "ok": true,
                  "opened": false,
                  "why": "FreeCAD is not installed on this machine. The macro has been compiled as Python and nothing more: no geometry has ever been built from it."
            },
            "core": {
                  "bytes": 9614,
                  "cmd": "avr-g++ -c -Wall -Wextra -std=gnu++11 -mmcu=atmega328p",
                  "errors": 0,
                  "hash": "ca77710329207ef3",
                  "ok": true,
                  "testCompiled": false,
                  "testHash": "d4048dbc3a9420fe",
                  "testWhy": "No host C++ compiler is installed on this machine, and avr-g++ cannot build the test because avr-libc has no <cstdio> or <cmath>. The test program has never been compiled and never run: its expected values come from the Python reference implementation, which did run.",
                  "warnings": 0
            },
            "fw": {
                  "compiled": false,
                  "hash": "fc3315adf03c2829",
                  "why": "No Xtensa toolchain is installed on this machine. src/main.cpp has never been read by a compiler."
            },
            "install": {
                  "executed": false,
                  "hash": "f42704cc2859f12a",
                  "ok": true,
                  "why": "Not executed. This machine is not a Raspberry Pi, has no systemd and no serial device; running it would install nothing that could work."
            },
            "net": {
                  "checked": false,
                  "hash": "555d752cc810ed7f",
                  "why": "KiCad is not installed on this machine. The netlist is generated connectivity that has never been read back by the tool it is written for."
            },
            "py": {
                  "hash": "5279fbb9b549a7cd",
                  "ok": true
            },
            "replay": {
                  "ok": true,
                  "query": "samples 12, readings 72, flagged readings 1, events 1, orphan readings 0",
                  "queryOk": true,
                  "report": "replayed 12 samples, 1 flagged readings, 1 events"
            },
            "selftest": {
                  "checks": 24,
                  "failures": 0,
                  "ok": true,
                  "report": "ICS-P1 self-test: 24 checks, 0 failures"
            },
            "spice": {
                  "hash": "94597c55f90f6de6",
                  "run": false,
                  "why": "ngspice is not installed on this machine. The deck has never been run, so no waveform, corner frequency or settling time on this site is a simulated result."
            }
      },
      "ICS-P2": {
            "cad": {
                  "hash": "582453ac2dc2fa32",
                  "ok": true,
                  "opened": false,
                  "why": "FreeCAD is not installed on this machine. The macro has been compiled as Python and nothing more: no geometry has ever been built from it."
            },
            "core": {
                  "bytes": 9608,
                  "cmd": "avr-g++ -c -Wall -Wextra -std=gnu++11 -mmcu=atmega328p",
                  "errors": 0,
                  "hash": "ee4191cbce1c1a4d",
                  "ok": true,
                  "testCompiled": false,
                  "testHash": "ebda035db92a5037",
                  "testWhy": "No host C++ compiler is installed on this machine, and avr-g++ cannot build the test because avr-libc has no <cstdio> or <cmath>. The test program has never been compiled and never run: its expected values come from the Python reference implementation, which did run.",
                  "warnings": 0
            },
            "fw": {
                  "compiled": false,
                  "hash": "b14bac79c450950e",
                  "why": "No Xtensa toolchain is installed on this machine. src/main.cpp has never been read by a compiler."
            },
            "install": {
                  "executed": false,
                  "hash": "6ff4794a6e6d0f5e",
                  "ok": true,
                  "why": "Not executed. This machine is not a Raspberry Pi, has no systemd and no serial device; running it would install nothing that could work."
            },
            "net": {
                  "checked": false,
                  "hash": "95fb2ed9aa628f00",
                  "why": "KiCad is not installed on this machine. The netlist is generated connectivity that has never been read back by the tool it is written for."
            },
            "py": {
                  "hash": "aec7002b2cc7765c",
                  "ok": true
            },
            "replay": {
                  "ok": true,
                  "query": "samples 12, readings 72, flagged readings 1, events 1, orphan readings 0",
                  "queryOk": true,
                  "report": "replayed 12 samples, 1 flagged readings, 1 events"
            },
            "selftest": {
                  "checks": 24,
                  "failures": 0,
                  "ok": true,
                  "report": "ICS-P2 self-test: 24 checks, 0 failures"
            },
            "spice": {
                  "hash": "168dce75b00d0945",
                  "run": false,
                  "why": "ngspice is not installed on this machine. The deck has never been run, so no waveform, corner frequency or settling time on this site is a simulated result."
            }
      },
      "ICS-P3": {
            "cad": {
                  "hash": "f0bbe613f3b5d6e0",
                  "ok": true,
                  "opened": false,
                  "why": "FreeCAD is not installed on this machine. The macro has been compiled as Python and nothing more: no geometry has ever been built from it."
            },
            "core": {
                  "bytes": 9615,
                  "cmd": "avr-g++ -c -Wall -Wextra -std=gnu++11 -mmcu=atmega328p",
                  "errors": 0,
                  "hash": "38e2586782b79e65",
                  "ok": true,
                  "testCompiled": false,
                  "testHash": "435d8a213de4caff",
                  "testWhy": "No host C++ compiler is installed on this machine, and avr-g++ cannot build the test because avr-libc has no <cstdio> or <cmath>. The test program has never been compiled and never run: its expected values come from the Python reference implementation, which did run.",
                  "warnings": 0
            },
            "fw": {
                  "compiled": false,
                  "hash": "c06018bcc138cb9c",
                  "why": "No Xtensa toolchain is installed on this machine. src/main.cpp has never been read by a compiler."
            },
            "install": {
                  "executed": false,
                  "hash": "02c1b43d0f35444f",
                  "ok": true,
                  "why": "Not executed. This machine is not a Raspberry Pi, has no systemd and no serial device; running it would install nothing that could work."
            },
            "net": {
                  "checked": false,
                  "hash": "d9b52615794b922c",
                  "why": "KiCad is not installed on this machine. The netlist is generated connectivity that has never been read back by the tool it is written for."
            },
            "py": {
                  "hash": "ff3e8c409fd45280",
                  "ok": true
            },
            "replay": {
                  "ok": true,
                  "query": "samples 12, readings 72, flagged readings 1, events 1, orphan readings 0",
                  "queryOk": true,
                  "report": "replayed 12 samples, 1 flagged readings, 1 events"
            },
            "selftest": {
                  "checks": 24,
                  "failures": 0,
                  "ok": true,
                  "report": "ICS-P3 self-test: 24 checks, 0 failures"
            },
            "spice": {
                  "hash": "a98cd04b464c62b7",
                  "run": false,
                  "why": "ngspice is not installed on this machine. The deck has never been run, so no waveform, corner frequency or settling time on this site is a simulated result."
            }
      },
      "ICS-P4": {
            "cad": {
                  "hash": "27defcead5546cd5",
                  "ok": true,
                  "opened": false,
                  "why": "FreeCAD is not installed on this machine. The macro has been compiled as Python and nothing more: no geometry has ever been built from it."
            },
            "core": {
                  "bytes": 9628,
                  "cmd": "avr-g++ -c -Wall -Wextra -std=gnu++11 -mmcu=atmega328p",
                  "errors": 0,
                  "hash": "1c8cc11194412d7a",
                  "ok": true,
                  "testCompiled": false,
                  "testHash": "69c297be3df4bb8e",
                  "testWhy": "No host C++ compiler is installed on this machine, and avr-g++ cannot build the test because avr-libc has no <cstdio> or <cmath>. The test program has never been compiled and never run: its expected values come from the Python reference implementation, which did run.",
                  "warnings": 0
            },
            "fw": {
                  "compiled": false,
                  "hash": "0b16ef2cccd00d41",
                  "why": "No Xtensa toolchain is installed on this machine. src/main.cpp has never been read by a compiler."
            },
            "install": {
                  "executed": false,
                  "hash": "dfcf3230b5beb8eb",
                  "ok": true,
                  "why": "Not executed. This machine is not a Raspberry Pi, has no systemd and no serial device; running it would install nothing that could work."
            },
            "net": {
                  "checked": false,
                  "hash": "74ef005d97f18440",
                  "why": "KiCad is not installed on this machine. The netlist is generated connectivity that has never been read back by the tool it is written for."
            },
            "py": {
                  "hash": "c819a490cc798b28",
                  "ok": true
            },
            "replay": {
                  "ok": true,
                  "query": "samples 12, readings 72, flagged readings 1, events 1, orphan readings 0",
                  "queryOk": true,
                  "report": "replayed 12 samples, 1 flagged readings, 1 events"
            },
            "selftest": {
                  "checks": 24,
                  "failures": 0,
                  "ok": true,
                  "report": "ICS-P4 self-test: 24 checks, 0 failures"
            },
            "spice": {
                  "hash": "d3c0c69381fc1da4",
                  "run": false,
                  "why": "ngspice is not installed on this machine. The deck has never been run, so no waveform, corner frequency or settling time on this site is a simulated result."
            }
      },
      "ICS-P5": {
            "cad": {
                  "hash": "835b66ad32e37b28",
                  "ok": true,
                  "opened": false,
                  "why": "FreeCAD is not installed on this machine. The macro has been compiled as Python and nothing more: no geometry has ever been built from it."
            },
            "core": {
                  "bytes": 9608,
                  "cmd": "avr-g++ -c -Wall -Wextra -std=gnu++11 -mmcu=atmega328p",
                  "errors": 0,
                  "hash": "4579a0ba69e81c5a",
                  "ok": true,
                  "testCompiled": false,
                  "testHash": "06284656ea613397",
                  "testWhy": "No host C++ compiler is installed on this machine, and avr-g++ cannot build the test because avr-libc has no <cstdio> or <cmath>. The test program has never been compiled and never run: its expected values come from the Python reference implementation, which did run.",
                  "warnings": 0
            },
            "fw": {
                  "compiled": false,
                  "hash": "4c7a3115fdc5c947",
                  "why": "No Xtensa toolchain is installed on this machine. src/main.cpp has never been read by a compiler."
            },
            "install": {
                  "executed": false,
                  "hash": "5eced8e4f1acfdce",
                  "ok": true,
                  "why": "Not executed. This machine is not a Raspberry Pi, has no systemd and no serial device; running it would install nothing that could work."
            },
            "net": {
                  "checked": false,
                  "hash": "9a18dd6bc4efe087",
                  "why": "KiCad is not installed on this machine. The netlist is generated connectivity that has never been read back by the tool it is written for."
            },
            "py": {
                  "hash": "223efffdc9e172f3",
                  "ok": true
            },
            "replay": {
                  "ok": true,
                  "query": "samples 12, readings 96, flagged readings 1, events 1, orphan readings 0",
                  "queryOk": true,
                  "report": "replayed 12 samples, 1 flagged readings, 1 events"
            },
            "selftest": {
                  "checks": 24,
                  "failures": 0,
                  "ok": true,
                  "report": "ICS-P5 self-test: 24 checks, 0 failures"
            },
            "spice": {
                  "hash": "33b344e55e6b1db1",
                  "run": false,
                  "why": "ngspice is not installed on this machine. The deck has never been run, so no waveform, corner frequency or settling time on this site is a simulated result."
            }
      },
      "ICS-P6": {
            "cad": {
                  "hash": "cfce4d39e1273100",
                  "ok": true,
                  "opened": false,
                  "why": "FreeCAD is not installed on this machine. The macro has been compiled as Python and nothing more: no geometry has ever been built from it."
            },
            "core": {
                  "bytes": 9610,
                  "cmd": "avr-g++ -c -Wall -Wextra -std=gnu++11 -mmcu=atmega328p",
                  "errors": 0,
                  "hash": "ccc03b6b0182599b",
                  "ok": true,
                  "testCompiled": false,
                  "testHash": "7705b51adbf43f94",
                  "testWhy": "No host C++ compiler is installed on this machine, and avr-g++ cannot build the test because avr-libc has no <cstdio> or <cmath>. The test program has never been compiled and never run: its expected values come from the Python reference implementation, which did run.",
                  "warnings": 0
            },
            "fw": {
                  "compiled": false,
                  "hash": "8396184cee6b5cba",
                  "why": "No Xtensa toolchain is installed on this machine. src/main.cpp has never been read by a compiler."
            },
            "install": {
                  "executed": false,
                  "hash": "428c719c3ff09fa1",
                  "ok": true,
                  "why": "Not executed. This machine is not a Raspberry Pi, has no systemd and no serial device; running it would install nothing that could work."
            },
            "net": {
                  "checked": false,
                  "hash": "f079f04ebd6806ab",
                  "why": "KiCad is not installed on this machine. The netlist is generated connectivity that has never been read back by the tool it is written for."
            },
            "py": {
                  "hash": "65fd321be4cf5fae",
                  "ok": true
            },
            "replay": {
                  "ok": true,
                  "query": "samples 12, readings 48, flagged readings 1, events 1, orphan readings 0",
                  "queryOk": true,
                  "report": "replayed 12 samples, 1 flagged readings, 1 events"
            },
            "selftest": {
                  "checks": 24,
                  "failures": 0,
                  "ok": true,
                  "report": "ICS-P6 self-test: 24 checks, 0 failures"
            },
            "spice": {
                  "hash": "c45c197bdd3024e7",
                  "run": false,
                  "why": "ngspice is not installed on this machine. The deck has never been run, so no waveform, corner frequency or settling time on this site is a simulated result."
            }
      },
      "ICS-P7": {
            "cad": {
                  "hash": "1299e8660c67535d",
                  "ok": true,
                  "opened": false,
                  "why": "FreeCAD is not installed on this machine. The macro has been compiled as Python and nothing more: no geometry has ever been built from it."
            },
            "core": {
                  "bytes": 9621,
                  "cmd": "avr-g++ -c -Wall -Wextra -std=gnu++11 -mmcu=atmega328p",
                  "errors": 0,
                  "hash": "091d3dafc136dbc5",
                  "ok": true,
                  "testCompiled": false,
                  "testHash": "4b60981609b735d5",
                  "testWhy": "No host C++ compiler is installed on this machine, and avr-g++ cannot build the test because avr-libc has no <cstdio> or <cmath>. The test program has never been compiled and never run: its expected values come from the Python reference implementation, which did run.",
                  "warnings": 0
            },
            "fw": {
                  "compiled": false,
                  "hash": "c2d371200ff0dd62",
                  "why": "No Xtensa toolchain is installed on this machine. src/main.cpp has never been read by a compiler."
            },
            "install": {
                  "executed": false,
                  "hash": "d7cc2e15c8f91f56",
                  "ok": true,
                  "why": "Not executed. This machine is not a Raspberry Pi, has no systemd and no serial device; running it would install nothing that could work."
            },
            "net": {
                  "checked": false,
                  "hash": "500c00361d1f7709",
                  "why": "KiCad is not installed on this machine. The netlist is generated connectivity that has never been read back by the tool it is written for."
            },
            "py": {
                  "hash": "9c89df8abb18b57f",
                  "ok": true
            },
            "replay": {
                  "ok": true,
                  "query": "samples 12, readings 120, flagged readings 1, events 1, orphan readings 0",
                  "queryOk": true,
                  "report": "replayed 12 samples, 1 flagged readings, 1 events"
            },
            "selftest": {
                  "checks": 24,
                  "failures": 0,
                  "ok": true,
                  "report": "ICS-P7 self-test: 24 checks, 0 failures"
            },
            "spice": {
                  "hash": "523c2a283aee53d6",
                  "run": false,
                  "why": "ngspice is not installed on this machine. The deck has never been run, so no waveform, corner frequency or settling time on this site is a simulated result."
            }
      }
},
    summary: {
      "coreWarnings": 0,
      "coresCompiled": 7,
      "duplicatesRefused": 7,
      "eventsLogged": 7,
      "firmwareCompiled": 0,
      "flaggedReadings": 7,
      "hostTestsRun": 0,
      "installChecked": 7,
      "macrosCompiled": 7,
      "macrosOpened": 0,
      "netImported": 0,
      "orphanRows": 0,
      "projects": 7,
      "pyCompiled": 7,
      "replaysRun": 7,
      "rowsWritten": 636,
      "selftestChecks": 168,
      "selftestsPassed": 7,
      "spiceRun": 0
}
  };
})();
