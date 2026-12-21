/* data-gha-builds.js — Greenhouse IIMS Academy: what the build actually did.
 *
 * Every value in this file was produced by a recorded run on 16 December 2026 and copied
 * here by a script. Nothing in it was typed by hand and nothing in it is an estimate. The
 * point of the file is the third column of each step: what was done, and what could not
 * be done at all.
 *
 * The SHA-256 of every file was computed twice, once by hashlib on the machine that wrote
 * it and once by the pure JavaScript implementation in js/gha-engineering.js that the
 * browser uses. The two agreed on all 77 files, which is why the hash shown beside a file
 * in the browser can be checked against the one the build recorded without trusting
 * either of them.
 */
(function () {
  var AR = window.AR = window.AR || {};
  var G = {};

  G.when = '2026-12-17';
  G.machine = 'Windows 11 Pro 10.0.26100, x86-64';

  /* The tools that were present, with the version each one reported. */
  G.tools = [
    ['avr-g++', 'avr-g++.exe (GCC) 7.3.0', 'Compiled the C++ core, through the generated check translation unit'],
    ['Python', '3.7.9', 'Byte-compiled the FreeCAD macro and the service, and ran the describe, the self test and the replay'],
    ['SQLite', '3.31.1', 'The real database the replay wrote to, through the Python standard library'],
    ['sh', 'GNU bash, version 5.2.37(1)-release (x86_64-pc-msys)', 'Checked install.sh for syntax with sh -n'],
  ];

  /* The tools that were not present. This list is longer than the one above, and that is
     the honest shape of this build: most of the artefacts could only be checked, never
     exercised. */
  G.absent = [
    ['FreeCAD', 'The macro was byte-compiled as Python and never opened. No solid was produced, no interference checked, no drawing generated, and no dimension verified against anything.'],
    ['KiCad', 'The netlist was checked for balanced parentheses and nothing else. No footprint was verified to exist in any library, no electrical rule check was run, no board was laid out.'],
    ['ngspice', 'The simulation decks were written and never run. Every expected value in them was computed by hand from the component values, which is arithmetic and not simulation.'],
    ['A host C++ compiler', 'The core test, with all of its reference values, has never been executed. avr-g++ can compile the header for a microcontroller but cannot run a test on this machine.'],
    ['An Xtensa toolchain', 'Not one line of the ESP32 firmware was compiled, and not one library name in platformio.ini was resolved against a real package.'],
    ['systemd', 'The service units were never parsed, never enabled and never started.'],
    ['A Raspberry Pi, a sensor, a serial port', 'The service has never read a real port or a real sensor. Its acquisition path is deliberately not written, because writing it with nothing to read would be fiction.'],
    ['A greenhouse', 'Nothing in this academy has been measured in, fitted to, or validated against a real greenhouse. The reference site is a teaching figure and it does not exist.'],
    ['A crop', 'No plant has been grown under any of this. Every crop figure in the courses is a published figure or a stated assumption, never an observation made here.'],
  ];

  /* One record per project: the steps that ran, in order, and the files they ran on. */
  G.runs = [
    {
      id: 'GHA-P1',
      objBytes: 12936,
      selftest: { checks: 26, failures: 0 },
      replay: { samples: 0, secondPass: 0, rows: 0, duplicatesRefused: 0, qualityOk: 0, qualityStale: 0, idempotent: true },
      steps: [
        ['freecad macro: py_compile', 'done', 'byte-compiled as Python; FreeCAD never opened it'],
        ['netlist: parentheses balance', 'done', 'final depth 0 over 11 open and 11 closed; never imported into KiCad'],
        ['spice deck: not simulated', 'na', 'ngspice is not installed on this machine; the deck was written and never run, and every expected value in it was computed by hand'],
        ['core: avr-g++ -Wall -Wextra compile', 'done', 'clean, object 12936 bytes'],
        ['core test: not run', 'na', 'no host C++ compiler on this machine; the 18 expected values come from an independent Python reference that was run'],
        ['firmware: not compiled', 'na', 'PlatformIO here has the AVR toolchain only, so there is no Xtensa compiler and not one library name was resolved'],
        ['service: py_compile', 'done', 'byte-compiled on Python 3.7.9'],
        ['service: --describe', 'done', '0 channels'],
        ['service: --selftest', 'done', '26 checks, 0 failures'],
        ['service: --replay 120 on real SQLite', 'done', 'replay: 0 stored on the first pass | 0 on the second | 0 rows | 0 duplicates refused | quality ok 0, stale 0 | idempotent yes'],
        ['systemd unit: not loaded', 'na', 'no systemd on this machine; the unit has never been parsed, enabled or started'],
        ['install.sh: sh -n', 'done', 'syntax accepted; never executed'],
      ],
      files: [
        ['GHA-P1-MEC-000.FCMacro', 3904, 97, '3022eff28d421477337333057787b84dcd039d4aab79a12e0a1821f88ce93430', true],
        ['GHA-P1-ELE-001.net', 365, 8, '6cc48839040e90e78440d0db85d5066b5a2fac81207dac20db3f963b99461d27', true],
        ['GHA-P1-SIM-001.cir', 638, 15, 'c52f4b53458479a29055c27d75855da19245ae3f433f2445e86311f8e1874fa4', true],
        ['gha_core.h', 11628, 242, '38dc39c2bda3063e9f3306ed60745b0773241925960ba036f17b867e29db5e21', true],
        ['gha_p1_core_check.cpp', 2777, 66, 'afdb0360df59725cbd41b9d529f9866a1ceef431ff76e048342bb055db6aa031', true],
        ['gha_p1_core_test.cpp', 6002, 92, 'bafcfefa4797745bc5f194d7151de689fe8c3a22fbe5f710603e96895be2b7a8', true],
        ['main.cpp', 713, 16, 'b9b99d6414fcfadf24eb5ea0e3c9fd486b2cb45f75a799f9529c2cd347347062', true],
        ['platformio.ini', 908, 29, '4d3398ef1fb9ead925f08c75330b3eb4b5092a4f6b83ae280ec9b5bcc6f78b68', true],
        ['gha_frame_and_cover_service.py', 13233, 349, 'ef31ce9da47532a97d463c7a06ec59431e37cbc7dcbd807f2c5982eabd2f589a', true],
        ['gha-frame-and-cover.service', 1291, 37, '62414aa71d24c65453454bf174962761022a957ad91f39e9adfa6d8353d2fcf4', true],
        ['install.sh', 1482, 49, '69e977c915b110e23a2ea98de40db06b19dc5f9c76494ed56aa103a1fa1e3cf8', true],
      ],
    },
    {
      id: 'GHA-P2',
      objBytes: 14444,
      selftest: { checks: 29, failures: 0 },
      replay: { samples: 960, secondPass: 0, rows: 960, duplicatesRefused: 960, qualityOk: 872, qualityStale: 88, idempotent: true },
      steps: [
        ['freecad macro: py_compile', 'done', 'byte-compiled as Python; FreeCAD never opened it'],
        ['netlist: parentheses balance', 'done', 'final depth 0 over 316 open and 316 closed; never imported into KiCad'],
        ['spice deck: not simulated', 'na', 'ngspice is not installed on this machine; the deck was written and never run, and every expected value in it was computed by hand'],
        ['core: avr-g++ -Wall -Wextra compile', 'done', 'clean, object 14444 bytes'],
        ['core test: not run', 'na', 'no host C++ compiler on this machine; the 17 expected values come from an independent Python reference that was run'],
        ['firmware: not compiled', 'na', 'PlatformIO here has the AVR toolchain only, so there is no Xtensa compiler and not one library name was resolved'],
        ['service: py_compile', 'done', 'byte-compiled on Python 3.7.9'],
        ['service: --describe', 'done', '8 channels'],
        ['service: --selftest', 'done', '29 checks, 0 failures'],
        ['service: --replay 120 on real SQLite', 'done', 'replay: 960 stored on the first pass | 0 on the second | 960 rows | 960 duplicates refused | quality ok 872, stale 88 | idempotent yes'],
        ['systemd unit: not loaded', 'na', 'no systemd on this machine; the unit has never been parsed, enabled or started'],
        ['install.sh: sh -n', 'done', 'syntax accepted; never executed'],
      ],
      files: [
        ['GHA-P2-MEC-000.FCMacro', 3153, 81, '3f024551f36b224cbb2d61a3740175886780f1205cf282f7317f3f6caf5c368d', true],
        ['GHA-P2-ELE-001.net', 6353, 163, '9d44c6b4017bed5eae2ec85ce1e0c8e07ff36c547da8e2c186c3ba99379089c2', true],
        ['GHA-P2-SIM-001.cir', 1489, 29, 'ddeda6fd1a0cc2a61957d9fd7585abbb7e850cffb7f008ef23b96ce3e260eb57', true],
        ['gha_core.h', 14107, 306, '04b222301f92cc9b42d40202a8396a226d9daff3c4c09728224d67dafad1b5f7', true],
        ['gha_p2_core_check.cpp', 3065, 71, 'b6ea5782d3a621b76e82f4a321fb1c8bba2a52a8af86e39b8024f9af40dc74e2', true],
        ['gha_p2_core_test.cpp', 8565, 133, '2c46f70dbb0ce86dfce6c59329d6cda5dfe20fb5b0c4106c7421fde4f0037687', true],
        ['main.cpp', 8450, 196, '26cc08406a475114e71a3f47966782dbee86dcfe1b7367724b4195dd0671feeb', true],
        ['platformio.ini', 980, 31, 'edc7c9e7492ce97fb8cc25f054c0c1d63b14edc1448c51ca6588acb686da8c43', true],
        ['gha_site_and_layout_service.py', 13771, 357, '72d35a5fa170c33cf475c8e3c115f2aaeaf0a907d5435fedefcd2c8c61e12b67', true],
        ['gha-site-and-layout.service', 1297, 37, '4da5e1b39d087ba56882854340f1d474c77ba7bbc03a4d0d7128f56b83470397', true],
        ['install.sh', 1488, 49, 'dadb9fcc3c40b8872a513498fcca0d5985aa9f0711fe28448321878f7fa17f67', true],
      ],
    },
    {
      id: 'GHA-P3',
      objBytes: 14444,
      selftest: { checks: 29, failures: 0 },
      replay: { samples: 1440, secondPass: 0, rows: 1440, duplicatesRefused: 1440, qualityOk: 1308, qualityStale: 132, idempotent: true },
      steps: [
        ['freecad macro: py_compile', 'done', 'byte-compiled as Python; FreeCAD never opened it'],
        ['netlist: parentheses balance', 'done', 'final depth 0 over 567 open and 567 closed; never imported into KiCad'],
        ['spice deck: not simulated', 'na', 'ngspice is not installed on this machine; the deck was written and never run, and every expected value in it was computed by hand'],
        ['core: avr-g++ -Wall -Wextra compile', 'done', 'clean, object 14444 bytes'],
        ['core test: not run', 'na', 'no host C++ compiler on this machine; the 17 expected values come from an independent Python reference that was run'],
        ['firmware: not compiled', 'na', 'PlatformIO here has the AVR toolchain only, so there is no Xtensa compiler and not one library name was resolved'],
        ['service: py_compile', 'done', 'byte-compiled on Python 3.7.9'],
        ['service: --describe', 'done', '12 channels'],
        ['service: --selftest', 'done', '29 checks, 0 failures'],
        ['service: --replay 120 on real SQLite', 'done', 'replay: 1440 stored on the first pass | 0 on the second | 1440 rows | 1440 duplicates refused | quality ok 1308, stale 132 | idempotent yes'],
        ['systemd unit: not loaded', 'na', 'no systemd on this machine; the unit has never been parsed, enabled or started'],
        ['install.sh: sh -n', 'done', 'syntax accepted; never executed'],
      ],
      files: [
        ['GHA-P3-MEC-000.FCMacro', 3141, 81, '950b6914c6f119678c019b25855b9bfbdc5e26f31322e7881501aa3ce01a5f73', true],
        ['GHA-P3-ELE-001.net', 11043, 285, '258d0370b78dd1b4e47c9899e25a20611a3924cc589b5b7cc1069df3da3f87f7', true],
        ['GHA-P3-SIM-001.cir', 1477, 29, '1594b13ef3f25348ee400984aa5506ee4e96ea93a2eebd9d2e95a2228a6e58b6', true],
        ['gha_core.h', 14095, 306, '698ee0df237f954aaf01c446a33ab170db6c6563eef6a2ab0c4ec2ba927c16dc', true],
        ['gha_p3_core_check.cpp', 3053, 71, '212133e201d5650108ea100ee0c809bf69f4288b3e8f1c0f1bf7f921ae12aa45', true],
        ['gha_p3_core_test.cpp', 8553, 133, 'fe1e9b93399f0dad5a838aff8209d38f1022e5bc4442948d7141c1570597c234', true],
        ['main.cpp', 10669, 230, '042979f52359390ddd309017d1626cf04769ca8f62376f22dc47347ad17f50fc', true],
        ['platformio.ini', 968, 31, 'da1545241155e67b778065e2b8eed592b18eb03082034f210287decdcd445981', true],
        ['gha_climate_node_service.py', 14062, 361, '666c483381d2c71a052d75879c2dd442493c3b23cf0e9cc4f925361fa59cd4d7', true],
        ['gha-climate-node.service', 1279, 37, '8fb47b28bc85a23c22be41a05d3e85cd37d0c5c885c149827cc4764678589aeb', true],
        ['install.sh', 1470, 49, '1f3fcf493bda6a6eaeb4ae2d1170f2d30eca94df2facd3f9cf75f45737923f74', true],
      ],
    },
    {
      id: 'GHA-P4',
      objBytes: 17760,
      selftest: { checks: 29, failures: 0 },
      replay: { samples: 1680, secondPass: 0, rows: 1680, duplicatesRefused: 1680, qualityOk: 1526, qualityStale: 154, idempotent: true },
      steps: [
        ['freecad macro: py_compile', 'done', 'byte-compiled as Python; FreeCAD never opened it'],
        ['netlist: parentheses balance', 'done', 'final depth 0 over 648 open and 648 closed; never imported into KiCad'],
        ['spice deck: not simulated', 'na', 'ngspice is not installed on this machine; the deck was written and never run, and every expected value in it was computed by hand'],
        ['core: avr-g++ -Wall -Wextra compile', 'done', 'clean, object 17760 bytes'],
        ['core test: not run', 'na', 'no host C++ compiler on this machine; the 22 expected values come from an independent Python reference that was run'],
        ['firmware: not compiled', 'na', 'PlatformIO here has the AVR toolchain only, so there is no Xtensa compiler and not one library name was resolved'],
        ['service: py_compile', 'done', 'byte-compiled on Python 3.7.9'],
        ['service: --describe', 'done', '14 channels'],
        ['service: --selftest', 'done', '29 checks, 0 failures'],
        ['service: --replay 120 on real SQLite', 'done', 'replay: 1680 stored on the first pass | 0 on the second | 1680 rows | 1680 duplicates refused | quality ok 1526, stale 154 | idempotent yes'],
        ['systemd unit: not loaded', 'na', 'no systemd on this machine; the unit has never been parsed, enabled or started'],
        ['install.sh: sh -n', 'done', 'syntax accepted; never executed'],
      ],
      files: [
        ['GHA-P4-MEC-000.FCMacro', 3158, 81, '89b78951ee0bff4a5e43c69fcc5b0e8953c38079f70e427eab9905bdb3a6f119', true],
        ['GHA-P4-ELE-001.net', 13340, 328, 'b0423a771bc4118c99dd8cb5af121ae998a7fd90d0d72c926d36595d0f5f9c3f', true],
        ['GHA-P4-SIM-001.cir', 1503, 30, 'c5b97ddde040c308cf81abb34ae90c77191a0dcc14388f3e3daaadbb9c4dde20', true],
        ['gha_core.h', 16051, 332, '1c434f080212d7fe0ccf66d166bbd70ba704910de18d807d7337db6a5dfae21c', true],
        ['gha_p4_core_check.cpp', 3441, 78, '46e41c9eecf732b43d73bd3b627efe90939ef5bde63b83b3f986dc391b5bfeee', true],
        ['gha_p4_core_test.cpp', 9247, 136, '622a07c6bef2f635774687b5617ca4df38b739aa06aeeb111384170bf7d1c5b1', true],
        ['main.cpp', 9886, 220, '3d58e4cd570b3aa456993d5dda25fdf887f421452cfc1c1de7311c16845ebdfa', true],
        ['platformio.ini', 979, 31, '8b13f14bb8f14157e8751769484b4ae3e1a583810b5297de3b420df6acd6a7ca', true],
        ['gha_fertigation_node_service.py', 14251, 363, 'f20484c7b7e8324bd5668aba2a8b6f6ceedb259908846881dbe1996736af412a', true],
        ['gha-fertigation-node.service', 1304, 37, '2351c44ac7c9198ba571c145a9c43c1d9e7a60df1aac3326853b4b663e3dc68c', true],
        ['install.sh', 1495, 49, 'f106ce1d8ebb1cec837a61840c2772e57405129746acd943d32994354373bfa5', true],
      ],
    },
    {
      id: 'GHA-P5',
      objBytes: 13940,
      selftest: { checks: 29, failures: 0 },
      replay: { samples: 720, secondPass: 0, rows: 720, duplicatesRefused: 720, qualityOk: 654, qualityStale: 66, idempotent: true },
      steps: [
        ['freecad macro: py_compile', 'done', 'byte-compiled as Python; FreeCAD never opened it'],
        ['netlist: parentheses balance', 'done', 'final depth 0 over 295 open and 295 closed; never imported into KiCad'],
        ['spice deck: not simulated', 'na', 'ngspice is not installed on this machine; the deck was written and never run, and every expected value in it was computed by hand'],
        ['core: avr-g++ -Wall -Wextra compile', 'done', 'clean, object 13940 bytes'],
        ['core test: not run', 'na', 'no host C++ compiler on this machine; the 15 expected values come from an independent Python reference that was run'],
        ['firmware: not compiled', 'na', 'PlatformIO here has the AVR toolchain only, so there is no Xtensa compiler and not one library name was resolved'],
        ['service: py_compile', 'done', 'byte-compiled on Python 3.7.9'],
        ['service: --describe', 'done', '6 channels'],
        ['service: --selftest', 'done', '29 checks, 0 failures'],
        ['service: --replay 120 on real SQLite', 'done', 'replay: 720 stored on the first pass | 0 on the second | 720 rows | 720 duplicates refused | quality ok 654, stale 66 | idempotent yes'],
        ['systemd unit: not loaded', 'na', 'no systemd on this machine; the unit has never been parsed, enabled or started'],
        ['install.sh: sh -n', 'done', 'syntax accepted; never executed'],
      ],
      files: [
        ['GHA-P5-MEC-000.FCMacro', 3150, 81, '1f6f80af2fd984817f432dc3df75b577b73b8d9cc3a6cf24369baf2f58e903f8', true],
        ['GHA-P5-ELE-001.net', 5794, 151, '17cace3a108b2dc8ac885f23e3ea1913e8a3621aedc37f89eef41d577c197546', true],
        ['GHA-P5-SIM-001.cir', 1344, 29, '032b9521c4ec48a54f6fa3227a6024d5ab2da7333bb105efc895fcc712aba64d', true],
        ['gha_core.h', 13691, 295, 'a6f2ebcb633f75ac8b27d2f7ad9471ae168698ca1b1f84a2039e39a2a3786a6e', true],
        ['gha_p5_core_check.cpp', 3102, 72, '520af7829ad9f22f57ad4b7a3997fdc46c212f0d631dbe8bb98996545a52b3be', true],
        ['gha_p5_core_test.cpp', 8606, 134, '9cf946dbf39cdda16a2cc997271c0b07aade0ea4ad72d134b977302d8e5dde45', true],
        ['main.cpp', 9116, 205, 'cea08ccdbca1ae8f98dff3081df56fdbab9da118253f95b1a98fd364da154400', true],
        ['platformio.ini', 1000, 32, '2489f6adc5941b1290e0b0176ff33a8f30d1f2433852b0c0fad451d98315f3a8', true],
        ['gha_rootzone_bench_service.py', 13664, 355, '498619edbaf37fe920bccbc36edfa79e9acd5bb9ecff1f2ea469046313c0e05f', true],
        ['gha-rootzone-bench.service', 1292, 37, '4366fd2151efa6b4ed2c82547fdfcda239f6dc881af0bbbeb96f070b9ed107b3', true],
        ['install.sh', 1483, 49, 'c4faef3936b269cd2cd953c845d058da1b914ad7423b7002c59426e548291216', true],
      ],
    },
    {
      id: 'GHA-P6',
      objBytes: 13392,
      selftest: { checks: 29, failures: 0 },
      replay: { samples: 720, secondPass: 0, rows: 720, duplicatesRefused: 720, qualityOk: 654, qualityStale: 66, idempotent: true },
      steps: [
        ['freecad macro: py_compile', 'done', 'byte-compiled as Python; FreeCAD never opened it'],
        ['netlist: parentheses balance', 'done', 'final depth 0 over 284 open and 284 closed; never imported into KiCad'],
        ['spice deck: not simulated', 'na', 'ngspice is not installed on this machine; the deck was written and never run, and every expected value in it was computed by hand'],
        ['core: avr-g++ -Wall -Wextra compile', 'done', 'clean, object 13392 bytes'],
        ['core test: not run', 'na', 'no host C++ compiler on this machine; the 14 expected values come from an independent Python reference that was run'],
        ['firmware: not compiled', 'na', 'PlatformIO here has the AVR toolchain only, so there is no Xtensa compiler and not one library name was resolved'],
        ['service: py_compile', 'done', 'byte-compiled on Python 3.7.9'],
        ['service: --describe', 'done', '6 channels'],
        ['service: --selftest', 'done', '29 checks, 0 failures'],
        ['service: --replay 120 on real SQLite', 'done', 'replay: 720 stored on the first pass | 0 on the second | 720 rows | 720 duplicates refused | quality ok 654, stale 66 | idempotent yes'],
        ['systemd unit: not loaded', 'na', 'no systemd on this machine; the unit has never been parsed, enabled or started'],
        ['install.sh: sh -n', 'done', 'syntax accepted; never executed'],
      ],
      files: [
        ['GHA-P6-MEC-000.FCMacro', 3153, 81, 'a12db335971ada0673f59166d76a667662507bf247dcb9d0361ad370229ed873', true],
        ['GHA-P6-ELE-001.net', 5556, 147, 'f525e5ed9a731a0852cc49c1195011077709feb7a5755222c817a12918058d4e', true],
        ['GHA-P6-SIM-001.cir', 901, 20, '75b2563899014fde54ba5359a3054ac6d0bc7459a82f3242b2eab8ae15d2daa6', true],
        ['gha_core.h', 13415, 291, 'cd625cdf8331b994c6afefe3d562c3eaf562652f5fd71de66591d6debf9ff1c3', true],
        ['gha_p6_core_check.cpp', 3009, 70, '7f270cfa49ac0a7f97633ae7a2e43150ada29ce1e10445946104255cb0ab998c', true],
        ['gha_p6_core_test.cpp', 8577, 134, '994c9fd3905fb8db78a5f96325802125da96a3ef6442c23fab955e625ad8c548', true],
        ['main.cpp', 9162, 206, '48ef3837abc72cfa46ad308250b02f3fb9d59bc0afb7a546e349ccdc99ccb8e6', true],
        ['platformio.ini', 715, 17, '949c5b20fa35256da366fd189b0fe45f46a724e3534c81f2cb122890e51a72c2', true],
        ['gha_crop_vision_post_service.py', 13641, 355, 'e8cb818890959ff8243977f2ca3e0ae455fd65a87879700b0cf8952f9dc69e33', true],
        ['gha-crop-vision-post.service', 1299, 37, 'd55c2fd95d062596ba3081e0aab227ba518587f45bf828da763c71de89f5d833', true],
        ['install.sh', 1490, 49, '2c3217c1405a27e10e4072c5fc252100b4c0ef3cc403590d7444a5c64e0abec9', true],
      ],
    },
    {
      id: 'GHA-P7',
      objBytes: 13908,
      selftest: { checks: 29, failures: 0 },
      replay: { samples: 600, secondPass: 0, rows: 600, duplicatesRefused: 600, qualityOk: 545, qualityStale: 55, idempotent: true },
      steps: [
        ['freecad macro: py_compile', 'done', 'byte-compiled as Python; FreeCAD never opened it'],
        ['netlist: parentheses balance', 'done', 'final depth 0 over 306 open and 306 closed; never imported into KiCad'],
        ['spice deck: not simulated', 'na', 'ngspice is not installed on this machine; the deck was written and never run, and every expected value in it was computed by hand'],
        ['core: avr-g++ -Wall -Wextra compile', 'done', 'clean, object 13908 bytes'],
        ['core test: not run', 'na', 'no host C++ compiler on this machine; the 16 expected values come from an independent Python reference that was run'],
        ['firmware: not compiled', 'na', 'PlatformIO here has the AVR toolchain only, so there is no Xtensa compiler and not one library name was resolved'],
        ['service: py_compile', 'done', 'byte-compiled on Python 3.7.9'],
        ['service: --describe', 'done', '5 channels'],
        ['service: --selftest', 'done', '29 checks, 0 failures'],
        ['service: --replay 120 on real SQLite', 'done', 'replay: 600 stored on the first pass | 0 on the second | 600 rows | 600 duplicates refused | quality ok 545, stale 55 | idempotent yes'],
        ['systemd unit: not loaded', 'na', 'no systemd on this machine; the unit has never been parsed, enabled or started'],
        ['install.sh: sh -n', 'done', 'syntax accepted; never executed'],
      ],
      files: [
        ['GHA-P7-MEC-000.FCMacro', 3155, 81, '10800c94b5f8b6dd025d42dda7798668fae5a4398bc4980c5cc8e3a26949d4d3', true],
        ['GHA-P7-ELE-001.net', 6040, 157, 'd0b2b90878e120d470aba90813edb6f8417bc01a9ffad2f74de27ceabc4e2e6a', true],
        ['GHA-P7-SIM-001.cir', 739, 16, 'd37a0e7c3fb03124ec0a22de1df572e3131185b6dd9d0873f4e82f65949b75fb', true],
        ['gha_core.h', 13453, 294, '9189c4ad2fe38382192e36de15d66541e515e8413abedba12fd0baf41c247419', true],
        ['gha_p7_core_check.cpp', 3105, 72, '92257a61ba34c13772c0fececb1f317aca66e555c4ab7f062869e5ba4863c19f', true],
        ['gha_p7_core_test.cpp', 8727, 135, 'bf3cbfbde9868ed8a772a1184a22b3ec56e157fdebe62f944db0e8c9ce4084a4', true],
        ['main.cpp', 9123, 205, '7c5d220e11b65a01fd2fc4707ada646d6b0c9d2022309dbd6fdb6f525c1bccff', true],
        ['platformio.ini', 982, 31, '0d39fc8c2b94a7e1280594e9fa990571fdc1eefdfd9ed0774d6322215cf865d4', true],
        ['gha_iims_server_service.py', 13628, 354, 'b1ea77f54cbc2294c7fbd661ed173763c2080b4e1d0eb5a9a223b3af5218554b', true],
        ['gha-iims-server.service', 1291, 37, '8ddf610f417bfe0ac259c81d4ad3133084a4f56820ce4ed0bbeaa621128a1445', true],
        ['install.sh', 1482, 49, 'b5e7879344826b8f3628b5ef9206fe57f93f79465d3b3a65474de5cc7e9c90b8', true],
      ],
    },
  ];

  G.totals = {
    projects: 7, files: 77, bytes: 435009, lines: 10029,
    steps: 84, ran: 56, couldNotRun: 28,
    selftestChecks: 200, selftestFailures: 0,
    replayRows: 6120, duplicatesRefused: 6120, objBytes: 100824,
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
  G.note = 'This record is a statement about tools, not about greenhouses. It says that a C++ header compiles clean under avr-g++ 7.3.0 at -Wall -Wextra for all seven projects, that a Python service byte-compiles and that its 200 arithmetic, quality and storage checks agree with an independent Python reference, and that the services stored 6120 synthetic records in real SQLite and then refused all 6120 of them on a second pass. It says nothing at all about whether the enclosures fit, whether the boards work, whether the firmware runs, whether the simulation decks are right, or whether any of the equations describe a particular house. Nine kinds of tool and subject, listed in G.absent, were missing, and every artefact that needed one of them was checked rather than exercised.';

  /* A defect this verification found, recorded rather than quietly patched. */
  G.firstFix = 'The netlist-balance check on the test page found a real defect in the generator. Two pins on the climate node, the multiplexer address strap and the carbon dioxide module supply, were each given a net of their own whose second node was the rail itself, which emitted (node (ref "GND") (pin "1")) and (node (ref "+5V") (pin "1")) into the file: nodes naming components that are not in the component list, and a file KiCad would have objected to. A pin tied to a rail belongs to that rail net, so the generator now joins the existing net and records why. The artefacts on these pages were regenerated afterwards and every hash below was recomputed, so nothing here predates the fix.';

  AR.ghaBuild = G;
})();
