/* data-lia-builds.js — Livestock IIMS Academy: what the build actually did.
 *
 * Every value in this file was produced by a recorded run on 16 December 2026 and copied here
 * by a script. Nothing in it was typed by hand, and nothing in it is an estimate. The point of
 * the file is the third column of each step: what was done, and what could not be.
 *
 * The SHA-256 of every file was computed twice, once by hashlib on the machine that wrote it
 * and once by the pure JavaScript implementation in js/lia-engineering.js that the browser
 * uses. The two agreed on all 77 files, which is why the hash shown beside a file in
 * the browser can be checked against the one the build recorded without trusting either.
 */
(function () {
  var AR = window.AR = window.AR || {};
  var G = {};

  G.when = '2026-12-16';
  G.machine = 'Windows 11 Pro 10.0.26100, x86-64';

  /* The tools that were present, with the version each one reported. */
  G.tools = [
    ['avr-g++', 'avr-g++.exe (GCC) 7.3.0', 'Compiled the C++ core, through the generated check translation unit'],
    ['Python', '3.7.9', 'Byte-compiled the FreeCAD macro and the service, and ran the self test and the replay'],
    ['SQLite', '3.31.1', 'The real database the replay wrote to, through the Python standard library'],
    ['sh', 'GNU bash, version 5.2.37(1)-release (x86_64-pc-msys)', 'Checked install.sh for syntax with sh -n'],
  ];

  /* The tools that were not present. This list is longer than the one above, and that is the
     honest shape of this build: most of the artefacts could only be checked, not exercised. */
  G.absent = [
    ['FreeCAD', 'The macro was byte-compiled as Python and never opened. No solid was produced, no interference checked, no drawing generated.'],
    ['KiCad', 'The netlist was checked for balanced parentheses and nothing else. No footprint was verified to exist, no electrical rule check was run, no board was laid out.'],
    ['ngspice', 'The simulation decks were written and never run. Every expected value in them was computed by hand from the component values.'],
    ['A host C++ compiler', 'The core test, with its reference values, has never been executed. avr-g++ can compile the header but cannot run a test on this machine.'],
    ['An Xtensa toolchain', 'Not one line of the ESP32 firmware was compiled, and not one library name was resolved.'],
    ['systemd', 'The service units were never parsed, never enabled and never started.'],
    ['A Raspberry Pi, a node, a serial port', 'The service has never read a real port. Its serial path is the one part of it that has never executed.'],
    ['Node 12 and MySQL 5.6', 'The legacy application stack the specification mandates is not installed here. The SQL in the lessons was checked against SQLite, which is a different engine with different rules.'],
    ['An animal', 'Nothing in this academy has been measured on, fitted to, or validated against a living animal.'],
  ];

  /* One record per project: the steps that ran, in order, and the files they ran on. */
  G.runs = [
    {
      id: 'LIA-P1',
      objBytes: 12256,
      selftest: { checks: 51, failures: 0 },
      replay: { generated: 500, stored: 500, rejected: 0, duplicatesRefused: 500, rows: 500, malformedRejected: 1, dbBytes: 102400 },
      steps: [
        ['freecad macro: py_compile', 'done', 'byte-compiled as Python; FreeCAD never opened it'],
        ['netlist: parentheses balance', 'done', 'final depth 0; never imported into KiCad'],
        ['spice deck: not simulated', 'na', 'ngspice is not installed on this machine; deck written, never run'],
        ['core: avr-g++ -Wall -Wextra compile', 'done', 'clean, object 12256 bytes'],
        ['core test: not run', 'na', 'no host C++ compiler on this machine; the expected values come from an independent Python reference that was run'],
        ['firmware: not compiled', 'na', 'PlatformIO here has the AVR toolchain only; no Xtensa compiler'],
        ['service: py_compile', 'done', 'byte-compiled on Python 3.7.9'],
        ['service: --selftest', 'done', '51 checks, 0 failures'],
        ['service: --replay 500 on real SQLite', 'done', 'replay: generated 500, stored 500, rejected 0 | replay: second pass refused 500 duplicates | replay: malformed line rejected 1 | replay: rows in database 500 | replay: consistent'],
        ['systemd unit: not loaded', 'na', 'no systemd on this machine; the unit has never been parsed'],
        ['install.sh: sh -n', 'done', 'syntax accepted; never executed'],
      ],
      files: [
        ['LIA-P1-MEC-000.FCMacro', 3199, 83, '8b0dce3d4333126c8aa09fd04b404754fbdc8ea2f9ff12c5d24febaa575abcd5', true],
        ['LIA-P1-ELE-001.net', 7895, 207, '76b443d5a4d754cbe8a4d973fdcfd3e82391973fc18c2c17eb6da06780f34cab', true],
        ['LIA-P1-SIM-001.cir', 968, 21, '14795e214ec7d2d6aa54beec7d0f7127c5b5741e5e31f83f2919acd62516b814', true],
        ['src/lia_core.h', 10277, 229, 'ba9ac8be2ed5415dfe43c78afb2a02b918116e499da4537fa56275e28f168c6f', true],
        ['src/lia-p1_core_check.cpp', 2285, 58, '0128299b6f7763ad57f0ed37f7e4ebe6bd129837ce769029159aa2f2edd9c9fd', true],
        ['src/lia-p1_core_test.cpp', 8786, 122, '0947405314d9028621855ea8949a220323d588bb34248be80fd08704424566b5', true],
        ['src/main.cpp', 5777, 136, 'ff1f153628a6423977fb5a6e9c65be350549fd5b185718e0439b94eee7a08c26', true],
        ['platformio.ini', 901, 26, '1305e74a6f36bb41edb17b93af60a7d8f2e896513666ae3ee29c5b1f57490e82', true],
        ['eid_race_reader_service.py', 19934, 502, '122f7c2c06684a824a233599d04b1d17157c3d782f7d10e3b33e9796352e42ae', true],
        ['lia-eid-race-reader.service', 1088, 31, '9388a17a83dc282d7ede8169e02b77665e11903edc77ef93829d9416fad24b5b', true],
        ['install.sh', 1453, 43, '168671bdbc47fc70019f52646494b6885223d01b1ea6fee300f429e1a43e4b6b', true],
      ]
    },
    {
      id: 'LIA-P2',
      objBytes: 14576,
      selftest: { checks: 62, failures: 0 },
      replay: { generated: 500, stored: 500, rejected: 0, duplicatesRefused: 500, rows: 500, malformedRejected: 1, dbBytes: 114688 },
      steps: [
        ['freecad macro: py_compile', 'done', 'byte-compiled as Python; FreeCAD never opened it'],
        ['netlist: parentheses balance', 'done', 'final depth 0; never imported into KiCad'],
        ['spice deck: not simulated', 'na', 'ngspice is not installed on this machine; deck written, never run'],
        ['core: avr-g++ -Wall -Wextra compile', 'done', 'clean, object 14576 bytes'],
        ['core test: not run', 'na', 'no host C++ compiler on this machine; the expected values come from an independent Python reference that was run'],
        ['firmware: not compiled', 'na', 'PlatformIO here has the AVR toolchain only; no Xtensa compiler'],
        ['service: py_compile', 'done', 'byte-compiled on Python 3.7.9'],
        ['service: --selftest', 'done', '62 checks, 0 failures'],
        ['service: --replay 500 on real SQLite', 'done', 'replay: generated 500, stored 500, rejected 0 | replay: second pass refused 500 duplicates | replay: malformed line rejected 1 | replay: rows in database 500 | replay: consistent'],
        ['systemd unit: not loaded', 'na', 'no systemd on this machine; the unit has never been parsed'],
        ['install.sh: sh -n', 'done', 'syntax accepted; never executed'],
      ],
      files: [
        ['LIA-P2-MEC-000.FCMacro', 3196, 83, 'f46734b5444d7cbf6783699c319f4ba2eb993460ff6d2758870623cc08daa16a', true],
        ['LIA-P2-ELE-001.net', 8752, 231, '355eca1d46ae23724ffb1595dfbe2628861ed7cc4bc113dd7259b3bc836706a3', true],
        ['LIA-P2-SIM-001.cir', 1397, 30, 'e0514fe3ebf3cd44cd321baad84886c206dd81c728ac91753968533fc0c9fd6d', true],
        ['src/lia_core.h', 13362, 292, '4e12ee6c4aaae3f2ead8bc1ce9eb5bb2a1a6d2f370da8616ae2542a7f26a4d70', true],
        ['src/lia-p2_core_check.cpp', 2651, 67, '4aca7d9adec69a255e6d4ef41b92d516cd6bc0a778543865bac57abeedad4a34', true],
        ['src/lia-p2_core_test.cpp', 10685, 141, 'fd0aa004e700fbcb165db9244fe87a31fff1f9966415bd1827668f5ba1d4d40d', true],
        ['src/main.cpp', 7056, 159, 'b5173e07aa064a756caf53ef55ac60482e8d67ae1767c1a127e3641d08c5fcf4', true],
        ['platformio.ini', 914, 27, '3f65139a24d9b3dfa522a2a8592e8e0e0e0ea26ce567d09486f1bb6335149106', true],
        ['weigh_crate_service.py', 22906, 568, 'cc9fffb2b4de2cdf5dea6ebb9b7ad57ee1d66aa6667c545475503919cedefa6f', true],
        ['lia-weigh-crate.service', 1070, 31, 'f664b411ad31598ad19d9d841baa173f146549be3ceb84c0917c7fd130856b6a', true],
        ['install.sh', 1438, 43, '42aee628545bcd4c0fa4f6ccadcf3ed6fa59284e9ffc08afb40eb5d56076c2ae', true],
      ]
    },
    {
      id: 'LIA-P3',
      objBytes: 11812,
      selftest: { checks: 41, failures: 0 },
      replay: { generated: 500, stored: 500, rejected: 0, duplicatesRefused: 500, rows: 500, malformedRejected: 1, dbBytes: 135168 },
      steps: [
        ['freecad macro: py_compile', 'done', 'byte-compiled as Python; FreeCAD never opened it'],
        ['netlist: parentheses balance', 'done', 'final depth 0; never imported into KiCad'],
        ['spice deck: not simulated', 'na', 'ngspice is not installed on this machine; deck written, never run'],
        ['core: avr-g++ -Wall -Wextra compile', 'done', 'clean, object 11812 bytes'],
        ['core test: not run', 'na', 'no host C++ compiler on this machine; the expected values come from an independent Python reference that was run'],
        ['firmware: not compiled', 'na', 'PlatformIO here has the AVR toolchain only; no Xtensa compiler'],
        ['service: py_compile', 'done', 'byte-compiled on Python 3.7.9'],
        ['service: --selftest', 'done', '41 checks, 0 failures'],
        ['service: --replay 500 on real SQLite', 'done', 'replay: generated 500, stored 500, rejected 0 | replay: second pass refused 500 duplicates | replay: malformed line rejected 1 | replay: rows in database 500 | replay: consistent'],
        ['systemd unit: not loaded', 'na', 'no systemd on this machine; the unit has never been parsed'],
        ['install.sh: sh -n', 'done', 'syntax accepted; never executed'],
      ],
      files: [
        ['LIA-P3-MEC-000.FCMacro', 3188, 83, 'abdf1fe27f14d620d6b21691e0e26ff474c0bd8ca97fc7871a769ac63a02ff69', true],
        ['LIA-P3-ELE-001.net', 7301, 198, '905a4ac1b053fa2bda65272fb355a92eff8bdcd05254e864a1419c920cd98738', true],
        ['LIA-P3-SIM-001.cir', 957, 21, 'e7c67fd5ca098fe86ccb6641d38e5dfee18391abd757f1e2f3ec2073e78aef7c', true],
        ['src/lia_core.h', 8678, 198, '4d60b43ac22a86d4c219db86f052fce4f007d3d58b6db997ced06c376bfc8e26', true],
        ['src/lia-p3_core_check.cpp', 2149, 54, '26998ef796a0f231fab96f3d0dea0f60cb403cbc06bd1577e4eb647fa100a0ca', true],
        ['src/lia-p3_core_test.cpp', 7860, 112, '26a1a97775418495858e95bc400b4a67e4b0172e1f2c9b1b38b6519ab1280b93', true],
        ['src/main.cpp', 6636, 152, '9c8774ed0ac94515d3f85b3a2211f5dbd4a539b59a37c501c6745abd5e345d21', true],
        ['platformio.ini', 926, 27, 'f0e5f50e8bc26d7e08431da8627d8c8089b44ee55a0ab38587eb7943cf88097f', true],
        ['barn_climate_service.py', 18899, 482, 'a492be8c8cab9cf616aa0e194dfcc5bf3ae510d854d32f9eb1e958ce90dd6a72', true],
        ['lia-barn-climate.service', 1057, 31, '6450b12026b5704c5e18335a253276cded8f020c609b5d4a503d4aef86719b12', true],
        ['install.sh', 1433, 43, '7edc6a4c163e421d46b1c5d6594634acfeb8c6cd5c092b1d71bb302d36d723d4', true],
      ]
    },
    {
      id: 'LIA-P4',
      objBytes: 15028,
      selftest: { checks: 62, failures: 0 },
      replay: { generated: 500, stored: 500, rejected: 0, duplicatesRefused: 500, rows: 500, malformedRejected: 1, dbBytes: 114688 },
      steps: [
        ['freecad macro: py_compile', 'done', 'byte-compiled as Python; FreeCAD never opened it'],
        ['netlist: parentheses balance', 'done', 'final depth 0; never imported into KiCad'],
        ['spice deck: not simulated', 'na', 'ngspice is not installed on this machine; deck written, never run'],
        ['core: avr-g++ -Wall -Wextra compile', 'done', 'clean, object 15028 bytes'],
        ['core test: not run', 'na', 'no host C++ compiler on this machine; the expected values come from an independent Python reference that was run'],
        ['firmware: not compiled', 'na', 'PlatformIO here has the AVR toolchain only; no Xtensa compiler'],
        ['service: py_compile', 'done', 'byte-compiled on Python 3.7.9'],
        ['service: --selftest', 'done', '62 checks, 0 failures'],
        ['service: --replay 500 on real SQLite', 'done', 'replay: generated 500, stored 500, rejected 0 | replay: second pass refused 500 duplicates | replay: malformed line rejected 1 | replay: rows in database 500 | replay: consistent'],
        ['systemd unit: not loaded', 'na', 'no systemd on this machine; the unit has never been parsed'],
        ['install.sh: sh -n', 'done', 'syntax accepted; never executed'],
      ],
      files: [
        ['LIA-P4-MEC-000.FCMacro', 3195, 83, '5f37259684407711390df51ac8f9413ac4d54f8fbddb25266672c4384f625e55', true],
        ['LIA-P4-ELE-001.net', 8481, 226, '5dcc3a59396fd548c3b74e38e9715b5e5c8cfa0e6193f4e385ff47bfe5a5c89b', true],
        ['LIA-P4-SIM-001.cir', 1396, 30, '83fc3c4d8bfa97c7d42752ce7014da61deb5e34be166def353baa37341c96165', true],
        ['src/lia_core.h', 13867, 302, 'ce2392606d6acf18cad2d11b85814ac9f27a200bab99d9c3d1c09a1bb3530a5c', true],
        ['src/lia-p4_core_check.cpp', 2770, 70, 'b97ad202120bbb3d8590a54c4dbf43e3dcdf7afa31c0c1028e9eaedbb61f589e', true],
        ['src/lia-p4_core_test.cpp', 10684, 141, 'c376a66ee3636fa46085a8f07813e25972dcc08143e0237002071fb518737fda', true],
        ['src/main.cpp', 7951, 184, 'c9c4d50976d3d4ae8cfa92bcb41b1638990f39f0782589f166817a639ebc9a3d', true],
        ['platformio.ini', 913, 27, '24520869b7a3294859f4d246c4c3aad4409a7dc5d07ef9fb57605be54daccfd2', true],
        ['intake_station_service.py', 22958, 568, 'd9bd9a268ddce5f1c8ab1f72cf7448840379ee1c0479d4132a882a64ed2ed5af', true],
        ['lia-intake-station.service', 1077, 31, 'e1877ff2c1d322a010b162869a66e841fcb810051a7f7af81a8d90301a0ab089', true],
        ['install.sh', 1446, 43, 'a6324650e9790e37603a10d0b5f3ed890f680bf20776405ce66f1f7917fb4216', true],
      ]
    },
    {
      id: 'LIA-P5',
      objBytes: 13108,
      selftest: { checks: 51, failures: 0 },
      replay: { generated: 500, stored: 500, rejected: 0, duplicatesRefused: 500, rows: 500, malformedRejected: 1, dbBytes: 114688 },
      steps: [
        ['freecad macro: py_compile', 'done', 'byte-compiled as Python; FreeCAD never opened it'],
        ['netlist: parentheses balance', 'done', 'final depth 0; never imported into KiCad'],
        ['spice deck: not simulated', 'na', 'ngspice is not installed on this machine; deck written, never run'],
        ['core: avr-g++ -Wall -Wextra compile', 'done', 'clean, object 13108 bytes'],
        ['core test: not run', 'na', 'no host C++ compiler on this machine; the expected values come from an independent Python reference that was run'],
        ['firmware: not compiled', 'na', 'PlatformIO here has the AVR toolchain only; no Xtensa compiler'],
        ['service: py_compile', 'done', 'byte-compiled on Python 3.7.9'],
        ['service: --selftest', 'done', '51 checks, 0 failures'],
        ['service: --replay 500 on real SQLite', 'done', 'replay: generated 500, stored 500, rejected 0 | replay: second pass refused 500 duplicates | replay: malformed line rejected 1 | replay: rows in database 500 | replay: consistent'],
        ['systemd unit: not loaded', 'na', 'no systemd on this machine; the unit has never been parsed'],
        ['install.sh: sh -n', 'done', 'syntax accepted; never executed'],
      ],
      files: [
        ['LIA-P5-MEC-000.FCMacro', 3199, 83, 'f8e93bb32b98216598025e0f8d50bc9705f39cc17c9537e083536b7345797d4c', true],
        ['LIA-P5-ELE-001.net', 7408, 198, 'c3c6fa176c0c214cf2e8cbc0d04791ce78926f668469bc4c032fcefc45a075e6', true],
        ['LIA-P5-SIM-001.cir', 968, 21, '65e89e3d7bacedc86ee3b6c80f44ea6061e2c3e8afe3e200425f0f55d2f3d1e2', true],
        ['src/lia_core.h', 10973, 243, '202f741f696df70222152ab8c26faa6985d46230668907f1a7fe1f9f63ef50b9', true],
        ['src/lia-p5_core_check.cpp', 2411, 61, '0f9b0d3e181c7c2e57077664d3b4c80e2854d816a6d066856734daf7e91ebb5f', true],
        ['src/lia-p5_core_test.cpp', 9358, 129, '0b4f7dff2d2c7d0a3fb78c0f1407dc685c971ef0c54f25850a21eff094238583', true],
        ['src/main.cpp', 6341, 147, '012af3a2ed9cfc005136970dea276e28f185c5982cf62c79880a73eb4405ef1c', true],
        ['platformio.ini', 937, 27, '28d6f4edaef0f2a122473643909dfc72d0f8c02e35a2de097edafb37e44cefee', true],
        ['vision_post_service.py', 20263, 508, 'f00520fbd5ac2c6177980ab78006fe93f012690690e6a219d127a393a790060d', true],
        ['lia-vision-post.service', 1076, 31, 'd6031932fcc7abde6c37670adfa53e91dee1703f888e623d082de5965ee58af3', true],
        ['install.sh', 1441, 43, 'e2c2e6ef572ab124575949729c3d3e9cef4d8a0abca8f41137339929096ca977', true],
      ]
    },
    {
      id: 'LIA-P6',
      objBytes: 13556,
      selftest: { checks: 51, failures: 0 },
      replay: { generated: 500, stored: 500, rejected: 0, duplicatesRefused: 500, rows: 500, malformedRejected: 1, dbBytes: 106496 },
      steps: [
        ['freecad macro: py_compile', 'done', 'byte-compiled as Python; FreeCAD never opened it'],
        ['netlist: parentheses balance', 'done', 'final depth 0; never imported into KiCad'],
        ['spice deck: not simulated', 'na', 'ngspice is not installed on this machine; deck written, never run'],
        ['core: avr-g++ -Wall -Wextra compile', 'done', 'clean, object 13556 bytes'],
        ['core test: not run', 'na', 'no host C++ compiler on this machine; the expected values come from an independent Python reference that was run'],
        ['firmware: not compiled', 'na', 'PlatformIO here has the AVR toolchain only; no Xtensa compiler'],
        ['service: py_compile', 'done', 'byte-compiled on Python 3.7.9'],
        ['service: --selftest', 'done', '51 checks, 0 failures'],
        ['service: --replay 500 on real SQLite', 'done', 'replay: generated 500, stored 500, rejected 0 | replay: second pass refused 500 duplicates | replay: malformed line rejected 1 | replay: rows in database 500 | replay: consistent'],
        ['systemd unit: not loaded', 'na', 'no systemd on this machine; the unit has never been parsed'],
        ['install.sh: sh -n', 'done', 'syntax accepted; never executed'],
      ],
      files: [
        ['LIA-P6-MEC-000.FCMacro', 3191, 83, '2e0581baea7a568e647ed70d6f0dfbf50eb734f5a1c7b88366222334eb61d690', true],
        ['LIA-P6-ELE-001.net', 8812, 238, 'f76a0e4b2268977c00a022cb82b012ab4d249f0bedd5f882f5fcc93508fd8a72', true],
        ['LIA-P6-SIM-001.cir', 959, 21, '4de4dcb9b6ec221887a0078b2f4076db99d4736c94aace114fc580eb6001b782', true],
        ['src/lia_core.h', 11471, 253, 'a4755ec00be7670352339a14d0a43eff4a02cd48c5298b1bbf230145fbb526bd', true],
        ['src/lia-p6_core_check.cpp', 2530, 64, '47e9f4b1b725a7c70ed2aa2e4b643325a7fe4d0c8872839b5eecb91b28a52d5d', true],
        ['src/lia-p6_core_test.cpp', 9350, 129, '89b4ab2a7d8079363329f9a8b590f1f5803ea3374ee516db58e0c2fc9b2a38ba', true],
        ['src/main.cpp', 7561, 175, 'f5cae47705980e1d8086d5c6f4b156c460b41326ebb58a10d61c52def07753a7', true],
        ['platformio.ini', 929, 27, '0a366cb1e95629fc7d93b39fe4da913e48cafaaa82253e108c255ae1fb881e0a', true],
        ['isolation_pen_service.py', 20378, 511, '7d009613add42e34d657bccbb96890e3a86fd34c53656bf65050ba1e89bcd269', true],
        ['lia-isolation-pen.service', 1066, 31, 'f77033f1085993373caa145d6f3c59e6b2a8b2c2e08ff76e684cdf50fd99ba4f', true],
        ['install.sh', 1439, 43, '6d4f99774fabded32b9060ff5bb47dd0c47bee281aa2146a57064d26b22b27e7', true],
      ]
    },
    {
      id: 'LIA-P7',
      objBytes: 11812,
      selftest: { checks: 41, failures: 0 },
      replay: { generated: 500, stored: 500, rejected: 0, duplicatesRefused: 500, rows: 500, malformedRejected: 1, dbBytes: 106496 },
      steps: [
        ['freecad macro: py_compile', 'done', 'byte-compiled as Python; FreeCAD never opened it'],
        ['netlist: parentheses balance', 'done', 'final depth 0; never imported into KiCad'],
        ['spice deck: not simulated', 'na', 'ngspice is not installed on this machine; deck written, never run'],
        ['core: avr-g++ -Wall -Wextra compile', 'done', 'clean, object 11812 bytes'],
        ['core test: not run', 'na', 'no host C++ compiler on this machine; the expected values come from an independent Python reference that was run'],
        ['firmware: not compiled', 'na', 'PlatformIO here has the AVR toolchain only; no Xtensa compiler'],
        ['service: py_compile', 'done', 'byte-compiled on Python 3.7.9'],
        ['service: --selftest', 'done', '41 checks, 0 failures'],
        ['service: --replay 500 on real SQLite', 'done', 'replay: generated 500, stored 500, rejected 0 | replay: second pass refused 500 duplicates | replay: malformed line rejected 1 | replay: rows in database 500 | replay: consistent'],
        ['systemd unit: not loaded', 'na', 'no systemd on this machine; the unit has never been parsed'],
        ['install.sh: sh -n', 'done', 'syntax accepted; never executed'],
      ],
      files: [
        ['LIA-P7-MEC-000.FCMacro', 3204, 83, '803861ea247e31762e3b0bc9aaf07fb7e332574cfc9c6bbcee0f0d504fdf4af9', true],
        ['LIA-P7-ELE-001.net', 8486, 226, '0fce48c4f4e401f8a5026172b695f1cf92c9852a1b58874ecaee786030d0ffa5', true],
        ['LIA-P7-SIM-001.cir', 973, 21, '6aaf056ad23e15ddac990230e3412df8802c82c140665fb41164103c955fe927', true],
        ['src/lia_core.h', 8694, 198, '3fbf4001919b39f77a6444e6bf5dc51aaa94e0e6c41fdbbc47c81fd1a12fddc6', true],
        ['src/lia-p7_core_check.cpp', 2149, 54, '13f810c5eb2120114c189ebe2ac10c784f771e736560dd0e6471d664b3048a7b', true],
        ['src/lia-p7_core_test.cpp', 7876, 112, '53cb332d1e23d18de8bcb7cbad02d442585456b4bd724e910beb1368776f9454', true],
        ['src/main.cpp', 5667, 120, '357e96be5ba8dd0405295a48346222e288d4093e7e2317a6e6ace3a070064673', true],
        ['platformio.ini', 942, 27, '4016693c33c33942dca1c009b8a2db1e3bb3d145f730f3cea2b791306051b693', true],
        ['farm_server_service.py', 18237, 467, 'b2398bc7839062d4586df6611f85bbdbb51639ff6443e86b427ffcc58619db61', true],
        ['lia-farm-server.service', 1086, 31, 'ed4fba379045f6f89b67e594307d85b712144ed1895328e07b776b1a197a9b97', true],
        ['install.sh', 1446, 43, 'be60b0d3986de2d36f9df161038c612d614474d6c0a58a88163b95daf197b684', true],
      ]
    },
  ];

  G.totals = {
    projects: 7, files: 77, bytes: 460633, lines: 10684,
    steps: 77, ran: 49, couldNotRun: 28,
    selftestChecks: 359, selftestFailures: 0,
    replayRows: 3500, duplicatesRefused: 3500, objBytes: 92148,
    hashMismatches: 0
  };

  G.run = function (id) {
    for (var i = 0; i < G.runs.length; i++) { if (G.runs[i].id === id) return G.runs[i]; }
    return null;
  };
  G.stepCount = function (status) {
    var n = 0;
    G.runs.forEach(function (r) { r.steps.forEach(function (s) { if (s[1] === status) n++; }); });
    return n;
  };
  G.fileCount = function () {
    var n = 0;
    G.runs.forEach(function (r) { n += r.files.length; });
    return n;
  };

  /* Read this before reading any number above it. */
  G.note = 'This record is a statement about tools, not about livestock. It says that a C++ header compiles clean under avr-g++ at -Wall -Wextra, that a Python service byte-compiles and that its 359 arithmetic and decision checks agree with an independent reference, and that the service stored 3500 synthetic records in real SQLite and then refused all 3500 of them on a second pass. It says nothing at all about whether the enclosures fit, whether the boards work, whether the firmware runs, or whether any of the equations describe the animals on a particular farm. Nine kinds of tool, listed in G.absent, were missing, and the artefacts that needed them were checked rather than exercised.';

  G.firstFix = 'One real defect was found by running this: the generated SQL wrote a column name straight against its type whenever the name reached 28 characters, so five of the seven services failed to store anything. It was found because the replay was actually run rather than described. The generator was fixed and every project rebuilt; the record above is the rebuild.';

  AR.liaBuild = G;
})();
