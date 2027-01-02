// Shared role home. Artwork from the homepage, inline to avoid extra requests.
(() => {
const byId = id => document.getElementById(id);
const dash = byId('dashboard'), panel = byId('p4fLibraryPanel'), menu = byId('p4fLibraryMenu');
if (!dash || !panel || !menu) return;
const art = ["<svg class=\"physics-3d\" viewBox=\"0 0 128 120\" aria-hidden=\"true\"><defs><linearGradient id=\"p4f0V\" x2=\"1\" y2=\"1\"><stop stop-color=\"#a855f7\"/><stop offset=\".45\" stop-color=\"#7c3aed\"/><stop offset=\"1\" stop-color=\"#5b21b6\"/></linearGradient><linearGradient id=\"p4f0D\" x2=\"1\" y2=\"1\"><stop stop-color=\"#7c3aed\"/><stop offset=\"1\" stop-color=\"#3b0764\"/></linearGradient><linearGradient id=\"p4f0W\" x2=\"1\" y2=\"1\"><stop stop-color=\"#fff\"/><stop offset=\"1\" stop-color=\"#ffffff\"/></linearGradient><linearGradient id=\"p4f0G\" x2=\"1\" y2=\"1\"><stop stop-color=\"#fff\" stop-opacity=\".9\"/><stop offset=\"1\" stop-color=\"#9333ea\" stop-opacity=\".35\"/></linearGradient><radialGradient id=\"p4f0B\" cx=\".35\" cy=\".25\"><stop stop-color=\"#fff\"/><stop offset=\".6\" stop-color=\"#ffffff\"/><stop offset=\"1\" stop-color=\"#a855f7\"/></radialGradient></defs><ellipse cx=\"64\" cy=\"108\" rx=\"44\" ry=\"7\" fill=\"#5b21b6\" opacity=\".10\"/><path d=\"M22 27Q48 18 63 34Q79 18 105 27V88Q78 82 63 96Q46 82 22 88Z\" fill=\"url(#p4f0V)\" stroke=\"#5b21b6\" stroke-width=\"2\"/><path d=\"M26 23Q48 17 63 31Q80 17 101 23V80Q79 76 63 89Q46 76 26 80Z\" fill=\"url(#p4f0W)\"/><path d=\"M63 31V89\" stroke=\"#9333ea\" stroke-width=\"2\"/><g stroke=\"#9333ea\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M34 38l20 4M34 47l20 4M34 56l20 4M72 42l20-4M72 51l20-4\"/></g><text x=\"82\" y=\"70\" font-size=\"10\" fill=\"#5b21b6\" text-anchor=\"middle\" font-weight=\"bold\">F=ma</text></svg>", "<svg class=\"physics-3d\" viewBox=\"0 0 128 120\" aria-hidden=\"true\"><defs><linearGradient id=\"p4f1V\" x2=\"1\" y2=\"1\"><stop stop-color=\"#a855f7\"/><stop offset=\".45\" stop-color=\"#7c3aed\"/><stop offset=\"1\" stop-color=\"#5b21b6\"/></linearGradient><linearGradient id=\"p4f1D\" x2=\"1\" y2=\"1\"><stop stop-color=\"#7c3aed\"/><stop offset=\"1\" stop-color=\"#3b0764\"/></linearGradient><linearGradient id=\"p4f1W\" x2=\"1\" y2=\"1\"><stop stop-color=\"#fff\"/><stop offset=\"1\" stop-color=\"#ffffff\"/></linearGradient><linearGradient id=\"p4f1G\" x2=\"1\" y2=\"1\"><stop stop-color=\"#fff\" stop-opacity=\".9\"/><stop offset=\"1\" stop-color=\"#9333ea\" stop-opacity=\".35\"/></linearGradient><radialGradient id=\"p4f1B\" cx=\".35\" cy=\".25\"><stop stop-color=\"#fff\"/><stop offset=\".6\" stop-color=\"#ffffff\"/><stop offset=\"1\" stop-color=\"#a855f7\"/></radialGradient></defs><ellipse cx=\"64\" cy=\"108\" rx=\"44\" ry=\"7\" fill=\"#5b21b6\" opacity=\".10\"/><path d=\"M17 48L64 24L111 48L64 72Z\" fill=\"url(#p4f1V)\"/><path d=\"M35 59V82Q64 102 93 82V59L64 74Z\" fill=\"url(#p4f1D)\"/><path d=\"M111 48V84\" stroke=\"#5b21b6\" stroke-width=\"3\"/><circle cx=\"111\" cy=\"86\" r=\"4\" fill=\"#a855f7\"/><path d=\"M17 48L64 24L111 48\" fill=\"none\" stroke=\"#a855f7\" stroke-width=\"2\"/></svg>", "<svg class=\"physics-3d\" viewBox=\"0 0 128 120\" aria-hidden=\"true\"><defs><linearGradient id=\"p4f2V\" x2=\"1\" y2=\"1\"><stop stop-color=\"#a855f7\"/><stop offset=\".45\" stop-color=\"#7c3aed\"/><stop offset=\"1\" stop-color=\"#5b21b6\"/></linearGradient><linearGradient id=\"p4f2D\" x2=\"1\" y2=\"1\"><stop stop-color=\"#7c3aed\"/><stop offset=\"1\" stop-color=\"#3b0764\"/></linearGradient><linearGradient id=\"p4f2W\" x2=\"1\" y2=\"1\"><stop stop-color=\"#fff\"/><stop offset=\"1\" stop-color=\"#ffffff\"/></linearGradient><linearGradient id=\"p4f2G\" x2=\"1\" y2=\"1\"><stop stop-color=\"#fff\" stop-opacity=\".9\"/><stop offset=\"1\" stop-color=\"#9333ea\" stop-opacity=\".35\"/></linearGradient><radialGradient id=\"p4f2B\" cx=\".35\" cy=\".25\"><stop stop-color=\"#fff\"/><stop offset=\".6\" stop-color=\"#ffffff\"/><stop offset=\"1\" stop-color=\"#a855f7\"/></radialGradient></defs><ellipse cx=\"64\" cy=\"108\" rx=\"44\" ry=\"7\" fill=\"#5b21b6\" opacity=\".10\"/><path d=\"M22 27Q48 18 63 34Q79 18 105 27V88Q78 82 63 96Q46 82 22 88Z\" fill=\"url(#p4f2V)\" stroke=\"#5b21b6\" stroke-width=\"2\"/><path d=\"M26 23Q48 17 63 31Q80 17 101 23V80Q79 76 63 89Q46 76 26 80Z\" fill=\"url(#p4f2W)\"/><path d=\"M63 31V89\" stroke=\"#9333ea\" stroke-width=\"2\"/><g stroke=\"#9333ea\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M34 38l20 4M34 47l20 4M34 56l20 4M72 42l20-4M72 51l20-4\"/></g><text x=\"82\" y=\"70\" font-size=\"10\" fill=\"#5b21b6\" text-anchor=\"middle\" font-weight=\"bold\">F=ma</text></svg>", "<svg class=\"physics-3d\" viewBox=\"0 0 128 120\" aria-hidden=\"true\"><defs><linearGradient id=\"p4f3V\" x2=\"1\" y2=\"1\"><stop stop-color=\"#a855f7\"/><stop offset=\".45\" stop-color=\"#7c3aed\"/><stop offset=\"1\" stop-color=\"#5b21b6\"/></linearGradient><linearGradient id=\"p4f3D\" x2=\"1\" y2=\"1\"><stop stop-color=\"#7c3aed\"/><stop offset=\"1\" stop-color=\"#3b0764\"/></linearGradient><linearGradient id=\"p4f3W\" x2=\"1\" y2=\"1\"><stop stop-color=\"#fff\"/><stop offset=\"1\" stop-color=\"#ffffff\"/></linearGradient><linearGradient id=\"p4f3G\" x2=\"1\" y2=\"1\"><stop stop-color=\"#fff\" stop-opacity=\".9\"/><stop offset=\"1\" stop-color=\"#9333ea\" stop-opacity=\".35\"/></linearGradient><radialGradient id=\"p4f3B\" cx=\".35\" cy=\".25\"><stop stop-color=\"#fff\"/><stop offset=\".6\" stop-color=\"#ffffff\"/><stop offset=\"1\" stop-color=\"#a855f7\"/></radialGradient></defs><ellipse cx=\"64\" cy=\"108\" rx=\"44\" ry=\"7\" fill=\"#5b21b6\" opacity=\".10\"/><path d=\"M52 24L83 34L104 88L74 100L24 88Z\" fill=\"#a855f7\" opacity=\".4\"/><path d=\"M52 24L24 88H83Z\" fill=\"url(#p4f3G)\" stroke=\"#7c3aed\" stroke-width=\"1.5\"/><path d=\"M52 24L83 34L104 88H83Z\" fill=\"#9333ea\" opacity=\".35\" stroke=\"#7c3aed\"/><path d=\"M5 52L40 60L67 65\" stroke=\"#fff\" stroke-width=\"5\" fill=\"none\"/><path d=\"M5 52L40 60\" stroke=\"#7c3aed\" stroke-width=\"1\" fill=\"none\"/><path d=\"M67 65L85 65L123 70\" fill=\"none\" stroke=\"#7c3aed\" stroke-width=\"2.4\"/><path d=\"M67 65L86.5 66.5L123 75\" fill=\"none\" stroke=\"#9333ea\" stroke-width=\"2.4\"/><path d=\"M67 65L88 68L123 80\" fill=\"none\" stroke=\"#a855f7\" stroke-width=\"2.4\"/><path d=\"M67 65L89.5 69.5L123 85\" fill=\"none\" stroke=\"#7c3aed\" stroke-width=\"2.4\"/><path d=\"M67 65L91 71L123 90\" fill=\"none\" stroke=\"#7c3aed\" stroke-width=\"2.4\"/><path d=\"M67 65L92.5 72.5L123 95\" fill=\"none\" stroke=\"#6d28d9\" stroke-width=\"2.4\"/><path d=\"M67 65L94 74L123 100\" fill=\"none\" stroke=\"#9333ea\" stroke-width=\"2.4\"/></svg>", "<svg class=\"physics-3d\" viewBox=\"0 0 128 120\" aria-hidden=\"true\"><defs><linearGradient id=\"p4f4V\" x2=\"1\" y2=\"1\"><stop stop-color=\"#a855f7\"/><stop offset=\".45\" stop-color=\"#7c3aed\"/><stop offset=\"1\" stop-color=\"#5b21b6\"/></linearGradient><linearGradient id=\"p4f4D\" x2=\"1\" y2=\"1\"><stop stop-color=\"#7c3aed\"/><stop offset=\"1\" stop-color=\"#3b0764\"/></linearGradient><linearGradient id=\"p4f4W\" x2=\"1\" y2=\"1\"><stop stop-color=\"#fff\"/><stop offset=\"1\" stop-color=\"#ffffff\"/></linearGradient><linearGradient id=\"p4f4G\" x2=\"1\" y2=\"1\"><stop stop-color=\"#fff\" stop-opacity=\".9\"/><stop offset=\"1\" stop-color=\"#9333ea\" stop-opacity=\".35\"/></linearGradient><radialGradient id=\"p4f4B\" cx=\".35\" cy=\".25\"><stop stop-color=\"#fff\"/><stop offset=\".6\" stop-color=\"#ffffff\"/><stop offset=\"1\" stop-color=\"#a855f7\"/></radialGradient></defs><ellipse cx=\"64\" cy=\"108\" rx=\"44\" ry=\"7\" fill=\"#5b21b6\" opacity=\".10\"/><path d=\"M30 27V65A34 34 0 0 0 98 65V27\" fill=\"none\" stroke=\"#5b21b6\" stroke-width=\"22\" transform=\"translate(4 5)\"/><path d=\"M30 27V65A34 34 0 0 0 98 65V27\" fill=\"none\" stroke=\"url(#p4f4V)\" stroke-width=\"20\"/><path d=\"M30 27V48\" stroke=\"#7c3aed\" stroke-width=\"20\"/><path d=\"M98 27V48\" stroke=\"#6d28d9\" stroke-width=\"20\"/><path d=\"M20 27H40M88 27H108\" stroke=\"#fff\" stroke-opacity=\".5\" stroke-width=\"3\"/><text x=\"30\" y=\"42\" text-anchor=\"middle\" fill=\"white\" font-size=\"12\" font-weight=\"bold\">N</text><text x=\"98\" y=\"42\" text-anchor=\"middle\" fill=\"white\" font-size=\"12\" font-weight=\"bold\">S</text><g fill=\"none\" stroke=\"#9333ea\" stroke-width=\"1.5\"><path d=\"M30 22Q64 -3 98 22M30 19Q64 10 98 19\"/></g></svg>", "<svg class=\"physics-3d\" viewBox=\"0 0 128 120\" aria-hidden=\"true\"><defs><linearGradient id=\"p4f5V\" x2=\"1\" y2=\"1\"><stop stop-color=\"#a855f7\"/><stop offset=\".45\" stop-color=\"#7c3aed\"/><stop offset=\"1\" stop-color=\"#5b21b6\"/></linearGradient><linearGradient id=\"p4f5D\" x2=\"1\" y2=\"1\"><stop stop-color=\"#7c3aed\"/><stop offset=\"1\" stop-color=\"#3b0764\"/></linearGradient><linearGradient id=\"p4f5W\" x2=\"1\" y2=\"1\"><stop stop-color=\"#fff\"/><stop offset=\"1\" stop-color=\"#ffffff\"/></linearGradient><linearGradient id=\"p4f5G\" x2=\"1\" y2=\"1\"><stop stop-color=\"#fff\" stop-opacity=\".9\"/><stop offset=\"1\" stop-color=\"#9333ea\" stop-opacity=\".35\"/></linearGradient><radialGradient id=\"p4f5B\" cx=\".35\" cy=\".25\"><stop stop-color=\"#fff\"/><stop offset=\".6\" stop-color=\"#ffffff\"/><stop offset=\"1\" stop-color=\"#a855f7\"/></radialGradient></defs><ellipse cx=\"64\" cy=\"108\" rx=\"44\" ry=\"7\" fill=\"#5b21b6\" opacity=\".10\"/><path d=\"M32 18H80L98 36V99H32Z\" fill=\"url(#p4f5V)\" transform=\"translate(5 5)\"/><path d=\"M32 18H80L98 36V99H32Z\" fill=\"url(#p4f5W)\" stroke=\"#a855f7\"/><path d=\"M80 18V36H98\" fill=\"#ffffff\"/><g stroke=\"#9333ea\" stroke-width=\"2.5\" stroke-linecap=\"round\"><path d=\"M43 47H85M43 57H85M43 67H73M43 77H73\"/></g><rect x=\"48\" y=\"12\" width=\"32\" height=\"12\" rx=\"5\" fill=\"url(#p4f5V)\"/><g transform=\"rotate(34 91 77)\"><rect x=\"86\" y=\"48\" width=\"10\" height=\"46\" rx=\"3\" fill=\"url(#p4f5V)\"/><path d=\"M86 94L91 105L96 94\" fill=\"#ffffff\"/><path d=\"M89 101L91 105L93 101\" fill=\"#4c1d95\"/></g></svg>", "<svg class=\"physics-3d\" viewBox=\"0 0 128 120\" aria-hidden=\"true\"><defs><linearGradient id=\"p4f6V\" x2=\"1\" y2=\"1\"><stop stop-color=\"#a855f7\"/><stop offset=\".45\" stop-color=\"#7c3aed\"/><stop offset=\"1\" stop-color=\"#5b21b6\"/></linearGradient><linearGradient id=\"p4f6D\" x2=\"1\" y2=\"1\"><stop stop-color=\"#7c3aed\"/><stop offset=\"1\" stop-color=\"#3b0764\"/></linearGradient><linearGradient id=\"p4f6W\" x2=\"1\" y2=\"1\"><stop stop-color=\"#fff\"/><stop offset=\"1\" stop-color=\"#ffffff\"/></linearGradient><linearGradient id=\"p4f6G\" x2=\"1\" y2=\"1\"><stop stop-color=\"#fff\" stop-opacity=\".9\"/><stop offset=\"1\" stop-color=\"#9333ea\" stop-opacity=\".35\"/></linearGradient><radialGradient id=\"p4f6B\" cx=\".35\" cy=\".25\"><stop stop-color=\"#fff\"/><stop offset=\".6\" stop-color=\"#ffffff\"/><stop offset=\"1\" stop-color=\"#a855f7\"/></radialGradient></defs><ellipse cx=\"64\" cy=\"108\" rx=\"44\" ry=\"7\" fill=\"#5b21b6\" opacity=\".10\"/><rect x=\"55\" y=\"12\" width=\"18\" height=\"13\" rx=\"3\" fill=\"url(#p4f6D)\"/><rect x=\"50\" y=\"9\" width=\"28\" height=\"8\" rx=\"3\" fill=\"url(#p4f6V)\"/><path d=\"M93 31L100 23\" stroke=\"#5b21b6\" stroke-width=\"7\" stroke-linecap=\"round\"/><circle cx=\"67\" cy=\"65\" r=\"40\" fill=\"url(#p4f6D)\"/><circle cx=\"63\" cy=\"61\" r=\"39\" fill=\"url(#p4f6V)\"/><circle cx=\"63\" cy=\"61\" r=\"32\" fill=\"url(#p4f6W)\"/><path d=\"M63 32V37\" stroke=\"#6d28d9\" stroke-width=\"2\" transform=\"rotate(0 63 61)\"/><path d=\"M63 32V37\" stroke=\"#6d28d9\" stroke-width=\"2\" transform=\"rotate(30 63 61)\"/><path d=\"M63 32V37\" stroke=\"#6d28d9\" stroke-width=\"2\" transform=\"rotate(60 63 61)\"/><path d=\"M63 32V37\" stroke=\"#6d28d9\" stroke-width=\"2\" transform=\"rotate(90 63 61)\"/><path d=\"M63 32V37\" stroke=\"#6d28d9\" stroke-width=\"2\" transform=\"rotate(120 63 61)\"/><path d=\"M63 32V37\" stroke=\"#6d28d9\" stroke-width=\"2\" transform=\"rotate(150 63 61)\"/><path d=\"M63 32V37\" stroke=\"#6d28d9\" stroke-width=\"2\" transform=\"rotate(180 63 61)\"/><path d=\"M63 32V37\" stroke=\"#6d28d9\" stroke-width=\"2\" transform=\"rotate(210 63 61)\"/><path d=\"M63 32V37\" stroke=\"#6d28d9\" stroke-width=\"2\" transform=\"rotate(240 63 61)\"/><path d=\"M63 32V37\" stroke=\"#6d28d9\" stroke-width=\"2\" transform=\"rotate(270 63 61)\"/><path d=\"M63 32V37\" stroke=\"#6d28d9\" stroke-width=\"2\" transform=\"rotate(300 63 61)\"/><path d=\"M63 32V37\" stroke=\"#6d28d9\" stroke-width=\"2\" transform=\"rotate(330 63 61)\"/><path d=\"M63 61L79 42\" stroke=\"#7c3aed\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"63\" cy=\"61\" r=\"4\" fill=\"#5b21b6\"/></svg>", "<svg class=\"physics-3d\" viewBox=\"0 0 128 120\" aria-hidden=\"true\"><defs><linearGradient id=\"p4f7V\" x2=\"1\" y2=\"1\"><stop stop-color=\"#a855f7\"/><stop offset=\".45\" stop-color=\"#7c3aed\"/><stop offset=\"1\" stop-color=\"#5b21b6\"/></linearGradient><linearGradient id=\"p4f7D\" x2=\"1\" y2=\"1\"><stop stop-color=\"#7c3aed\"/><stop offset=\"1\" stop-color=\"#3b0764\"/></linearGradient><linearGradient id=\"p4f7W\" x2=\"1\" y2=\"1\"><stop stop-color=\"#fff\"/><stop offset=\"1\" stop-color=\"#ffffff\"/></linearGradient><linearGradient id=\"p4f7G\" x2=\"1\" y2=\"1\"><stop stop-color=\"#fff\" stop-opacity=\".9\"/><stop offset=\"1\" stop-color=\"#9333ea\" stop-opacity=\".35\"/></linearGradient><radialGradient id=\"p4f7B\" cx=\".35\" cy=\".25\"><stop stop-color=\"#fff\"/><stop offset=\".6\" stop-color=\"#ffffff\"/><stop offset=\"1\" stop-color=\"#a855f7\"/></radialGradient></defs><ellipse cx=\"64\" cy=\"108\" rx=\"44\" ry=\"7\" fill=\"#5b21b6\" opacity=\".10\"/><rect x=\"25\" y=\"26\" width=\"78\" height=\"57\" rx=\"8\" fill=\"url(#p4f7D)\" transform=\"rotate(12 64 55)\"/><rect x=\"25\" y=\"26\" width=\"78\" height=\"57\" rx=\"8\" fill=\"url(#p4f7V)\" transform=\"rotate(-10 64 55)\"/><rect x=\"24\" y=\"33\" width=\"80\" height=\"57\" rx=\"8\" fill=\"url(#p4f7W)\" stroke=\"#a855f7\"/><text x=\"64\" y=\"66\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"bold\" fill=\"#5b21b6\">E=mc\u00b2</text><path d=\"M43 76H85\" stroke=\"#9333ea\" stroke-width=\"2\"/></svg>", "<svg class=\"physics-3d\" viewBox=\"0 0 128 120\" aria-hidden=\"true\"><defs><linearGradient id=\"p4f8V\" x2=\"1\" y2=\"1\"><stop stop-color=\"#a855f7\"/><stop offset=\".45\" stop-color=\"#7c3aed\"/><stop offset=\"1\" stop-color=\"#5b21b6\"/></linearGradient><linearGradient id=\"p4f8D\" x2=\"1\" y2=\"1\"><stop stop-color=\"#7c3aed\"/><stop offset=\"1\" stop-color=\"#3b0764\"/></linearGradient><linearGradient id=\"p4f8W\" x2=\"1\" y2=\"1\"><stop stop-color=\"#fff\"/><stop offset=\"1\" stop-color=\"#ffffff\"/></linearGradient><linearGradient id=\"p4f8G\" x2=\"1\" y2=\"1\"><stop stop-color=\"#fff\" stop-opacity=\".9\"/><stop offset=\"1\" stop-color=\"#9333ea\" stop-opacity=\".35\"/></linearGradient><radialGradient id=\"p4f8B\" cx=\".35\" cy=\".25\"><stop stop-color=\"#fff\"/><stop offset=\".6\" stop-color=\"#ffffff\"/><stop offset=\"1\" stop-color=\"#a855f7\"/></radialGradient></defs><ellipse cx=\"64\" cy=\"108\" rx=\"44\" ry=\"7\" fill=\"#5b21b6\" opacity=\".10\"/><path d=\"M47 78C47 66 34 60 34 44A30 30 0 0 1 94 44C94 60 81 66 81 78Z\" fill=\"url(#p4f8B)\" stroke=\"#9333ea\"/><path d=\"M47 78H81V91Q64 104 47 91Z\" fill=\"url(#p4f8D)\"/><path d=\"M49 82H79M49 88H79\" stroke=\"#a855f7\" stroke-width=\"2\"/><text x=\"64\" y=\"59\" text-anchor=\"middle\" font-size=\"33\" font-weight=\"bold\" fill=\"#5b21b6\">?</text><g stroke=\"#9333ea\" stroke-width=\"3\" stroke-linecap=\"round\"><path d=\"M64 5V12M24 19L30 25M104 19L98 25M13 45H22M106 45H115\"/></g></svg>", "<svg class=\"physics-3d\" viewBox=\"0 0 128 120\" aria-hidden=\"true\"><defs><linearGradient id=\"p4f9V\" x2=\"1\" y2=\"1\"><stop stop-color=\"#a855f7\"/><stop offset=\".45\" stop-color=\"#7c3aed\"/><stop offset=\"1\" stop-color=\"#5b21b6\"/></linearGradient><linearGradient id=\"p4f9D\" x2=\"1\" y2=\"1\"><stop stop-color=\"#7c3aed\"/><stop offset=\"1\" stop-color=\"#3b0764\"/></linearGradient><linearGradient id=\"p4f9W\" x2=\"1\" y2=\"1\"><stop stop-color=\"#fff\"/><stop offset=\"1\" stop-color=\"#ffffff\"/></linearGradient><linearGradient id=\"p4f9G\" x2=\"1\" y2=\"1\"><stop stop-color=\"#fff\" stop-opacity=\".9\"/><stop offset=\"1\" stop-color=\"#9333ea\" stop-opacity=\".35\"/></linearGradient><radialGradient id=\"p4f9B\" cx=\".35\" cy=\".25\"><stop stop-color=\"#fff\"/><stop offset=\".6\" stop-color=\"#ffffff\"/><stop offset=\"1\" stop-color=\"#a855f7\"/></radialGradient></defs><ellipse cx=\"64\" cy=\"108\" rx=\"44\" ry=\"7\" fill=\"#5b21b6\" opacity=\".10\"/><path d=\"M20 91L98 91L111 81L33 81Z\" fill=\"#ffffff\"/><path d=\"M27 63H45V91H27Z M53 44H71V91H53Z M79 22H97V91H79Z\" fill=\"url(#p4f9V)\"/><path d=\"M45 63L53 56V84L45 91Z M71 44L79 37V84L71 91Z M97 22L105 15V84L97 91Z\" fill=\"url(#p4f9D)\"/><path d=\"M27 63L35 56H53L45 63Z M53 44L61 37H79L71 44Z M79 22L87 15H105L97 22Z\" fill=\"#a855f7\"/><path d=\"M21 47L47 29L64 34L91 9\" stroke=\"#6d28d9\" stroke-width=\"3\" fill=\"none\"/><path d=\"M80 9H91V20\" stroke=\"#6d28d9\" stroke-width=\"3\" fill=\"none\"/></svg>", "<svg class=\"physics-3d\" viewBox=\"0 0 128 120\" aria-hidden=\"true\"><defs><linearGradient id=\"p4f10V\" x2=\"1\" y2=\"1\"><stop stop-color=\"#a855f7\"/><stop offset=\".45\" stop-color=\"#7c3aed\"/><stop offset=\"1\" stop-color=\"#5b21b6\"/></linearGradient><linearGradient id=\"p4f10D\" x2=\"1\" y2=\"1\"><stop stop-color=\"#7c3aed\"/><stop offset=\"1\" stop-color=\"#3b0764\"/></linearGradient><linearGradient id=\"p4f10W\" x2=\"1\" y2=\"1\"><stop stop-color=\"#fff\"/><stop offset=\"1\" stop-color=\"#ffffff\"/></linearGradient><linearGradient id=\"p4f10G\" x2=\"1\" y2=\"1\"><stop stop-color=\"#fff\" stop-opacity=\".9\"/><stop offset=\"1\" stop-color=\"#9333ea\" stop-opacity=\".35\"/></linearGradient><radialGradient id=\"p4f10B\" cx=\".35\" cy=\".25\"><stop stop-color=\"#fff\"/><stop offset=\".6\" stop-color=\"#ffffff\"/><stop offset=\"1\" stop-color=\"#a855f7\"/></radialGradient></defs><ellipse cx=\"64\" cy=\"108\" rx=\"44\" ry=\"7\" fill=\"#5b21b6\" opacity=\".10\"/><path d=\"M32 18H80L98 36V99H32Z\" fill=\"url(#p4f10V)\" transform=\"translate(5 5)\"/><path d=\"M32 18H80L98 36V99H32Z\" fill=\"url(#p4f10W)\" stroke=\"#a855f7\"/><path d=\"M80 18V36H98\" fill=\"#ffffff\"/><g stroke=\"#9333ea\" stroke-width=\"2.5\" stroke-linecap=\"round\"><path d=\"M43 47H85M43 57H85M43 67H73M43 77H73\"/></g><circle cx=\"88\" cy=\"82\" r=\"19\" fill=\"url(#p4f10V)\"/><path d=\"M79 82L85 88L97 75\" stroke=\"white\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"/></svg>"];
const admin = !!byId('overviewPanel'), teacher = !!byId('questionManagement');
const home = document.createElement('div'), bar = document.createElement('div');
home.id = 'roleHome';
bar.id = 'roleTabs';
bar.setAttribute('role','navigation');
bar.setAttribute('aria-label','Workspace');
dash.before(home);
document.body.append(bar);
// Fixed vector artwork keeps labels aligned even on panels without color emoji fonts.
const drawings = {
  studio:'<rect x="20" y="12" width="59" height="76" rx="10"/><rect x="26" y="17" width="47" height="63" rx="6" fill="#f8f5ff"/><path d="M36 37h26M36 49h20M36 61h18" stroke="#7c3aed" stroke-width="5"/><path d="m77 9 4 12 12 4-12 4-4 12-4-12-12-4 12-4Z" fill="url(#p4fLight)" stroke="#fff" stroke-width="2"/>',
  doubts:'<path d="M12 18h76v56H46L24 90V74H12Q5 74 5 66V26Q5 18 12 18Z"/><path d="M36 37c0-15 29-15 29 1 0 10-15 10-15 22" fill="none" stroke="white" stroke-width="7"/><circle cx="50" cy="68" r="4" fill="white"/>',
  cap:'<path d="M26 51v25q24 19 48 0V51Z"/><path d="M5 42 50 20 95 42 50 64Z" fill="url(#p4fLight)"/><path d="M50 42 84 55V77" fill="none" stroke="#9333ea" stroke-width="5"/><circle cx="84" cy="79" r="5" fill="#a855f7"/>',
  teacher:'<rect x="26" y="14" width="66" height="56" rx="8"/><rect x="31" y="19" width="56" height="46" rx="5" fill="#eee9ff"/><path d="M44 34h30M53 45h20" stroke="#7c3aed" stroke-width="5"/><path d="M33 76 66 49" stroke="#9333ea" stroke-width="5"/><circle cx="24" cy="45" r="13" fill="url(#p4fLight)"/><path d="M4 88V76a20 16 0 0 1 40 0v12Z"/>',
  active:'<circle cx="50" cy="52" r="39"/><circle cx="50" cy="47" r="37" fill="url(#p4fLight)"/><path d="m30 47 14 14 26-29" stroke="white" stroke-width="9" fill="none"/>',
  pending:'<path d="M23 18Q23 40 46 50 23 62 23 83H77Q77 61 54 50 77 38 77 18Z" fill="#ede9fe" stroke="#9063ed" stroke-width="4"/><path d="M33 31h34L50 49ZM30 78l20-19 20 19Z" fill="#a855f7"/><rect x="15" y="10" width="70" height="11" rx="5"/><rect x="15" y="79" width="70" height="11" rx="5"/>',
  users:'<g fill="url(#p4fLight)"><circle cx="24" cy="33" r="13"/><circle cx="76" cy="33" r="13"/><rect x="3" y="49" width="94" height="29" rx="14"/></g><circle cx="50" cy="34" r="18" stroke="#fff" stroke-width="3"/><rect x="22" y="55" width="56" height="34" rx="17" stroke="white" stroke-width="3"/>',
  referral:'<circle cx="27" cy="31" r="14" fill="url(#p4fLight)"/><path d="M8 76V64a19 18 0 0 1 38 0v12Z"/><circle cx="74" cy="31" r="14" fill="url(#p4fLight)"/><path d="M55 76V64a19 18 0 0 1 38 0v12Z"/><path d="M38 45h24m-9-9 9 9-9 9" stroke="#fff" stroke-width="5" fill="none"/>',
  bookmark:'<rect x="14" y="13" width="70" height="77" rx="10"/><rect x="20" y="19" width="59" height="65" rx="5" fill="#f1edff"/><path d="M43 12v51l13-11 13 11V12Z" fill="url(#p4fLight)"/>',
  bell:'<circle cx="50" cy="80" r="11" fill="#7c3aed"/><circle cx="50" cy="18" r="7"/><path d="M14 75Q25 61 25 47a25 25 0 1 1 50 0q0 14 11 28Z"/><path d="M36 46q0-12 10-15" fill="none" stroke="#ffffff" stroke-width="5"/>',
  games:'<path d="M22 26Q9 30 5 70Q7 96 32 69H68Q93 96 95 70Q91 30 78 26Z"/><path d="M20 47h20M30 37v20" stroke="white" stroke-width="6"/><circle cx="67" cy="51" r="6" fill="#ffffff"/><circle cx="79" cy="40" r="6" fill="#a855f7"/>',
  mind:'<path d="M21 23 50 50 82 24M18 78 50 50 81 79" stroke="#8050cf" stroke-width="6"/><circle cx="50" cy="50" r="18"/><g fill="url(#p4fLight)"><circle cx="21" cy="23" r="12"/><circle cx="82" cy="24" r="12"/><circle cx="18" cy="78" r="12"/><circle cx="81" cy="79" r="12"/></g>',
  formula:'<rect x="12" y="11" width="76" height="78" rx="17"/><path d="M68 29H33l20 21-20 21h35" fill="none" stroke="white" stroke-width="8"/>',
  cup:'<path d="M32 27H10Q11 55 37 55M68 27h22Q89 55 63 55" fill="none" stroke="#6d28d9" stroke-width="6"/><path d="M25 17H75Q75 63 55 64V76H45V64Q25 63 25 17Z" fill="#9333ea"/><rect x="27" y="74" width="46" height="14" rx="5"/><path d="M36 26q1 20 7 23" stroke="#ffffff" stroke-width="6" fill="none"/>'
};
for(const [key,shape] of Object.entries(drawings)){
  art[key]='<svg viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="p4fBase" x2=".7" y2="1"><stop stop-color="#9333ea"/><stop offset="1" stop-color="#4b14a8"/></linearGradient><linearGradient id="p4fLight" x2=".5" y2="1"><stop stop-color="#ffffff"/><stop offset="1" stop-color="#7c3aed"/></linearGradient></defs><g stroke-linecap="round" stroke-linejoin="round" fill="url(#p4fBase)">'+shape+'</g></svg>';
}

const sections = {
  notes:2, ppt:3, sim:4, desc:5, worksheets:5, objective:8, mock:6,
  practice:6, flash:7, pyq:10, examples:1, runthrough:3,
  playlearn:'games', games:'games', mind:'mind', gloss:2, formulas:'formula', compexams:'cup'
};
const sectionIconRules=[["activeaccounts","^active accounts$","M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20 M7 12l3 3 7-7"],["pendingteachers","^pending teachers$","M6 3h12M6 21h12M7 3v4l5 5-5 5v4M17 3v4l-5 5 5 5v4"],["registeredschools","^registered schools$","M3 21V8l9-5 9 5v13H3z M7 11h3M14 11h3M10 21v-5h4v5"],["activeschools","^active schools$","M3 20V8l8-5 8 5v5 M3 20h9 M14 17l3 3 5-6"],["pendingschools","^pending schools$","M3 20V8l8-5 8 5v4 M3 20h8 M21 17a4 4 0 1 1-8 0 4 4 0 0 1 8 0 M17 15v2l2 1"],["savedresources","^saved resources$","M4 3h16v18H4z M8 3v10l4-3 4 3V3"],["registeredusers","^registered users$","M4 4h16v16H4z M8 9a2 2 0 1 0 4 0 2 2 0 0 0-4 0 M7 16q3-5 6 0 M15 9h2 M15 13h2"],["myspace","^my space$","M3 11l9-8 9 8v10H3z M9 21v-7h6v7"],["overview","^overview$","M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z"],["progress","^progress$|chapter mastery","M12 3v9h9A9 9 0 1 1 12 3z M15 2v7h7"],["assessment","^assessments?$","M5 4h14v17H5z M9 4V2h6v2 M8 11l2 2 5-5"],["mocktest","mock test","M9 2h6 M12 2v4 M12 10v5l3 2 M21 14a9 9 0 1 1-18 0 9 9 0 0 1 18 0"],["security","security centre|permissions","M12 2l9 4v6q0 6-9 10Q3 18 3 12V6z M8 12l3 3 5-6"],["trial","free trial|trial","M3 5h18v16H3z M7 2v6 M17 2v6 M3 10h18 M12 13v4l3 1"],["revenue","revenue","M3 6h18v14H3z M3 6l14-4v4 M15 11h6v5h-6z"],["createpaper","create paper|question paper","M4 3h12v18H4z M8 8h4 M8 12h3 M12 17l7-7 3 3-7 7-3 1z"],["bookmark","bookmark","M6 3h12v18l-6-4-6 4z"],["notifications","notification","M5 17h14l-2-4V8a5 5 0 0 0-10 0v5z M10 21h4"],["manage","^manage$","M3 3h18v18H3z M7 7h10 M7 12h10 M7 17h10 M10 5v4 M15 10v4 M9 15v4"],["classroom","^classroom$|^classes$","M3 3h18v12H3z M7 21v-3h4v3 M14 21v-3h4v3 M7 7h10"],["studio","ai studio","M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"],["school","^(?:(?:registered|active|pending) )?schools?$","M3 21V9l9-6 9 6v12H3z M9 21v-7h6v7 M7 10h2 M15 10h2"],["assign","assign students|student assignment|allocation","M3 5h8v6H3z M13 13h8v6h-8z M7 11v5h6 M10 13l3 3-3 3"],["users","^(registered )?users$|user management|manage$","M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0 M22 21v-2a4 4 0 0 0-3-4"],["students","^(my )?students$","M2 9l10-5 10 5-10 5z M6 11v6q6 5 12 0v-6"],["teachers","^(my |pending )?teachers$","M4 3h16v18H4z M8 8a2 2 0 1 0 4 0 2 2 0 0 0-4 0 M7 15v-1q3-4 6 0v1 M15 8h3 M15 12h3"],["requests","request","M3 5h18v14H3z M3 5l9 7 9-7 M17 15v6 M14 18h6"],["question","question report|question management|manage questions","M5 3h14v18H5z M9 9a3 3 0 1 1 4 3l-1 2 M12 17h.1"],["health","website health|security centre","M12 2l9 4v6q0 6-9 10Q3 18 3 12V6z M5 12h4l2-4 3 8 2-4h3"],["recent","recent|activity|history","M3 12a9 9 0 1 1 3 7 M3 5v7h7 M12 7v5l4 2"],["doubts","doubt|ask p4f","M3 3h18v14H9l-6 4z M9 8a3 3 0 1 1 4 3l-1 2 M12 15h.1"],["subscription","subscription|trial","M4 7h16v14H4z M4 11h16 M8 3v5 M16 3v5 M8 15h3 M13 15h3"],["payment","payment|billing","M3 5h18v14H3z M3 10h18 M7 15h4"],["invoice","invoice|receipt","M5 3h14v18l-3-2-4 2-4-2-3 2z M8 8h8 M8 12h8 M8 16h4"],["worksheet","worksheet","M5 3h14v18H5z M8 8h2 M12 8h4 M8 12h2 M12 12h4 M8 16h2 M12 16h4"],["notes","notes","M4 3h16v18H4z M8 3v18 M11 8h6 M11 12h6 M11 16h4"],["ppt","ppt|presentation","M3 3h18v13H3z M12 16v5 M8 21h8 M7 12l4-4 3 3 3-5"],["simulation","simulation|laboratory|experiment","M9 3h6 M10 3v7l-6 9q-1 2 2 2h12q3 0 2-2l-6-9V3 M7 16h10"],["games","play & learn|play and learn|games","M7 7h10q3 0 4 4l1 5q0 4-4 2l-3-3H9l-3 3q-4 2-4-2l1-5q1-4 4-4 M6 11h4 M8 9v4 M16 10h.1 M18 13h.1"],["mock","mock test|assessment|practice","M5 4h14v17H5z M9 4V2h6v2 M8 11l2 2 5-5 M8 17h8"],["content","content hub|content manager|saved resources","M3 6h7l2 3h9v11H3z M7 13h10 M7 16h7"],["announcement","announcement|notice","M3 9h5l12-5v16L8 15H3z M6 15l2 6"],["report","report|analytics|performance|results|progress|overview","M3 3v18h18 M7 16v-5 M12 16V7 M17 16V4"],["paper","create paper|question paper|add resource|draft","M5 3h10l4 4v14H5z M14 3v5h5 M8 13h8 M8 17h5"],["library","paper library|library","M3 4h4v16H3z M10 4h4v16h-4z M17 5l4-1 3 15-4 1z"],["profile","profile","M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8 M4 21v-3a8 8 0 0 1 16 0v3"],["settings","settings|integration","M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8 M12 2v3 M12 19v3 M2 12h3 M19 12h3 M5 5l2 2 M17 17l2 2 M5 19l2-2 M17 7l2-2"],["learn","^learn$|learning resources","M3 5h7l2 2 2-2h7v14h-7l-2 2-2-2H3z M12 7v14"]].map(([key,pattern,path])=>({key,pattern:new RegExp(pattern,'i'),path}));function sectionIcon(label){return sectionIconRules.find(x=>x.pattern.test(String(label).trim()))}function sectionSvg(path){const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),id='p4fDepth'+(++serial);svg.setAttribute('viewBox','0 0 32 32');svg.setAttribute('aria-hidden','true');svg.innerHTML='<defs><linearGradient id="'+id+'" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#e9d5ff"/><stop offset=".18" stop-color="#a855f7"/><stop offset=".55" stop-color="#7c3aed"/><stop offset="1" stop-color="#4c1d95"/></linearGradient></defs><g transform="translate(3 2) scale(1.08)" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="'+path+'" transform="translate(0 2)" stroke="#42158b" stroke-width="3.5" opacity=".9"/><path d="'+path+'" stroke="url(#'+id+')" stroke-width="3.5"/><path d="'+path+'" transform="translate(-.35 -.55)" stroke="#f5eaff" stroke-width=".65" opacity=".85"/></g>';return svg}

let serial = 0;
// Reuse the original artwork's gradients, proportions and ground shadow.
const uniqueArt={
'maths4physics':'<path d="M14 32Q35 24 64 38Q93 24 114 32V91Q91 84 64 98Q38 84 14 91Z" fill="url(#p4f0D)" transform="translate(2 3)"/><path d="M14 26Q39 18 64 33Q89 18 114 26V83Q90 77 64 91Q39 77 14 83Z" fill="url(#p4f0V)"/><path d="M19 22Q39 17 64 30Q88 17 109 22V76Q88 71 64 84Q40 71 19 76Z" fill="url(#p4f0W)" stroke="#b99bf3" stroke-width="1.5"/><path d="M64 30V84" stroke="#b794ef" stroke-width="2"/><path d="M28 62L41 39 54 62Z" fill="#ede9fe" stroke="#7c3aed" stroke-width="2.5" stroke-linejoin="round"/><path d="M30 70H53M72 69H98" stroke="#a78bfa" stroke-width="2.5" stroke-linecap="round"/><text x="86" y="56" font-size="22" text-anchor="middle" font-weight="bold" fill="#6d28d9">π</text>',
'ai creations':'<path d="M17 39H48L59 50H110V91Q110 98 103 98H17Q10 98 10 91V46Q10 39 17 39Z" fill="url(#p4f0D)"/><path d="M16 33H47L58 44H108V88H13V39Q13 33 16 33Z" fill="url(#p4f0V)"/><rect x="31" y="14" width="57" height="60" rx="6" fill="#5b21b6" opacity=".17" transform="translate(4 4)"/><path d="M30 13H76L88 25V76H30Z" fill="url(#p4f0W)" stroke="#c4a8f5" stroke-width="1.6" stroke-linejoin="round"/><path d="M76 13V25H88" fill="#ede9fe" stroke="#c4a8f5" stroke-width="1.4" stroke-linejoin="round"/><path d="M40 32H70M40 41H75M40 50H62" stroke="#8b5cf6" stroke-linecap="round" stroke-width="3"/><path d="M14 52H113L106 90Q105 94 100 94H23Q18 94 17 88Z" fill="url(#p4f0V)" stroke="#7c3aed" stroke-width="1.5" stroke-linejoin="round"/><path d="M18 55H108" stroke="#e9d5ff" stroke-width="1.5" stroke-linecap="round" opacity=".9"/><path d="M99 11Q102 22 113 25Q102 28 99 39Q96 28 85 25Q96 22 99 11Z" fill="url(#p4f0V)" stroke="#fff" stroke-width="1.8"/>',
'ai teaching tools':'<path d="M18 45H108V96H23Q18 96 18 91Z" fill="url(#p4f0D)"/><rect x="20" y="35" width="88" height="53" rx="9" fill="url(#p4f0V)"/><path d="M45 35V23Q45 19 49 19H77Q83 19 83 24V35" fill="none" stroke="#7c3aed" stroke-width="7"/><path d="M30 34L33 17 49 22 46 39Z" fill="#ede9fe" stroke="#a78bfa" stroke-width="1.5"/><path d="M75 37L95 10 104 17 85 43" fill="url(#p4f0W)" stroke="#a78bfa" stroke-width="1.6"/><path d="M91 16l8 6M85 24l6 5" stroke="#7c3aed" stroke-width="2"/><rect x="16" y="43" width="92" height="48" rx="9" fill="url(#p4f0W)" stroke="#b794ef" stroke-width="1.8"/><path d="M16 55Q16 44 26 44H98Q108 44 108 55V60H16Z" fill="url(#p4f0V)"/><rect x="54" y="55" width="16" height="12" rx="3" fill="#ede9fe" stroke="#a78bfa"/><path d="M51 76H73" stroke="#c4a8f5" stroke-width="3" stroke-linecap="round"/><path d="M111 17q3 11 13 13-10 3-13 13-3-10-13-13 10-2 13-13Z" fill="url(#p4f0V)"/>',
'smart board':'<path d="M45 83H83L87 98H41Z" fill="url(#p4f0D)"/><rect x="31" y="96" width="66" height="7" rx="3.5" fill="url(#p4f0V)"/><rect x="14" y="19" width="101" height="66" rx="7" fill="url(#p4f0D)" transform="translate(2 4)"/><rect x="12" y="16" width="102" height="66" rx="7" fill="url(#p4f0V)" stroke="#8b5cf6" stroke-width="1.2"/><rect x="18" y="22" width="90" height="53" rx="3" fill="url(#p4f0W)"/><path d="M27 64L42 39L58 64Z" fill="#ede9fe" stroke="#7c3aed" stroke-width="2.4" stroke-linejoin="round"/><path d="M64 35H96M64 44H90M64 53H84" fill="none" stroke="#a78bfa" stroke-width="2.7" stroke-linecap="round"/><path d="M24 24H102" stroke="#fff" stroke-width="1.6" opacity=".9"/><circle cx="62" cy="78.5" r="1.7" fill="#f5edff"/><g transform="rotate(38 99 64)"><rect x="95" y="34" width="9" height="47" rx="3" fill="url(#p4f0V)" stroke="#fff" stroke-width="1.1"/><path d="M95 81L99.5 91L104 81Z" fill="#ddd6fe" stroke="#7c3aed" stroke-width="1"/><path d="M98 88L99.5 91L101 88Z" fill="#4c1d95"/><path d="M97 38V75" stroke="#f5edff" stroke-width="1.3" stroke-linecap="round"/></g>',
'ai teaching assistant':'<path d="M26 36H104Q112 36 112 44V82Q112 90 104 90H69L52 103V90H26Z" fill="url(#p4f0D)"/><path d="M18 25H102Q110 25 110 33V77Q110 85 102 85H68L48 99V85H18Q10 85 10 77V33Q10 25 18 25Z" fill="url(#p4f0W)" stroke="#b99bf3" stroke-width="2"/><circle cx="37" cy="48" r="10" fill="url(#p4f0V)"/><path d="M21 72Q37 50 53 72Z" fill="url(#p4f0V)"/><path d="M63 47H94M63 59H91M63 71H81" stroke="#a78bfa" stroke-width="4" stroke-linecap="round"/><path d="M100 10q3 12 15 15-12 3-15 15-3-12-15-15 12-3 15-15Z" fill="url(#p4f0V)"/>',
'lesson planner':'<rect x="25" y="23" width="84" height="77" rx="8" fill="url(#p4f0D)"/><rect x="21" y="19" width="84" height="76" rx="8" fill="url(#p4f0W)" stroke="#b99bf3" stroke-width="2"/><path d="M21 28Q21 19 30 19H96Q105 19 105 28V40H21Z" fill="url(#p4f0V)"/><path d="M40 12V28M86 12V28" stroke="#6d28d9" stroke-width="7" stroke-linecap="round"/><g fill="#ede9fe"><rect x="32" y="48" width="17" height="15" rx="3"/><rect x="55" y="48" width="17" height="15" rx="3"/><rect x="78" y="48" width="17" height="15" rx="3"/><rect x="32" y="70" width="17" height="15" rx="3"/><rect x="55" y="70" width="17" height="15" rx="3"/></g><rect x="78" y="69" width="18" height="17" rx="4" fill="url(#p4f0V)"/><path d="M82 77l4 4 7-8" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/>',
'notes generator':'<rect x="27" y="19" width="73" height="84" rx="6" fill="url(#p4f0D)"/><rect x="21" y="13" width="73" height="84" rx="6" fill="url(#p4f0W)" stroke="#b99bf3" stroke-width="2"/><path d="M34 15V94" stroke="#ddd0fb" stroke-width="2"/><path d="M17 29H30M17 45H30M17 61H30M17 77H30" stroke="#7c3aed" stroke-width="4" stroke-linecap="round"/><rect x="43" y="26" width="39" height="13" rx="3" fill="url(#p4f0V)"/><path d="M44 49H81M44 59H81M44 69H74M44 79H78" stroke="#a78bfa" stroke-width="3" stroke-linecap="round"/><path d="M100 12q3 12 15 15-12 3-15 15-3-12-15-15 12-3 15-15Z" fill="url(#p4f0V)"/>',
'presentation draft':'<path d="M60 83V99M34 102H94" stroke="#5b21b6" stroke-width="6" stroke-linecap="round"/><rect x="16" y="20" width="100" height="64" rx="6" fill="url(#p4f0D)"/><rect x="12" y="15" width="100" height="64" rx="6" fill="url(#p4f0V)"/><rect x="18" y="21" width="88" height="52" rx="3" fill="url(#p4f0W)"/><rect x="27" y="30" width="33" height="34" rx="4" fill="#ede9fe"/><path d="M32 57L43 42 49 50 53 44 57 57Z" fill="url(#p4f0V)"/><path d="M67 33H96M67 44H94M67 55H88" stroke="#a78bfa" stroke-width="3" stroke-linecap="round"/>',
'simulation plan':'<path d="M45 16H83V28H77V50L107 92Q111 100 100 103H28Q17 101 21 91L51 50V28H45Z" fill="url(#p4f0D)"/><path d="M42 12H80V24H74V48L104 89Q108 97 97 98H27Q16 96 21 88L50 48V24H42Z" fill="url(#p4f0W)" stroke="#a78bfa" stroke-width="2"/><path d="M34 70Q49 63 63 71T91 71L102 89Q105 95 96 95H28Q20 94 24 88Z" fill="url(#p4f0V)"/><circle cx="50" cy="80" r="5" fill="#f5e8ff"/><circle cx="71" cy="85" r="4" fill="#fff"/><circle cx="66" cy="58" r="5" fill="#c4a8f5"/><path d="M42 20H80" stroke="#7c3aed" stroke-width="4" stroke-linecap="round"/><path d="M93 25q3 10 13 13-10 3-13 13-3-10-13-13 10-3 13-13Z" fill="url(#p4f0V)"/>',
'diagram plan':'<rect x="23" y="16" width="87" height="85" rx="7" fill="url(#p4f0D)"/><rect x="18" y="11" width="87" height="85" rx="7" fill="url(#p4f0W)" stroke="#b99bf3" stroke-width="2"/><path d="M28 77L51 36 76 77Z" fill="#ede9fe" stroke="#7c3aed" stroke-width="2.5" stroke-linejoin="round"/><circle cx="79" cy="39" r="12" fill="url(#p4f0V)"/><path d="M52 36H75M74 77H89" stroke="#a78bfa" stroke-width="2" stroke-dasharray="3 3"/><path d="M88 58H97M81 84H97" stroke="#a78bfa" stroke-width="2.8" stroke-linecap="round"/><g transform="rotate(40 99 80)"><rect x="94" y="56" width="10" height="45" rx="3" fill="url(#p4f0V)"/><path d="M94 101L99 111L104 101Z" fill="#ede9fe"/></g>',
'formula generator':'<rect x="17" y="25" width="98" height="72" rx="8" fill="url(#p4f0D)"/><rect x="12" y="19" width="98" height="72" rx="8" fill="url(#p4f0W)" stroke="#b99bf3" stroke-width="2"/><rect x="12" y="19" width="98" height="14" rx="5" fill="url(#p4f0V)"/><text x="61" y="64" text-anchor="middle" font-size="25" font-weight="bold" fill="#6d28d9" font-style="italic">F=ma</text><path d="M37 75H85" stroke="#c4a8f5" stroke-width="3" stroke-linecap="round"/><path d="M106 8q3 12 15 15-12 3-15 15-3-12-15-15 12-3 15-15Z" fill="url(#p4f0V)"/>',
'ai flashcards':'<rect x="22" y="25" width="83" height="63" rx="8" fill="url(#p4f0D)" transform="rotate(12 63 57)"/><rect x="22" y="25" width="83" height="63" rx="8" fill="url(#p4f0V)" transform="rotate(-12 63 57)"/><rect x="17" y="37" width="89" height="57" rx="8" fill="url(#p4f0W)" stroke="#b99bf3" stroke-width="2"/><circle cx="37" cy="61" r="13" fill="#ede9fe"/><text x="37" y="68" text-anchor="middle" font-size="21" font-weight="bold" fill="#7c3aed">?</text><path d="M58 55H94M58 66H89M30 82H92" stroke="#a78bfa" stroke-width="3" stroke-linecap="round"/>',
'ai mind maps':'<path d="M64 54L30 24M64 54L100 24M64 54L28 85M64 54L100 85" stroke="#b794ef" stroke-width="5" stroke-linecap="round"/><rect x="12" y="12" width="35" height="25" rx="8" fill="url(#p4f0W)" stroke="#a78bfa" stroke-width="2"/><rect x="82" y="12" width="35" height="25" rx="8" fill="url(#p4f0W)" stroke="#a78bfa" stroke-width="2"/><rect x="12" y="75" width="35" height="25" rx="8" fill="url(#p4f0W)" stroke="#a78bfa" stroke-width="2"/><rect x="82" y="75" width="35" height="25" rx="8" fill="url(#p4f0W)" stroke="#a78bfa" stroke-width="2"/><rect x="43" y="39" width="43" height="35" rx="10" fill="url(#p4f0D)"/><rect x="42" y="35" width="43" height="35" rx="10" fill="url(#p4f0V)"/><path d="M52 52H75M57 59H70" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M21 25H38M91 25H108M21 88H38M91 88H108" stroke="#a78bfa" stroke-width="3" stroke-linecap="round"/>',
'blueprint generator':'<rect x="20" y="18" width="92" height="82" rx="7" fill="url(#p4f0D)"/><rect x="15" y="13" width="92" height="82" rx="7" fill="url(#p4f0W)" stroke="#b99bf3" stroke-width="2"/><rect x="25" y="24" width="72" height="17" rx="4" fill="url(#p4f0V)"/><path d="M30 32H56M74 32H91" stroke="#fff" stroke-width="3" stroke-linecap="round"/><rect x="25" y="46" width="72" height="39" rx="3" fill="#ede9fe"/><path d="M25 59H97M25 72H97M72 46V85" stroke="#a78bfa" stroke-width="2"/><path d="M33 52H57M33 65H61M33 78H53M79 52H91M79 65H91M79 78H91" stroke="#8b5cf6" stroke-width="2.5" stroke-linecap="round"/>',
'remedial worksheets':'<path d="M28 18H83L99 34V101H28Z" fill="url(#p4f0D)"/><path d="M22 12H78L94 28V95H22Z" fill="url(#p4f0W)" stroke="#b99bf3" stroke-width="2"/><path d="M78 12V28H94Z" fill="#ede9fe" stroke="#b99bf3"/><path d="M34 36H76M34 48H80M34 60H70M34 73H68" stroke="#a78bfa" stroke-width="3" stroke-linecap="round"/><circle cx="90" cy="80" r="23" fill="url(#p4f0V)" stroke="#fff" stroke-width="2"/><path d="M78 81l8 8 15-17" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',
'automatic remarks':'<path d="M22 23H107Q115 23 115 31V82Q115 90 107 90H66L46 104V90H22Z" fill="url(#p4f0D)"/><path d="M16 17H103Q111 17 111 25V77Q111 85 103 85H63L43 99V85H16Q9 85 9 77V25Q9 17 16 17Z" fill="url(#p4f0W)" stroke="#b99bf3" stroke-width="2"/><path d="M25 45H95M25 56H85M25 67H73" stroke="#a78bfa" stroke-width="4" stroke-linecap="round"/><path d="M31 27l4 9 10 1-8 7 2 10-8-5-9 5 2-10-7-7 10-1Z" fill="url(#p4f0V)" transform="translate(58 -10) scale(.85)"/>',
'ai feedback draft':'<path d="M24 15H93V100H24Z" fill="url(#p4f0D)"/><rect x="19" y="10" width="70" height="83" rx="6" fill="url(#p4f0W)" stroke="#b99bf3" stroke-width="2"/><circle cx="34" cy="29" r="5" fill="url(#p4f0V)"/><path d="M46 29H77M30 44H77M30 56H77M30 68H57" stroke="#a78bfa" stroke-width="3" stroke-linecap="round"/><path d="M67 65H111Q117 65 117 72V88Q117 94 111 94H89L79 103V94H67Q61 94 61 88V72Q61 65 67 65Z" fill="url(#p4f0V)"/><path d="M75 81l7 6 14-14" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
'ai control centre':'<rect x="16" y="18" width="99" height="84" rx="10" fill="url(#p4f0D)"/><rect x="12" y="13" width="99" height="84" rx="10" fill="url(#p4f0W)" stroke="#b99bf3" stroke-width="2"/><path d="M27 35H96M27 56H96M27 77H96" stroke="#c4a8f5" stroke-width="6" stroke-linecap="round"/><g fill="url(#p4f0V)" stroke="#fff" stroke-width="1.5"><circle cx="47" cy="35" r="10"/><circle cx="82" cy="56" r="10"/><circle cx="62" cy="77" r="10"/></g>',
'content hub':'<path d="M18 37h39l10 12h43v49H18z" fill="url(#p4f0D)"/><path d="M18 33h39l10 12h43v46H18z" fill="url(#p4f0V)"/><path d="M29 52h69v30H29z" fill="url(#p4f0W)"/><path d="M38 62h50M38 71h35" stroke="#9333ea" stroke-width="3"/>',
'schools':'<path d="M18 48L64 15l46 33v50H18z" fill="url(#p4f0D)"/><path d="M18 43L64 10l46 33v48H18z" fill="url(#p4f0V)"/><path d="M11 45L64 7l53 38" fill="none" stroke="#a855f7" stroke-width="7"/><path d="M28 52h18v18H28zM82 52h18v18H82zM54 65h20v26H54z" fill="url(#p4f0W)"/>',
'assign students':'<rect x="14" y="19" width="43" height="35" rx="7" fill="url(#p4f0V)"/><rect x="71" y="65" width="43" height="35" rx="7" fill="url(#p4f0D)"/><path d="M36 54v28h29" fill="none" stroke="#7c3aed" stroke-width="9"/><path d="M58 70l15 12-15 12" fill="url(#p4f0V)"/><circle cx="35" cy="31" r="7" fill="#fff"/><path d="M23 47q12-17 24 0" fill="#fff"/><path d="M82 82l8 7 13-15" fill="none" stroke="#fff" stroke-width="5"/>',
'question reports':'<path d="M28 100V15" stroke="#5b21b6" stroke-width="8" stroke-linecap="round"/><path d="M32 18Q65 8 102 24L87 45l15 22Q65 52 32 65z" fill="url(#p4f0V)"/><path d="M63 29v15M63 52v2" stroke="#fff" stroke-width="6" stroke-linecap="round"/>',
'subscriptions':'<rect x="13" y="25" width="102" height="72" rx="12" fill="url(#p4f0D)"/><rect x="13" y="20" width="102" height="72" rx="12" fill="url(#p4f0V)"/><circle cx="39" cy="52" r="16" fill="url(#p4f0W)"/><path d="M62 42h38M62 55h28M25 77h72" stroke="#fff" stroke-width="4" stroke-linecap="round"/>',
'payments':'<rect x="17" y="30" width="94" height="67" rx="12" fill="url(#p4f0D)"/><path d="M23 30l70-15 7 15" fill="url(#p4f0W)" stroke="#9333ea"/><rect x="17" y="30" width="94" height="59" rx="10" fill="url(#p4f0V)"/><rect x="78" y="48" width="39" height="24" rx="6" fill="url(#p4f0W)"/><circle cx="89" cy="60" r="4" fill="#6d28d9"/>',
'manage':'<path d="M23 23h82v77H23z" fill="url(#p4f0D)"/><rect x="18" y="17" width="82" height="77" rx="8" fill="url(#p4f0W)"/><path d="M30 36h58M30 55h58M30 74h58" stroke="#9333ea" stroke-width="5"/><g fill="url(#p4f0V)"><circle cx="45" cy="36" r="10"/><circle cx="73" cy="55" r="10"/><circle cx="52" cy="74" r="10"/></g>',
'my space':'<path d="M19 48L64 12l45 36v49H19z" fill="url(#p4f0D)"/><path d="M23 44L64 12l41 32v46H23z" fill="url(#p4f0W)"/><path d="M13 49L64 8l51 41" stroke="url(#p4f0V)" stroke-width="12" fill="none"/><rect x="53" y="57" width="22" height="33" rx="4" fill="url(#p4f0V)"/>',
'active accounts':'<circle cx="64" cy="62" r="43" fill="url(#p4f0D)"/><circle cx="61" cy="57" r="43" fill="url(#p4f0V)"/><path d="M38 57l15 16 30-34" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>',
'pending teachers':'<path d="M35 19h58v12H35zM35 89h58v12H35z" fill="url(#p4f0D)"/><path d="M42 31h44q0 18-22 29 22 11 22 29H42q0-18 22-29-22-11-22-29" fill="url(#p4f0W)" stroke="#7c3aed" stroke-width="3"/><path d="M49 40h30L64 54zM49 83l15-16 15 16z" fill="url(#p4f0V)"/>'
};
uniqueArt.subscription=uniqueArt.subscriptions;
uniqueArt['subscription management']=uniqueArt.payments;
function originalStyleArt(label){const key=String(label).trim().toLowerCase();let body=uniqueArt[key];if(!body&&/^(registered|active|pending) schools$/.test(key)){body=uniqueArt.schools;const mark=key.startsWith('active')?'✓':key.startsWith('pending')?'…':'#';body+='<circle cx="100" cy="85" r="18" fill="url(#p4f0D)" stroke="#fff" stroke-width="2"/><text x="100" y="92" text-anchor="middle" font-size="22" font-weight="bold" fill="#fff">'+mark+'</text>'}if(!body)return null;return art[0].slice(0,art[0].indexOf('<path'))+body+'</svg>'}
function sharedVioletPalette(){
 if(document.getElementById('p4fSharedVioletArt'))return;
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('aria-hidden','true');svg.style.cssText='position:absolute;width:0;height:0;pointer-events:none';
 svg.innerHTML='<defs><filter id="p4fSharedVioletArt" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values=".2126 .7152 .0722 0 0 .2126 .7152 .0722 0 0 .2126 .7152 .0722 0 0 0 0 0 1 0"/><feComponentTransfer><feFuncR type="linear" slope=".68" intercept=".32"/><feFuncG type="linear" slope="1" intercept="0"/><feFuncB type="linear" slope=".18" intercept=".82"/></feComponentTransfer></filter></defs>';document.documentElement.append(svg);
}
const sectionArtwork=new Map();
const canonicalIconName=name=>{const key=String(name).trim().toLowerCase().replace(/\s*\(\d+\)\s*$/,'');return ({'learning resources':'learn','my progress':'progress','my activity':'activity','users':'user management'}[key]||key)};
const customPaths={
 'referrals':'M8 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6 M2 18v-3q0-5 6-5t6 5v3z M16 4h6v6 M15 11l7-7 M18 15v6 M15 18h6',
 'refer & earn':'M8 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6 M2 18v-3q0-5 6-5t6 5v3z M16 4h6v6 M15 11l7-7 M18 15v6 M15 18h6',
 'examples':'M4 3h16v18H4z M7 8h4 M9 6v4 M14 7l4 3 M14 10l4-3 M7 15h5 M7 18h9',
 'objective questions':'M4 3h16v18H4z M7 7a1.5 1.5 0 1 0 3 0 1.5 1.5 0 0 0-3 0 M12 7h5 M7 12a1.5 1.5 0 1 0 3 0 1.5 1.5 0 0 0-3 0 M12 12h5 M7 17h10',
 'descriptive questions':'M4 3h16v18H4z M7 7h10 M7 11h10 M7 15h8 M7 18h5 M16 17l4-4',
 'flash cards':'M6 2h15v14H6z M3 6h15v15H3z M10 8l-4 6h4l-1 5 5-7h-4z',
 'previous year questions':'M3 5h18v16H3z M7 3v4 M17 3v4 M3 10h18 M12 12v4l3 2 M8 13a6 6 0 0 0 10 5',
 'glossary':'M4 3h16v18H4z M7 13l3-7 3 7 M8 11h4 M15 7h2 M15 10h2 M7 17h10',
 'formulae':'M4 3h16v18H4z M7 8h6l-3 4 3 4H7 M15 10h3 M15 14h3',
 'formula sheet':'M4 3h16v18H4z M7 8h6l-3 4 3 4H7 M15 10h3 M15 14h3',
 'chapter runthrough':'M3 4h18v15H3z M10 8l6 4-6 4z M8 22h8',
 'retry':'M20 8a8 8 0 1 0 1 8M20 3v5h-5',
 'retry loading':'M20 8a8 8 0 1 0 1 8M20 3v5h-5',
 'sign out':'M9 4H4v16h5 M14 8l4 4-4 4 M8 12h12',

 'maths4physics':'M3 5q5-2 9 1 4-3 9-1v14q-5-2-9 1-4-3-9-1z M12 6v14 M5 15l3-6 3 6z M15 10h4 M16 10v5 M18 10v5',
 'ai creations':'M4 5h7l2 3h7v12H4z M9 13h6 M9 16h5 M17 2l1 3 3 1-3 1-1 3-1-3-3-1 3-1z',
 'ai teaching tools':'M3 8h18v12H3z M8 8V5h8v3 M3 13h18 M10 13v3h4v-3 M20 2v4 M18 4h4',
 'ai personal tutor':'M4 4h16v13H9l-5 4z M8 10l2 2 5-5 M17 7v5',
 'ai teaching assistant':'M3 4h18v13H3z M7 9h10 M7 13h8 M9 21h6 M12 17v4',
 'lesson planner':'M3 5h18v16H3z M7 3v4 M17 3v4 M3 10h18 M7 14h4 M14 14h3 M7 17h4',
 'notes generator':'M5 3h14v18H5z M8 8h8 M8 12h8 M8 16h5',
 'presentation draft':'M3 4h18v13H3z M12 17v4 M7 21h10 M7 13l4-5 3 3 3-2',
 'simulation plan':'M9 3h6 M10 3v7L4 20h16l-6-10V3 M8 15h8',
 'diagram plan':'M4 4h7v7H4z M13 13h7v7h-7z M7 11v6h6 M14 4h6v6',
 'formula generator':'M5 3h14v18H5z M15 7H9l4 5-4 5h6',
 'ai flashcards':'M3 5h14v13H3z M7 2h14v13 M6 9h8 M6 13h5',
 'ai mind maps':'M12 12 5 5m7 7 7-7m-7 7-7 7m7-7 7 7 M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6 M5 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6 M19 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6 M5 16a3 3 0 1 0 0 6 3 3 0 0 0 0-6 M19 16a3 3 0 1 0 0 6 3 3 0 0 0 0-6',
 'blueprint generator':'M4 3h16v18H4z M8 7h8 M8 11h3 M14 11h2 M8 15h3 M14 15h2 M8 18h8',
 'remedial worksheets':'M5 3h14v18H5z M8 7h8 M8 12l2 2 5-5 M8 17h8',
 'automatic remarks':'M3 4h18v13H9l-6 4z M7 9h10 M7 13h6',
 'ai feedback draft':'M3 4h18v13H9l-6 4z M8 10l3 3 6-6',
 'smart board':'M3 4h18v13H3z M7 21h10 M12 17v4 M7 13l3-4 3 3 4-5'
};
function drawSectionIcon(target,label,template){
 const key=canonicalIconName(label),staticArt=template||sectionArtwork.get(key);
 if(staticArt){sectionArtwork.set(key,staticArt);target.innerHTML=staticArt.replaceAll('p4f','homeIcon'+(++serial)+'_');return;}
 const custom=originalStyleArt(key),shared=window.P4FUI;
 // Dedicated existing AI artwork is already drawn from the bottom-tab art.
 // Prefer the new polished illustrations for all ordinary subsection cards.
 if(custom&&(/^(ai |.* generator$|.* plan$|.* draft$|.* remarks$|remedial worksheets$)/.test(key)||!shared?.artKind?.(label))){
  target.innerHTML=custom.replaceAll('p4f','homeIcon'+(++serial)+'_');return;
 }
 if(shared){target.replaceChildren(shared.icon(label,customPaths[key]||sectionIcon(key)?.path));return;}
 if(custom){target.innerHTML=custom.replaceAll('p4f','homeIcon'+(++serial)+'_');return;}
 target.replaceChildren(sectionSvg(customPaths[key]||sectionIcon(key)?.path||'M4 4h16v16H4z'));
}
function button(label, icon, action, staticTab=false) {
  sharedVioletPalette();
  const el = document.createElement('button');
  el.type = 'button';
  const image = document.createElement('span');
  image.setAttribute('aria-hidden','true');
  const artwork=staticTab&&icon==='✦'?'<svg viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="p4fSpark" x2="1" y2="1"><stop stop-color="#ffffff"/><stop offset=".35" stop-color="#7134c6"/><stop offset="1" stop-color="#3b0764"/></linearGradient></defs><path d="M50 9Q56 43 91 50Q56 57 50 91Q43 57 9 50Q43 43 50 9Z" transform="translate(2 4)" fill="#3b0764"/><path d="M50 9Q56 43 91 50Q56 57 50 91Q43 57 9 50Q43 43 50 9Z" fill="url(#p4fSpark)" stroke="#ffffff" stroke-width="2"/></svg>':(staticTab?(originalStyleArt(label)||art[icon]):null);
  drawSectionIcon(image,label,typeof artwork==='string'?artwork:null);
  const title = document.createElement('span');
  title.textContent = label;
  el.append(image,title);
  el.onclick = action;
  return el;
}
function go(hash) {
   if(home.querySelector('.p4fc-shell[data-exam-active="1"]')&&!confirm('Leave this assessment? This unfinished attempt will not be saved.'))return;
   subsection=null;
  if(['settings','profileSummary','adminProfile'].includes(hash))hash='accountProfile';
  closeRightDrawer();
  try{window.p4fTools?.capture();}catch(e){console.warn('Activity capture skipped during navigation',e);}
  window.scrollTo(0,0);
  panel.hidden = true;
  dash.style.display = '';
  if (location.hash !== '#'+hash){history.pushState(null,'','#'+hash);void window.P4FAccountActivity?.section(hash);}
  render();
}
const tabs = [
  ['Learn',0,'learn'], ['Assessments',6,'assessments'], [admin||teacher?'AI Studio':'Doubts',admin||teacher?'✦':'doubts',admin||teacher?'aiStudio':'doubts'], ['Progress',9,'overview'],
  [admin?'Manage':teacher?'Classroom':'My Space',admin?'users':teacher?'teacher':'bookmark','space']
];
if(!admin&&!teacher){tabs.splice(2,1);tabs[2][0]='My Progress';bar.style.gridTemplateColumns='repeat(4,minmax(0,1fr))';}
for (const [label,icon,id] of tabs) bar.append(button(label,icon,()=>go(id),true));
const rightDrawer=byId('workspaceNav');
if(rightDrawer){
 for(const a of rightDrawer.querySelectorAll('nav a,.profileHeading')){
  const name=a.textContent.trim().replace(/^⚙\s*/,'');if(!name)continue;
  const wrap=a.querySelector('.p4f-vicon')||document.createElement('span');wrap.className='p4f-vicon p4f-drawer-art';wrap.setAttribute('aria-hidden','true');drawSectionIcon(wrap,name);
  if(!wrap.parentNode){const old=a.querySelector('span[aria-hidden=true]');if(old)old.replaceWith(wrap);else a.prepend(wrap)}
 }
}

function openSimulations(){
 closeRightDrawer();
 try{window.p4fTools?.capture();}catch{}
 const q=new URLSearchParams({from:admin?'admin':teacher?'teacher':'student',returnPath:location.pathname+'#learn'});
 try{if(typeof CUR!=='undefined'&&CUR.grade&&CUR.slug&&typeof parseGradeId==='function'){const [board,grade]=parseGradeId(CUR.grade);q.set('board',board);q.set('grade',grade);q.set('chapter',CUR.slug)}}catch{}
 location.assign('/Simulations/?'+q);
}
function openSmartBoard(){
 if(!(admin||teacher)||dash.hidden)return;
 closeRightDrawer();
 try{window.p4fTools?.capture();}catch{}
 location.assign('smart-board.html?from='+(admin?'admin':'teacher'));
}


function closeRightDrawer(){document.documentElement.classList.remove('p4f-dashboard-open');const shade=byId('p4fDashboardShade');if(shade)shade.hidden=true;byId('p4fDashboardToggle')?.setAttribute('aria-expanded','false');}
rightDrawer?.addEventListener('click',event=>{
 const link=event.target.closest('a[href^="#"]');
 if(!link||!rightDrawer.contains(link)||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
 const id=link.hash.slice(1);if(!id)return;
 event.preventDefault();event.stopImmediatePropagation();
 go(id==='notificationsPanel'?'news':['profileSummary','adminProfile','settings'].includes(id)?'accountProfile':id);
},true);


function group(title,parent=home) {
  const grid = document.createElement('div');
  grid.className = 'homeGrid';
  if(title){const heading=document.createElement('h2');heading.textContent=title;parent.append(heading);}
  parent.append(grid);
  return grid;
}
function snapshot(items){
 const strip=document.createElement('div');strip.className='progressStrip';
 for(const [label,value,path] of items){
  const card=document.createElement('div'),number=document.createElement('strong'),caption=document.createElement('small');
  number.textContent=value;caption.textContent=label;
  card.append(P4FUI.icon(label,path),number,caption);strip.append(card);
 }
 home.append(strip);return strip;
}
function overview(){
 const read=id=>byId(id)?.textContent||'—';
 const strip=snapshot([
  ['Students',read('studentMetric'),'M2 8l10-5 10 5-10 5z M6 11v6l6 3 6-3v-6 M22 8v7'],
  ['Teachers',read('teacherMetric'),'M10 4h11v12H11 M14 8h4 M5 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M2 21v-4q0-4 4-4t4 4v4'],
  ['Schools','…','M2 9l10-6 10 6H2 M5 10v9 M10 10v9 M15 10v9 M20 10v9 M2 21h20']
 ]);
 window.p4fSchoolMetrics?.().then(values=>strip.lastChild.querySelector('strong').textContent=values[0]).catch(()=>strip.lastChild.querySelector('strong').textContent='—');
 group('Account activity').append(button('Users','users',()=>go('activity')),button('Pending teachers ('+read('pendingCount')+')','pending',()=>byId('pendingCount').closest('.stat').click()),
 button('Schools','users',()=>{home.replaceChildren();openSubsection('Schools',render);window.p4fSchools(home)}),
 button('Saved resources ('+read('resourceCount')+')',2,()=>go('resourcePanel')));
}
function manageTools() {
 const accounts=group('Accounts & access');
 accounts.append(button('Subscription Management','users',()=>{
  home.replaceChildren();openSubsection('Subscription Management',render);window.p4fTools.manageSubscriptions(home);
 }),button('Schools','users',()=>{home.replaceChildren();openSubsection('Schools',()=>render());window.p4fSchools?.(home)}),button('Users','users',()=>go('activity')),button('Assign Students','users',()=>window.p4fTools?.openAssignments()),button('User Requests',7,()=>go('requestsPanel')));
 const content=group('Content & communication');
 for(const [label,id,icon] of [['Content Hub','resourcePanel',2],['Bookmarks','bookmarksPanel','bookmark'],['Question Reports','reportsPanel',5]])content.append(button(label,icon,()=>go(id)));
}
function progress() {
  if (admin) {overview();return;}
  if (teacher) {
    snapshot([
      ['Resources',byId('totalMetric').textContent,'M3 5h7l3 3h8v12H3z M3 11h18'],
      ['Chapters',byId('chapterMetric').textContent,'M3 4h6l3 2 3-2h6v15h-6l-3 2-3-2H3z M12 6v15'],
      ['Drafts',byId('extraMetric').textContent,'M5 3h10l4 4v5 M5 3v18h6 M13 18l7-7 2 2-7 7-3 1z']
    ]);
    group('Class activity').append(button('Student history',9,()=>go('activity')),
     button('Doubts inbox','doubts',()=>go('staffDoubts')),button('My resources',2,()=>go('resourcePanel')),
     button('Manage questions',8,()=>go('questionManagement')));
  } else {
    window.p4fTools?.studentProgress(home);
  }
}

// Keep each numbered row intact when its levels open below it.
function worksheetMatrix(tree) {
  const list = document.createElement('div');
  list.className = 'homeList';
  function choices(parent, group) {
    const row = document.createElement('div');
    row.className = 'sheetMatrix';
    const levels = document.createElement('div');
    levels.className = 'sheetLevels';
    parent.append(row,levels);
    let selected;
    for (const item of group.children) {
      if (item.tagName==='SUMMARY') continue;
      const direct = item.tagName==='BUTTON';
      const name = (direct ? item : item.querySelector('summary'))?.textContent.trim();
      if (!name) continue;
      const number = name.match(/^(?:worksheet|ws)\s*[-–.:#]?\s*(\d+)$/i);
      const tile = document.createElement('button');
      tile.type = 'button';
      tile.textContent = number ? 'WS-'+number[1] : name;
      if (!number) tile.className = 'namedSheet';
      if (direct) {
        tile.onclick = ()=>item.click();
        tile.classList.toggle('active',item.classList.contains('active'));
      } else {
        tile.setAttribute('aria-expanded','false');
        tile.onclick = ()=>{
          levels.replaceChildren();
          selected?.setAttribute('aria-expanded','false');
          if (selected===tile) { selected=null; return; }
          selected=tile;
          tile.setAttribute('aria-expanded','true');
          const label=document.createElement('strong');
          label.textContent=tile.textContent;
          levels.append(label);
          choices(levels,item);
        };
        if (item.open) tile.onclick();
      }
      row.append(tile);
    }
  }
  const groups = [...tree.children].filter(el=>el.tagName==='DETAILS' &&
    (el.querySelector('details') || [...el.querySelectorAll('button')].some(b=>/^(ws|worksheet)\s*[-–.:#]?\s*\d/i.test(b.textContent.trim()))));
  if (!groups.length) choices(list,tree);
  else {
    for (const group of groups) {
      const section=document.createElement('section');
      const heading=document.createElement('strong');
      heading.textContent=group.querySelector('summary').textContent;
      section.append(heading);
      choices(section,group);
      list.append(section);
    }
    const remaining=[...tree.children].filter(el=>!groups.includes(el));
    if (remaining.length) choices(list,{children:remaining});
  }
  if (!tree.querySelector('button')) {
    list.setAttribute('role','status');
    list.textContent=tree.dataset.loading ? 'Loading worksheets…' : 'No worksheets available for this chapter.';
  }
  return list;
}
// Pre-board review belongs only to the authorised CBSE Class 10 curriculum.
function preboardEligible(){
 const board=menu.querySelector('select[data-control="p4fBoardSelect"]'),grade=menu.querySelector('select[data-control="p4fClassSelect"]');
 return board?.value==='cbse-board'&&grade?.value==='cbse-g10';
}
// Match the PYQ reader's fixed workspace without introducing page-wide scroll.
const preboardStyle=document.createElement('style');
preboardStyle.textContent=`html.p4f-preboard-fit,html.p4f-preboard-fit body{overflow:hidden!important}
html body #roleHome.preboardFit:not([hidden]){position:fixed!important;inset:var(--preboard-top,56px) 0 var(--preboard-bottom,60px) 0!important;display:block!important;width:auto!important;max-width:none!important;height:auto!important;min-height:0!important;max-height:none!important;padding:0!important;margin:0!important;overflow:hidden!important;background:transparent!important;z-index:1}
html body #roleHome.preboardFit iframe[data-preboard-review]{width:100%!important;height:100%!important;display:block!important;min-height:0!important;border:0!important;border-radius:0!important;margin:0!important}`;
document.head.append(preboardStyle);
function resizePreboard(){
 const frame=home.querySelector('iframe[data-preboard-review]');if(!frame||home.hidden)return;
 const header=document.querySelector('body>header'),top=Math.max(0,Math.ceil(header?.getBoundingClientRect().bottom||0)),barTop=bar.getBoundingClientRect().top;
 const bottom=barTop>top?Math.max(0,Math.ceil(window.innerHeight-barTop)):0;
 home.style.setProperty('--preboard-top',top+'px');home.style.setProperty('--preboard-bottom',bottom+'px');
}
window.addEventListener('resize',resizePreboard);
window.visualViewport?.addEventListener('resize',resizePreboard);
function preboardReview(){
 const scope=window.p4fTools?.reviewScope?.();
 if(!preboardEligible()||!scope){
   const message=document.createElement('p');
   message.textContent=!menu.querySelector('select[data-control="p4fClassSelect"]')||!scope?'Loading your curriculum…':'Select CBSE Class 10 in Assessments to open this review.';
   message.setAttribute('role','status');home.append(message,button('Back to Assessments',6,()=>go('assessments')));return;
 }
 const frame=document.createElement('iframe');
 frame.title='Pre-Board I Physics – interactive review';frame.dataset.preboardReview='1';frame.dataset.reviewScope=scope;
 frame.src='/preboard-review.html?v=20261231.4';
 frame.style.cssText='display:block;width:100%;height:100%;min-height:0;border:0;border-radius:0;background:transparent';
 frame.referrerPolicy='same-origin';
 home.append(frame);requestAnimationFrame(resizePreboard);
}
function openChallenge(mode,label,parent=home){
 const tools=window.p4fTools,scope=tools?.reviewScope?.();if(!scope||!preboardEligible()||(!admin&&window.P4FMembership?.locked)){window.P4FUI.alert('Select CBSE Class 10 and sign in to use this assessment.');return;}
 parent.replaceChildren();openSubsection(label,()=>{subsection=null;render()});
 window.P4FChallenges.assessment(parent,{mode,preview:admin||teacher,history:tools.challengeHistory?.()||[],onSave:r=>tools.saveChallenge?.(scope,r),back:()=>{subsection=null;render()}});
}
function learn(assessing,parent=home,subtabs=false) {
  const controls=[...menu.querySelectorAll(':scope > select')];
  if(controls.length){
    const filters=document.createElement('div');filters.className='p4fAcademicFilters'+(admin?' p4fAdminAcademicFilters':'');
    const board=controls.find(x=>x.dataset.control==='p4fBoardSelect');
    const grade=controls.find(x=>x.dataset.control==='p4fClassSelect');
    const chapter=controls.find(x=>x.dataset.control==='p4fChapterSelect');
    function change(source,value){if(source.disabled||source.value===value)return;source.value=value;source.dispatchEvent(new Event('change',{bubbles:true}));}
    if(board){const tabs=document.createElement('div');tabs.className='p4fBoardTabs';tabs.setAttribute('role','group');tabs.setAttribute('aria-label','Board');for(const opt of board.options){if(opt.hidden||opt.disabled||!opt.value)continue;const b=document.createElement('button');b.type='button';b.textContent=opt.textContent.trim();b.disabled=board.disabled;b.setAttribute('aria-pressed',String(opt.value===board.value));b.onclick=()=>change(board,opt.value);tabs.append(b)}const count=Math.max(1,tabs.children.length);tabs.dataset.count=String(count);tabs.style.setProperty('--p4f-board-columns',String(count));filters.append(tabs)}
    const row=document.createElement('div');row.className='p4fCleanAcademicRow';
    for(const [source,label] of [[grade,'Grade'],[chapter,'Chapter']]){
      if(!source)continue;
      const field=document.createElement('label');field.className='p4fCleanAcademicField '+(label==='Grade'?'grade':'chapter');
      const caption=document.createElement('span');caption.textContent=label;field.append(caption);
      const select=source.cloneNode(true);select.removeAttribute('id');if(label==='Grade')for(const opt of select.options){opt.textContent=opt.textContent.replace(/^(?:Class|Grade)\s*[-:]?\s*(\d+)\s*$/i,'$1')}select.value=source.value;select.disabled=source.disabled||(label==='Grade'&&!admin&&!teacher);select.setAttribute('aria-label',label);select.onchange=()=>change(source,select.value);field.append(select);row.append(field);
    }
    filters.append(row);
    parent.append(filters);
  }
  const grid = group('',parent);
  if(!assessing)grid.append(button('Simulations',4,openSimulations));
  for (const src of menu.querySelectorAll(':scope > button[data-section]')) {
    const key = src.dataset.section.replace(/^btn-(iit-)?/,'');
    const mock = ['mock','practice'].includes(key) || /mock test/i.test(src.textContent);
    if (mock !== assessing) continue;
    const tile = button(mock?'Mock Tests':key==='worksheets'?'Worksheets':key==='sim'?'Chapter Simulations':src.textContent.trim(),sections[key]??2,()=>src.click());
    tile.disabled = !mock && src.disabled;
    if(mock&&src.disabled)tile.onclick=()=>emptyMocks();
    tile.dataset.resource=key;
    if (key==='worksheets') {
      tile.className = 'homeSheets';
      const tree = src.nextElementSibling;
      const open = !!tree && !tree.matches('button,select');
      tile.setAttribute('aria-expanded',String(open));
      tile.onclick = ()=>{
        if (open) {
          const list = tile.nextElementSibling;
          list.hidden = !list.hidden;
          tile.setAttribute('aria-expanded',String(!list.hidden));
        } else src.click();
      };
      grid.append(tile);
      if (open) {
        const matrix=worksheetMatrix(tree);
        if (!tree.dataset.loading && !tree.querySelector('button')) matrix.append(button('Retry', '↻',()=>src.click()));
        grid.append(matrix);
      }
    } else grid.append(tile);
  }
  if(!assessing)grid.append(button('Downloads','download',()=>{if(!window.P4FDownloads){location.href='/downloads';return;}parent.replaceChildren();openSubsection('Downloads',()=>render());window.P4FDownloads.render(parent);}));
  function emptyMocks(){parent.replaceChildren();const status=document.createElement('p');status.setAttribute('role','status');status.textContent='No mock tests available for this chapter yet.';parent.append(status);openSubsection('Mock Tests',()=>render());}
  if(assessing&&!grid.children.length)grid.append(button('Mock Tests',6,emptyMocks));
   if(assessing&&preboardEligible())grid.prepend(button('Pre-Board I Review',8,()=>go('preboardReview')));
   if(assessing&&preboardEligible()&&window.P4FChallenges){
     for(const [mode,label,icon] of [['custom','My Challenge','formula'],['quick','Quick 5',6],['daily','Daily Challenge','cup'],['numerical','Numerical Warrior','formula'],['smart','Smart Test','mind'],['comeback','Comeback Test',8],['experiment','Experiment Test',4],['league','League Practice','cup']])grid.append(button(label,icon,()=>openChallenge(mode,label,parent)));
   }
  if (!grid.children.length) {
    const status = document.createElement('p');
    status.setAttribute('role','status');
    status.textContent = menu.querySelector('select') ? (assessing ? 'No mock tests listed for this selection. Try another chapter.' : 'Select a chapter to see its resources.') : menu.textContent.replace('Retry loading','').trim() || 'Loading curriculum…';
    parent.append(status);
    const retry = menu.querySelector('button:not([data-section])');
    if (retry) parent.append(button('Retry loading','↻',()=>retry.click()));
  }
}

// Keep the same studio instance mounted across its two views.

const nextModules={
 student:[['Maths4Physics','Explore interactive maths simulations and games.'],['AI Studio','Personalised academic help.'],['Mistake Book','Review incorrect answers and retry.','guided-practice.html'],['Smart Practice','Adaptive practice from weak concepts.'],['Ask P4F','Guided, age-appropriate doubt support.'],['Daily Challenge','Daily concept questions.'],['Formula Book','Chapter-wise formulas.'],['Chapter Mastery','Topic-level learning progress.'],['Learning Streaks','Consistent practice tracking.'],['Virtual Laboratory','Interactive experiments.','teaching-toolkit.html'],['Smart Revision','Spaced revision recommendations.'],['Voice Learning','Accessible spoken explanations.'],['Physics4Fun Shorts','Short animated lessons.'],['Offline Learning','Downloadable learning packs.'],['Smart Search','Search all learning resources.'],['Public Tools','Physics and mathematics calculators.','teaching-toolkit.html']],
 teacher:[['Maths4Physics','Demonstrate maths and review assigned student progress.'],['AI Student Insights','Analyse assigned students only.'],['Remedial Worksheets','Practice based on learning gaps.'],['Lesson Planner','Daily and weekly teaching plans.'],['Student Comparison','Compare assigned student progress.'],['Question Difficulty Analysis','Identify challenging questions.'],['Automatic Remarks','Draft teacher-reviewed feedback.'],['Assignment Manager','Assign learning and assessments.'],['AI Teaching Assistant','Concept explanations and teaching ideas.'],['Student Activity History','Review assigned student activity.'],['IFP Teaching Mode','Full-screen interactive teaching.'],['What If? Experiments','Interactive physics and maths.','teaching-toolkit.html']],
 admin:[['Maths4Physics','Preview maths games and monitor student learning.'],['Announcements','Publish notices and updates.'],['User Management','Manage student and teacher accounts.'],['Assign Students','Teacher–student mapping.'],['Activity Monitor','Website usage and activity.'],['AI Control Centre','Provider settings, limits and usage.'],['School Analytics','School-wide learning performance.'],['Content Manager','Manage learning resources.'],['Security Centre','Access controls and audit logs.'],['Multi-AI Engine','Secure model routing and provider configuration.']],
 create:[['Multiple Sets','Generate equivalent assessment versions.'],['Scan to Worksheet','Convert photographed questions into editable papers.'],['Remedial Paper','Target specific learning gaps.'],['Blueprint Generator','Design question and marks distribution.']],
 library:[['Question Bank','Organise reusable questions.'],['Shared Papers','Share papers with authorised teachers.'],['Published Tests','Manage published assessments.']],
 toolkit:[['Simulation Plan','Draft an interactive experiment plan.'],['Presentation Draft','Draft slide-by-slide classroom content.'],['Notes Generator','Create structured chapter notes.'],['Lesson Planner','Plan lessons and activities.'],['Equation Editor','Compose mathematical notation.'],['Diagram Plan','Draft labels and diagram instructions.'],['Formula Generator','Prepare formula summaries.'],['IFP Teaching Mode','Full-screen classroom teaching.'],['What If? Experiments','Vectors, motion, waves and geometry.','teaching-toolkit.html']]
};
nextModules.student.push(
 ['AI Personal Tutor','Personalized academic explanations.'],['Flashcards','Spaced recall practice.'],['My Notebook','Private notes on this device.'],
 ['Study Planner','Organize learning tasks.'],['My Knowledge Map','Mastery from submitted mocks.'],['3D Knowledge Library','Rotate a 3D geometry model.'],
 ['Live Classroom','Join your assigned teacher’s quiz.'],['Parent Report','Download your own academic report.'],['Subscription','View plans and trial.']);
nextModules.admin.push(['Live Classroom','Host a roster-restricted poll.']);
nextModules.teacher.push(['Live Classroom','Run a live poll.'],['Subscription','View plans and trial.'],['AI Feedback Draft','Draft feedback with teacher review.']);
nextModules.toolkit.push(['AI Flashcards','Create revision flashcards.'],['AI Mind Maps','Draft concept hierarchy as text.'],['AI Feedback Draft','Draft academic feedback.'],['Live Classroom','Run a live classroom poll.']);
const aiCatalog=[
 ['Learning support',[['AI Personal Tutor','Guided curriculum help'],['AI Creations','Saved AI responses']]],
 ['Planning',[['AI Teaching Assistant','Concepts & teaching ideas'],['Lesson Planner','Daily & weekly lessons']]],
 ['Materials',[['Notes Generator','Chapter notes'],['Presentation Draft','Slide-by-slide content'],['Simulation Plan','Interactive experiment ideas'],['Diagram Plan','Diagrams & labels'],['Formula Generator','Formula summaries'],['AI Flashcards','Quick recall cards'],['AI Mind Maps','Concept hierarchies']]],
 ['Assessment',[['Blueprint Generator','Marks & question distribution'],['Remedial Worksheets','Target learning gaps']]],
 ['Feedback',[['Automatic Remarks','Teacher-reviewed remarks'],['AI Feedback Draft','Academic feedback']]],
 ['Management',[['AI Control Centre','AI settings & request usage']]]
];
const aiNames=new Set([...aiCatalog.flatMap(([,tools])=>tools.map(([n])=>n)),'Ask P4F','AI Student Insights','Multi-AI Engine']);
function showAiTools(back=()=>render(),state={category:'All',query:''}){
 const student=!admin&&!teacher;
 home.replaceChildren();home.classList.remove('studioHome');
 openSubsection(student?'AI Studio':'AI Teaching Tools',back);
 const catalog=aiCatalog.filter(([category])=>student?category==='Learning support':category!=='Learning support'&&(admin||category!=='Management'))
  .map(([category,list])=>[category,list.filter(([name])=>window.P4FNext?.has(name))]).filter(([,list])=>list.length);
 const workspace=document.createElement('div');workspace.className='p4f-ai-catalog'+(student?' p4f-ai-student':'');home.append(workspace);
 const content=document.createElement('div');content.className='p4f-ai-catalog-content';
 let search,clear,filters;
 const categories=['All',...catalog.map(([name])=>name)];
 if(!categories.includes(state.category))state.category='All';
 if(!student){
  const controls=document.createElement('div');controls.className='p4f-ai-controls';
  const searchBox=document.createElement('div');searchBox.className='p4f-ai-search';
  searchBox.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 21l-5-5M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14Z"/></svg>';
  search=document.createElement('input');search.type='search';search.placeholder='Find a teaching tool';search.setAttribute('aria-label','Find a teaching tool');search.value=state.query;
  clear=document.createElement('button');clear.type='button';clear.className='p4f-ai-clear';clear.setAttribute('aria-label','Clear search');clear.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>';
  clear.onclick=()=>{state.query='';search.value='';renderCatalog();search.focus()};search.oninput=()=>{state.query=search.value;renderCatalog()};
  searchBox.append(search,clear);controls.append(searchBox);
  filters=document.createElement('div');filters.className='p4f-ai-filters';filters.setAttribute('role','group');filters.setAttribute('aria-label','Tool category');
  for(const category of categories){
   const b=document.createElement('button');b.type='button';b.textContent=category==='Management'?'Manage':category;b.dataset.category=category;b.onclick=()=>{state.category=category;renderCatalog()};filters.append(b)
  }
  controls.append(filters);workspace.append(controls);
 }
 workspace.append(content);
 function renderCatalog(){
  const query=state.query.trim().toLowerCase();
  if(clear)clear.hidden=!search.value;
  if(filters)for(const button of filters.children)button.setAttribute('aria-pressed',String(button.dataset.category===state.category));
  content.replaceChildren();
  let count=0;
  for(const [category,tools] of catalog){
   if(state.category!=='All'&&category!==state.category)continue;
   const available=tools.filter(([name,description])=>!query||(name+' '+description+' '+category).toLowerCase().includes(query));
   if(!available.length)continue;
   count+=available.length;
   const section=document.createElement('section');section.className='p4f-ai-group';
   if(!student&&state.category==='All'){const h=document.createElement('h3');h.textContent=category;section.append(h)}
   const grid=document.createElement('div');grid.className='p4f-ai-grid';section.append(grid);
   for(const [name,description] of available){
    const b=document.createElement('button');b.type='button';b.className='p4f-ai-card';
    const art=document.createElement('span');art.className='p4f-ai-art';art.setAttribute('aria-hidden','true');drawSectionIcon(art,name);b.append(art);
    const info=document.createElement('span'),label=document.createElement('strong'),small=document.createElement('small');info.className='p4f-ai-info';label.textContent=name;small.textContent=description;info.append(label,small);b.append(info);
    b.onclick=()=>{if(!window.p4fTools?.nextFeature(home,name,()=>showAiTools(back,state)))window.P4FUI.alert('Account tools are loading. Try again shortly.')};grid.append(b)
   }
   content.append(section)
  }
  if(!count){const empty=document.createElement('div');empty.className='p4f-ai-empty';empty.setAttribute('role','status');empty.textContent=catalog.length?'No matching teaching tools.':'Teaching tools are loading. Refresh and try again.';content.append(empty)}
 }
 renderCatalog();window.scrollTo(0,0);
}
function nextLevel(parent,key,routeFilter){
 const section=document.createElement('section');section.className='p4f-next-level';
 const h=document.createElement('h2');h.textContent=['create','library','toolkit'].includes(key)?'More tools':({student:'Learning tools',teacher:'Teaching tools',admin:'Management tools'}[key]);section.append(h);
 const grid=document.createElement('div');grid.className='p4f-next-grid';section.append(grid);
 const status=document.createElement('p');status.className='p4f-next-status';status.setAttribute('role','status');status.hidden=true;
 const placements={student:{learn:['Maths4Physics','AI Studio','Formula Book','Virtual Laboratory','Smart Revision','Voice Learning','Physics4Fun Shorts','Offline Learning','Smart Search','Public Tools'],assessments:['Mistake Book','Smart Practice','Daily Challenge'],doubts:['Ask P4F'],overview:['Chapter Mastery','Learning Streaks']},teacher:{overview:['AI Student Insights','Student Comparison','Question Difficulty Analysis','Student Activity History'],space:['Lesson Planner','Automatic Remarks','Assignment Manager','AI Teaching Assistant'],assessments:['Remedial Worksheets'],learn:['Maths4Physics','IFP Teaching Mode','What If? Experiments']},admin:{learn:['Maths4Physics'],overview:['School Analytics','Activity Monitor'],space:['Announcements','User Management','Assign Students','AI Control Centre','Content Manager','Security Centre','Multi-AI Engine']}};
 Object.assign(placements.student,{learn:[...placements.student.learn,'Flashcards','3D Knowledge Library'],assessments:[...placements.student.assessments,'Live Classroom'],doubts:['AI Personal Tutor'],overview:['Daily Challenge','My Knowledge Map','Study Planner'],space:['AI Personal Tutor','My Notebook','Study Planner','Parent Report','Subscription','Live Classroom']});
 placements.teacher.space.push('Live Classroom','Subscription','AI Feedback Draft');placements.admin.space.push('Live Classroom');
 const modules=(routeFilter?nextModules[key].filter(x=>placements[key]?.[routeFilter]?.includes(x[0])):nextModules[key]).filter(x=>!aiNames.has(x[0])).filter(x=>key!=='admin'||!['User Management','Assign Students','Content Manager','Activity Monitor','Announcements'].includes(x[0]));if(!modules.length)return;
 function tile(item,index,target){const [name,desc,url]=item;
  const existing=key==='admin'?({'Announcements':'news','User Management':'userPanel','Assign Students':'studentAssignments','Activity Monitor':'activity','Content Manager':'resourcePanel'}[name]):key==='teacher'?({'Student Activity History':'activity','IFP Teaching Mode':'learn'}[name]):null;
  const feature=window.P4FNext?.has(name); const ready=Boolean(feature||url||existing||name==='AI Studio');if(!ready)return;
  const b=document.createElement('button');b.type='button';b.className='p4f-next-tile';b.title=desc;
  const icon=document.createElement('span');icon.className='p4f-next-icon';icon.setAttribute('aria-hidden','true');drawSectionIcon(icon,name);
  const label=document.createElement('strong');label.textContent=name;
  const info=document.createElement('span');info.className='p4f-next-info';info.append(label);
  b.append(icon,info);b.onclick=()=>{if(name==='AI Studio'){showAiTools();return}if(feature){if(!window.p4fTools?.nextFeature(home,name)){status.hidden=false;status.textContent='Account tools are loading. Try again shortly.'}return}if(existing){if(existing==='studentAssignments')window.p4fTools?.openAssignments();else go(existing);return}if(url){location.href=url;return}status.hidden=false;status.textContent=name+' — '+desc+' Not connected yet.';};target.append(b);
 }
 modules.forEach((x,i)=>tile(x,i,grid));
 if(grid.children.length){section.append(status);parent.append(section);}
}
const nextStyle=document.createElement('style');nextStyle.textContent=`
#roleHome .p4f-next-level{margin:8px 0;padding:8px;border:1px solid var(--rim);border-radius:14px;background:var(--paper);order:3}
#roleHome .p4f-next-level h2{font-size:14px;margin:0 0 7px;color:var(--ink)}
#roleHome .p4f-next-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}
#roleHome .p4f-next-grid[hidden]{display:none}
html body #roleHome .p4f-next-tile{display:flex!important;flex-direction:row!important;align-items:center!important;justify-content:flex-start!important;gap:8px!important;min-height:54px!important;padding:6px!important;margin:0!important;border:1px solid var(--rim)!important;border-radius:10px!important;background:var(--wash)!important;color:var(--ink)!important;text-align:left!important;box-shadow:none!important;min-width:0}
#roleHome .p4f-next-info{display:flex;flex-direction:column;min-width:0;gap:2px}
#roleHome .p4f-next-tile strong{font-size:12px;line-height:1.2;overflow-wrap:anywhere}
#roleHome .p4f-next-tile small{font-size:10px;color:var(--violet)}
#roleHome .p4f-next-icon{display:grid;place-items:center;width:32px;height:32px;flex:0 0 32px;border-radius:9px;background:linear-gradient(145deg,#bca0ef,#7540cc);color:white;box-shadow:0 2px 0 #5b2ca4}
#roleHome .p4f-next-icon svg{width:20px;height:20px}
#roleHome .p4f-next-planned summary{cursor:pointer;font-size:12px;font-weight:650;padding:9px 2px;color:var(--violet)}
#roleHome .p4f-next-status{font-size:12px;padding:8px;border:1px solid var(--rim);border-radius:8px}
#roleHome .p4f-next-tile:focus-visible{outline:2px solid var(--violet);outline-offset:2px}
@media(min-width:760px){#roleHome .p4f-next-grid{grid-template-columns:repeat(4,minmax(0,1fr))}}
`;document.head.append(nextStyle);

let studioMode='create';
let lastRoute='';
function studioSubsections(){
  const views=[['create','Create Paper',5],['library','Paper Library',2],['creations','My Creations',null],['aiTools','AI Teaching Tools',null],['toolkit','Teaching Toolkit',8]];
  function menuView(){
    studioMode='create';home.classList.remove('studioHome');home.replaceChildren();
    const grid=group('',home);
    for(const [mode,label,icon] of views)grid.append(button(label,icon,()=>mode==='aiTools'?showAiTools(menuView):mode==='creations'?(window.p4fTools?.nextFeature(home,'AI Creations',menuView)||window.P4FUI.alert('Account tools are loading. Try again shortly.')):show(mode)));
    if(admin||teacher){grid.append(button('Smart Board',null,openSmartBoard));grid.append(button('Simulations',4,openSimulations));}
    placeBack(home,'aiStudio');
  }
  function show(mode){
    const entry=views.find(v=>v[0]===mode);if(!entry)return;
    studioMode=mode;home.replaceChildren();home.classList.add('studioHome');
    const pane=document.createElement('div');pane.className='studioPane';pane.id='p4fStudioPane';home.append(pane);
    openSubsection(entry[1],()=>{subsection=null;menuView()});
    if(mode==='toolkit'){const frame=document.createElement('iframe');frame.className='studioToolkitFrame';frame.title=entry[1];frame.src='teaching-toolkit.html?embedded=1';pane.append(frame);nextLevel(home,'toolkit');}
    else if(!window.p4fTools?.studio(pane,mode,show))pane.textContent='AI Studio is loading…';
    window.scrollTo(0,0);
  }
  menuView();
}
function studioHome(){
  const switcher=document.createElement('div');switcher.className='studioSubtabs';
  switcher.setAttribute('role','tablist');switcher.setAttribute('aria-label','AI Studio');
  const pane=document.createElement('div');pane.className='studioPane';pane.setAttribute('role','tabpanel');pane.id='p4fStudioPane';
  const views=[['create','Create Paper'],['library','Paper Library'],['toolkit','Teaching Toolkit']];
  const controls=views.map(([id,label],index)=>{
    const tab=document.createElement('button');tab.type='button';tab.textContent=label;tab.onclick=()=>show(id);tab.id='p4fStudioTab-'+id;tab.setAttribute('role','tab');tab.setAttribute('aria-controls',pane.id);
    tab.onkeydown=e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();const next=e.key==='Home'?0:e.key==='End'?views.length-1:(index+(e.key==='ArrowLeft'?-1:1)+views.length)%views.length;show(views[next][0]);controls[next].focus()}};
    switcher.append(tab);return tab;
  });
  let toolkitFrame;
  function show(mode){
    const changed=studioMode!==mode;studioMode=mode;controls.forEach((tab,i)=>{const active=views[i][0]===mode;tab.setAttribute('aria-selected',String(active));tab.tabIndex=active?0:-1});
    pane.setAttribute('aria-labelledby','p4fStudioTab-'+mode);
    if(mode==='toolkit'){
      if(!toolkitFrame){toolkitFrame=document.createElement('iframe');toolkitFrame.className='studioToolkitFrame';toolkitFrame.title='Teaching Toolkit';toolkitFrame.src='teaching-toolkit.html?embedded=1';}
      if(toolkitFrame.parentNode!==pane)pane.replaceChildren(toolkitFrame);
    }else if(!window.p4fTools?.studio(pane,mode,show)){pane.textContent='AI Studio is loading…'}
    home.querySelector('.p4f-next-level')?.remove();nextLevel(home,mode);
    if(changed)window.scrollTo(0,0);
  }
  home.append(switcher,pane);show(studioMode);
}
function route() {
  const id=location.hash.slice(1)||'overview';return ['profileSummary','adminProfile','settings'].includes(id)?'accountProfile':id;
}
const adminMainRoutes=['overview','learn','assessments','aiStudio','space'];
let adminParent='overview';
const backTrail=[];
let backRoute=route(), returning=false;
const backButton=document.createElement('button');
backButton.type='button';backButton.id='p4fSectionBack';backButton.setAttribute('aria-label','Back to previous section');
backButton.innerHTML='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5m7-7-7 7 7 7"/></svg>';
backButton.hidden=true;backButton.title='Back';
const backCss=document.createElement('style');backCss.textContent='html body #p4fSectionBack{display:inline-flex!important;align-items:center;justify-content:center;flex:0 0 32px;width:32px!important;height:32px!important;min-height:32px!important;margin:0 8px 0 0!important;padding:0!important;border:1px solid #a78bfa88!important;border-radius:10px!important;background:linear-gradient(145deg,#f0e8ff,#ddd0ff)!important;color:#6327bd!important;box-shadow:0 2px 0 #a78bfa55!important;cursor:pointer}html body #p4fSectionBack[hidden]{display:none!important}#p4fSectionBack:focus-visible{outline:2px solid #9463df;outline-offset:2px}.p4f-section-backbar{display:flex;align-items:center;min-height:34px;margin:0 0 6px;order:-1;width:100%;box-sizing:border-box}.p4f-section-backbar[hidden]{display:none!important}.p4f-section-backbar strong{font:650 13px system-ui;color:inherit}';document.head.append(backCss);
const backBar=document.createElement('div');backBar.className='p4f-section-backbar';const backTitle=document.createElement('strong');backBar.append(backButton,backTitle);
const header=document.querySelector('body>header'), headerTools=byId('p4fWorkspaceDisplay'), menuToggle=byId('p4fDashboardToggle');
const headerTitle=document.createElement('strong');headerTitle.id='p4fSectionTitle';
const headerActions=document.createElement('div');headerActions.id='p4fSectionActions';
if(header&&headerTools&&menuToggle){header.append(backButton,headerTitle,headerActions,headerTools,menuToggle);header.classList.add('p4f-right-shell');const drawer=byId('workspaceNav');const close=document.createElement('button');close.id='p4fDrawerClose';close.type='button';close.setAttribute('aria-label','Close menu');close.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6L6 18"/></svg>';close.onclick=()=>{if(document.documentElement.classList.contains('p4f-dashboard-open'))menuToggle.click()};drawer?.prepend(close);menuToggle.setAttribute('aria-label','Open right-side menu');}
const titleMap={overview:admin||teacher?'Progress':'My Progress',learn:'Learning Resources',assessments:'Assessments',aiStudio:'AI Studio',activity:admin?'Users':teacher?'Activity':'My Activity',space:admin?'Manage':teacher?'Classroom':'My Space',staffDoubts:'Doubts',doubts:'Doubts',studentAssignments:'Assign Students',userPanel:'User Management',resourcePanel:'Content Hub',bookmarksPanel:'Bookmarks',reportsPanel:'Question Reports',requestsPanel:'User Requests',notificationsPanel:'Notifications',news:'Notifications',adminProfile:'Profile',accountProfile:'Profile & settings',settings:'Profile & settings',practiceResults:'Results',studentReview:'Review & Improve',preboardReview:'Pre-Board I Review'};
let subsection=null;let pendingHeaderActions=[];


function setSectionTitle(name,id='',art){
 const glyph=document.createElement('span');glyph.className='p4f-title-art';glyph.setAttribute('aria-hidden','true');
 const key=canonicalIconName(name),path=customPaths[key]||sectionIcon(name)?.path;
 if(art)glyph.append(art());
 else if(window.P4FUI?.headerIcon)glyph.append(window.P4FUI.headerIcon(name,path));
 else{const svg=document.createElementNS('http://www.w3.org/2000/svg','svg'),p=document.createElementNS(svg.namespaceURI,'path');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('fill','none');svg.setAttribute('stroke','currentColor');svg.setAttribute('stroke-width','1.8');svg.setAttribute('stroke-linecap','round');svg.setAttribute('stroke-linejoin','round');p.setAttribute('d',path||'M4 4h16v16H4z');svg.append(p);glyph.append(svg)}
 const label=document.createElement('span');label.textContent=name;headerTitle.replaceChildren(glyph,label);
}
function syncHeaderContext(id){
 // Global notifications are a top-level destination, not a duplicate action in a subsection.
 const topLevel=panel.hidden&&!subsection&&tabs.some(t=>t[2]===id);
 header?.classList.toggle('p4f-contextual-header',!topLevel);
}
function openSubsection(name,back,art){subsection={name,back,art};setSectionTitle(name,'',art);backButton.hidden=false;headerActions.replaceChildren();syncHeaderContext(route());const refresh=byId('p4fAdminDoubtsRefresh');if(refresh){refresh.hidden=true;refresh.style.setProperty('display','none','important');}}
function headerAction(label,path,fn){pendingHeaderActions.push({label,path,fn});}
function placeBack(target,id){
 if((admin||!teacher)&&header&&menuToggle){
 let refresh=byId('p4fAdminDoubtsRefresh');
 if(!refresh){refresh=document.createElement('button');refresh.id='p4fAdminDoubtsRefresh';refresh.type='button';refresh.title='Refresh doubts';refresh.setAttribute('aria-label','Refresh doubts');refresh.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 8a8 8 0 1 0 1 7M20 3v5h-5"/></svg>';refresh.style.cssText='order:4!important;position:static!important;flex:0 0 34px!important;width:34px!important;height:40px!important;padding:0!important;margin:0!important;background:transparent!important;color:white!important;border:0!important;box-shadow:none!important';refresh.onclick=()=>{if(admin)byId('p4fDoubtsRefresh')?.click();else render();};header.insertBefore(refresh,menuToggle);menuToggle.style.setProperty('order','5','important');}
 refresh.title=admin?'Refresh doubts':'Refresh learning history';refresh.setAttribute('aria-label',refresh.title);
 refresh.hidden=id!==(admin?'staffDoubts':'activity')||!panel.hidden||dash.hidden||!!subsection;
 refresh.style.setProperty('display',refresh.hidden?'none':'grid','important');refresh.style.placeItems='center';
 }

 backBar.remove();setSectionTitle(titleMap[id]||'Physics4Fun',id);

 backButton.hidden=panel.hidden&&tabs.some(t=>t[2]===id)&&!(id==='userPanel'&&document.querySelector('#users details[open]'));backButton.disabled=false;
 headerActions.replaceChildren();
 for(const {label,path,fn} of pendingHeaderActions){const b=document.createElement('button');b.type='button';b.title=label;b.setAttribute('aria-label',label);b.innerHTML='<svg viewBox="0 0 24 24"><path d="'+path+'"/></svg>';b.onclick=fn;headerActions.append(b);}
 // Only actions explicitly registered by the open section belong in the title bar.
 // Search and filter controls stay in their own content areas.
 // Suppress only headings that repeat the current title; retain meaningful subsections and controls.
 const normalizeTitle=value=>String(value||'').toLowerCase().replace(/[^a-z0-9]/g,'');
 const aliases={overview:['overview','progress','my progress'],learn:['learn','learning resources'],assessments:['assessments'],space:[titleMap.space],activity:['activity','student activity','activity history'],aiStudio:['ai studio'],news:['notifications'],staffDoubts:['doubts','doubts inbox','student doubts'],doubts:['doubts'],accountProfile:['edit profile','profile & settings'],adminProfile:['profile','admin profile'],resourcePanel:['content hub'],studentAssignments:['assign students']};
 const titles=new Set([titleMap[id],...(aliases[id]||[])].map(normalizeTitle));
 const scope=target===dash?(byId(id)||dash):target;
 for(const heading of scope.querySelectorAll('h1,h2,h3,[role="heading"]')){
   const copy=heading.cloneNode(true);copy.querySelectorAll('svg,button,[aria-hidden="true"]').forEach(n=>n.remove());
   const duplicate=titles.has(normalizeTitle(copy.textContent));
   heading.classList.toggle('p4f-repeated-title',duplicate);
   const wrapper=heading.parentElement;
   if(wrapper?.matches('.panel-header,.panel-title,.hubCompactHeading')&&duplicate&&!wrapper.querySelector('button,a,input,select,[role="button"]')&&!wrapper.querySelector('p,small'))wrapper.classList.add('p4f-empty-title-row');else wrapper?.classList.remove('p4f-empty-title-row');
 }
 if(subsection){setSectionTitle(subsection.name,'',subsection.art);backButton.hidden=false;}
 header?.classList.toggle('p4f-viewing-resource',!panel.hidden);
 const selectedResource=menu.querySelector('[data-section].selected');
 if(!panel.hidden&&selectedResource?.textContent.trim()){setSectionTitle(selectedResource.textContent.trim());backButton.hidden=false;}
 syncHeaderContext(id);
}
backButton.onclick=()=>{
 const userDetailBack=document.querySelector('.p4f-user-header-tools [data-p4f-user-detail-back]');if(userDetailBack&&document.querySelector('.p4f-activity-directory.has-selection')){userDetailBack.click();return;}
 if(subsection){if(home.querySelector('.p4fc-shell[data-exam-active="1"]')&&!confirm('Leave this assessment? This unfinished attempt will not be saved.'))return;const back=subsection.back;subsection=null;back();return;}
 if(!panel.hidden){go(['learn','assessments'].includes(route())?route():'learn');return;}
 if(route()==='aiStudio'&&studioMode!=='create'){document.getElementById('p4fStudioTab-create')?.click();return;}
 const current=route();const expanded=document.querySelector('#users details[open]');if(current==='userPanel'&&expanded){expanded.open=false;return;}let target=backTrail.pop();while(target===current)target=backTrail.pop();
 returning=true;go(({activity:'overview',staffDoubts:'space',studentAssignments:'space',userPanel:'space',adminProfile:'space',settings:'space',accountProfile:'space',resourcePanel:'space',reportsPanel:'space',bookmarksPanel:'space',requestsPanel:'space',practiceResults:'overview',preboardReview:'assessments'}[current]||target||'overview'));if(route()===backRoute)returning=false;
};
function render() {
  if(subsection&&panel.hidden&&route()==='assessments'&&home.querySelector('.p4fc-shell[data-exam-active="1"]')&&(admin||!window.P4FMembership?.locked))return;
  const legacy=document.getElementById('notifications'),legacyPanel=document.getElementById('notificationsPanel');if(legacy&&legacyPanel&&legacy.parentElement!==legacyPanel)legacyPanel.append(legacy);
  subsection=null;pendingHeaderActions=[];
  if(!admin&&window.P4FMembership?.locked&&(!['accountProfile','profileSummary','news','settings'].includes(route())||!panel.hidden)){
    panel.hidden=true;dash.style.display='';history.replaceState(null,'','#accountProfile');
  }
  const id = route()==='notificationsPanel'?'news':route();
  if(id!==backRoute){if(!returning){backTrail.push(backRoute);if(backTrail.length>40)backTrail.shift();}returning=false;backRoute=id;}
  if(admin&&adminMainRoutes.includes(id)&&panel.hidden)adminParent=id;
  backButton.hidden=dash.hidden||(panel.hidden&&(admin?adminMainRoutes.includes(id):(teacher?id==='overview':['overview','learn','assessments','space'].includes(id))));
  if(id!==lastRoute){lastRoute=id;}
  const viewing = !panel.hidden;
  for(const a of rightDrawer?.querySelectorAll('a[href^="#"]')||[]){const key=a.hash.slice(1);const active=key===id||(id==='news'&&key==='notificationsPanel')||(id==='accountProfile'&&['adminProfile','profileSummary','settings'].includes(key));a.classList.toggle('selected',active);if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');}
  bar.hidden = dash.hidden;
  home.hidden = dash.hidden || viewing || !((['overview','learn','assessments','preboardReview','space','news','activity','settings','accountProfile'].includes(id)||((admin||teacher)?['aiStudio','staffDoubts'].includes(id):['doubts','studentReview'].includes(id)))||(admin && ['adminProfile','studentAssignments'].includes(id)));
  dash.classList.toggle('homeReplaced',!home.hidden);
  if(admin){const legacyOverview=byId('overviewPanel');if(legacyOverview){legacyOverview.hidden=true;legacyOverview.classList.add('p4f-route-hidden');}}
  home.classList.toggle('studioHome',!home.hidden&&id==='aiStudio'&&(admin||teacher));
  const fitReview=!home.hidden&&id==='preboardReview'&&preboardEligible()&&!!window.p4fTools?.reviewScope?.();
  home.classList.toggle('preboardFit',fitReview);document.documentElement.classList.toggle('p4f-preboard-fit',fitReview);
  document.body.classList.toggle('hasRoleTabs',!bar.hidden);
  [...bar.children].forEach((tab,i)=>{
    const active = id==='preboardReview'?tabs[i][2]==='assessments':id==='news'?false:admin&&!viewing&&!adminMainRoutes.includes(id)?tabs[i][2]===adminParent:id==='news'&&!viewing ? tabs[i][2]==='space' : viewing ? i===(menu.querySelector('[data-section=btn-iit-practice].selected, [data-section=btn-mock].selected') ? 1 : 0) : (['practiceResults','activity'].includes(id)?'overview':['staffDoubts','studentAssignments','userPanel','doubts'].includes(id)?'space':id==='studentReview'?'overview':id)===tabs[i][2];
    if (active) tab.setAttribute('aria-current','page');
    else tab.removeAttribute('aria-current');
  });
  if (home.hidden) {home.querySelector('iframe[data-preboard-review]')?.remove();if(!viewing&&!dash.hidden){const destination=byId(id);if(destination&&dash.contains(destination)){for(const child of dash.children){if(child===destination||child.contains(destination)){child.hidden=false;child.classList.remove('p4f-route-hidden');}else if(child.matches('section,#overviewPanel')){child.hidden=true;child.classList.add('p4f-route-hidden');}}destination.hidden=false;destination.classList.remove('p4f-route-hidden');}}if(!dash.hidden)placeBack(viewing?panel:dash,id);else {backBar.remove();backButton.hidden=true;}return;}
  window.p4fTools?.parkSettings();
   // Keep the selected question and simulation stable during background curriculum updates.
   const existingReview=home.querySelector('iframe[data-preboard-review]');
   if(id==='preboardReview'&&preboardEligible()&&existingReview&&existingReview.dataset.reviewScope===window.p4fTools?.reviewScope?.()){
      placeBack(home,id);requestAnimationFrame(resizePreboard);return;
   }
   home.replaceChildren();
  if(id==='settings')window.p4fTools?.settingsPage(home);
  else if(id==='accountProfile')window.p4fTools?.profilePage(home);
  else if(id==='space'||id==='news'){
    if(admin&&id==='space')manageTools();
    if(id==='space'&&(admin||teacher)){group('',home).append(button('Bulk Registration','users',()=>{home.replaceChildren();openSubsection('Bulk Registration',()=>render());window.p4fTools?.bulkRegistration(home);}));}
    window.p4fTools?.page(id);
    if(id==='space'&&(admin||teacher))group('',home).append(button('Doubts inbox','doubts',()=>go('staffDoubts')));
  }
  else if(id==='preboardReview')preboardReview();
   else if(id==='studentReview'&&!admin&&!teacher)window.p4fTools?.studentReview(home);
  else if(id==='activity') window.p4fTools?.activityPage(home);
  else if(id==='studentAssignments'&&admin)window.p4fTools?.assignmentPage(home);
  else if(id==='aiStudio'&&(admin||teacher)) studioSubsections();
  else if(id==='doubts'||id==='staffDoubts') { window.p4fTools?.doubts(home); if(id==='doubts'&&!admin&&!teacher){const practice=document.createElement('a');practice.href='guided-practice.html';practice.target='_blank';practice.rel='noopener';practice.textContent='✦ Guided Practice · Hints & Mistake Book';practice.style.cssText='display:block;padding:12px;margin:8px 0;border:1px solid currentColor;border-radius:12px;text-align:center';home.append(practice);} }
  else if (id==='learn'||id==='assessments') {learn(id==='assessments');window.p4fTools?.decorate();if(id==='assessments'&&!admin&&!teacher){group('').append(button('Review & Improve',8,()=>go('studentReview')));window.p4fTools?.publishedPapers(home);}}
  else if (id==='overview') {progress();if(!admin&&!teacher)nextLevel(home,'student',id);}
  else {
    const profile = group('Admin Profile');
    const name = document.createElement('p');
    name.textContent = byId('accountName').textContent;
    profile.append(name,button('Sign Out','↪',()=>byId('accountMenu').querySelector('button').click()));
  }
  if(id!=='overview'&&['learn','assessments','space','doubts'].includes(id))nextLevel(home,admin?'admin':teacher?'teacher':'student',id);
  placeBack(home,id);
}
window.p4fTools?.bind({home,bar,go,render,group,button,panel,menu,admin,teacher,route,openSubsection,headerAction});
window.p4fSharedRouting=true;
window.addEventListener('hashchange',()=>{panel.hidden=true;dash.style.display='';render();});
for (const target of [dash,panel]) new MutationObserver(render).observe(target,{attributes:true,attributeFilter:['hidden']});
new MutationObserver(()=>{
  // Filters may refresh in the background; do not disturb a teacher's AI draft or focus.
  if(panel.hidden&&((route()==='aiStudio'&&(admin||teacher))||(route()==='learn'&&!!subsection)))return;
  if (!panel.hidden || (['learn','assessments','preboardReview'].includes(route()) && !home.hidden)) render();
}).observe(menu,{childList:true});
const metrics = admin ? ['overviewPanel'] : teacher ? ['totalMetric','chapterMetric','extraMetric'] : ['practiceHistory'];
const refresh = new MutationObserver(()=>{
  if (!home.hidden && route()==='overview') render();
});
for (const id of metrics) if(byId(id)) refresh.observe(byId(id),{childList:true,subtree:true,characterData:true});
render();
})();



;(()=>{const s=document.createElement('style');s.textContent=`
html body #workspaceNav{left:auto!important;right:0!important;inset:0 0 0 auto!important;transform:translateX(105%)!important;visibility:hidden!important;pointer-events:none!important;transition:transform .2s,visibility .2s!important}
html.p4f-dashboard-open body #workspaceNav{transform:translateX(0)!important;visibility:visible!important;pointer-events:auto!important}
html body>main{margin-left:0!important;margin-right:0!important;width:100%!important;max-width:none!important}
html body>header.p4f-right-shell{display:flex!important;align-items:center!important;gap:4px!important;height:56px!important;padding:0 8px!important}
html body>header.p4f-right-shell>:is(.top-inner,.p4f-left-header-controls,.p4f-shared-brand,.brand,.accountWrap,.admin-account){display:none!important}
html body>header.p4f-right-shell #p4fSectionBack{order:0!important;background:transparent!important;color:white!important;border:0!important;box-shadow:none!important;margin:0!important}
#p4fSectionBack:disabled{opacity:.35}
#p4fSectionTitle{order:1;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:white;font:650 15px system-ui}
#p4fSectionActions{order:2;display:flex;align-items:center}
html body>header.p4f-right-shell #p4fWorkspaceDisplay{position:static!important;inset:auto!important;order:3!important;width:auto!important;flex:0 0 auto!important;margin:0!important}
html body>header.p4f-right-shell #p4fDashboardToggle{order:4!important;position:static!important;inset:auto!important;flex:0 0 34px!important;width:34px!important;margin:0!important}
#p4fSectionActions button{display:grid;place-items:center;background:transparent;color:white;border:0;padding:5px;width:32px;height:36px}
#p4fSectionActions svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round}
header.p4f-right-shell:not(.p4f-viewing-resource) #p4fWorkspaceDisplay button:not(#hubBell){display:none!important}
header.p4f-right-shell.p4f-viewing-resource #p4fSectionActions{display:none}
@media(max-width:480px){#p4fSectionTitle{font-size:12px}header.p4f-viewing-resource #p4fWorkspaceDisplay button{width:26px!important}header.p4f-viewing-resource #p4fWorkspaceDisplay #teachButton{display:none!important}}
`;document.head.append(s);})();

;(()=>{const s=document.createElement('style');s.textContent=`
html body>header.p4f-three-zone-header.p4f-right-shell{display:flex!important;flex-direction:row!important;justify-content:flex-start!important;align-items:center!important}
html body>header.p4f-three-zone-header.p4f-right-shell>#p4fWorkspaceDisplay{position:static!important;inset:auto!important;width:auto!important;flex:none!important}
html body>header.p4f-right-shell>#p4fDashboardToggle{display:flex!important;align-items:center!important;justify-content:center!important;color:white!important;background:transparent!important;border:0!important;box-shadow:none!important}
html body #workspaceNav#workspaceNav{position:fixed!important;inset:0 0 0 auto!important;left:auto!important;right:0!important;z-index:10001!important;transform:translateX(105%)!important;visibility:hidden!important;pointer-events:none!important;padding-top:48px!important}
html.p4f-dashboard-open body #workspaceNav#workspaceNav{transform:translateX(0)!important;visibility:visible!important;pointer-events:auto!important}
html body #p4fDashboardShade:not([hidden]){display:block!important;position:fixed!important;inset:0!important;background:#160b3280!important;z-index:10000!important}
html body #workspaceNav #p4fDrawerClose{position:absolute!important;top:8px!important;right:8px!important;width:36px!important;height:36px!important;min-height:36px!important;margin:0!important;padding:6px!important;display:grid!important;place-items:center!important;background:transparent!important;color:white!important;border:0!important}
html body>header #p4fSectionBack[hidden]{display:none!important}
`;document.head.append(s);})();
;(()=>{const style=document.createElement('style');style.textContent='html body .p4f-repeated-title,html body .p4f-empty-title-row{display:none!important;margin:0!important;padding:0!important;min-height:0!important}html body .panel-header:has(.p4f-repeated-title):not(.p4f-empty-title-row){min-height:0!important;padding-block:3px!important;justify-content:flex-end!important}';document.head.append(style)})();

;(()=>{const s=document.createElement('style');s.textContent=`
html body>header.p4f-right-shell.p4f-right-shell{display:flex!important;flex-direction:row!important;align-items:center!important;justify-content:flex-start!important;gap:4px!important}
html body>header.p4f-right-shell.p4f-right-shell :is(.top-inner,.p4f-left-header-controls,.p4f-header-download,.p4f-shared-brand,.brand){display:none!important}
html body>header.p4f-right-shell.p4f-right-shell>:is(#p4fSectionBack,#p4fSectionTitle,#p4fSectionActions,#p4fWorkspaceDisplay,#p4fDashboardToggle){position:static!important;inset:auto!important;transform:none!important;translate:none!important;float:none!important;grid-area:auto!important;margin:0!important}
html body>header.p4f-right-shell.p4f-right-shell>#p4fSectionBack{order:0!important;flex:0 0 36px!important;width:36px!important;height:40px!important;padding:0!important;display:grid!important;place-items:center!important}
html body>header.p4f-right-shell.p4f-right-shell>#p4fSectionBack[hidden]{display:none!important}
html body>header.p4f-right-shell.p4f-right-shell>#p4fSectionTitle{order:1!important;flex:1 1 0!important;min-width:0!important}
html body>header.p4f-right-shell.p4f-right-shell>#p4fSectionActions{order:2!important;flex:0 0 auto!important}
html body>header.p4f-right-shell.p4f-right-shell>#p4fWorkspaceDisplay{order:3!important;flex:0 0 auto!important;width:auto!important;display:flex!important;gap:2px!important}
html body>header.p4f-right-shell.p4f-right-shell>#p4fDashboardToggle{order:4!important;flex:0 0 36px!important;width:36px!important;min-width:36px!important;height:40px!important;display:grid!important;place-items:center!important}
html body>header.p4f-right-shell.p4f-right-shell #hubBell{position:relative!important;inset:auto!important;transform:none!important;margin:0!important;flex:none!important;width:36px!important}
`;document.head.append(s);const header=document.querySelector('body>header.p4f-right-shell');if(!header)return;const reconcile=()=>{for(const id of ['p4fSectionBack','p4fSectionTitle','p4fSectionActions','p4fWorkspaceDisplay','p4fDashboardToggle']){const el=document.getElementById(id);if(el&&el.parentElement!==header)header.append(el)}};reconcile();new MutationObserver(reconcile).observe(header,{childList:true,subtree:true});})();

;(()=>{const header=document.querySelector('body>header.p4f-right-shell');if(!header)return;const pin=(el,props)=>{if(el)for(const [k,v] of Object.entries(props))el.style.setProperty(k,v,'important')};const tools=document.getElementById('p4fWorkspaceDisplay'),menu=document.getElementById('p4fDashboardToggle'),back=document.getElementById('p4fSectionBack');pin(header,{display:'flex',position:'fixed','flex-direction':'row','align-items':'center',gap:'3px'});for(const [el,order] of [[back,0],[document.getElementById('p4fSectionTitle'),1],[document.getElementById('p4fSectionActions'),2],[tools,3],[menu,5]])pin(el,{position:'static',inset:'auto',transform:'none',translate:'none',margin:'0',order:String(order),'grid-area':'auto'});pin(tools,{width:'auto','flex':'0 0 auto','justify-content':'flex-end','z-index':'auto'});pin(menu,{width:'34px','min-width':'34px',flex:'0 0 34px',display:'grid','place-items':'center',padding:'0'});if(window.P4FUI?.headerIcon)menu.replaceChildren(window.P4FUI.headerIcon('menu'));const left=header.querySelector('.p4f-left-header-controls');pin(left,{display:'none'});const style=document.createElement('style');style.textContent='html body>header.p4f-right-shell #p4fWorkspaceDisplay #hubBell{position:relative!important;inset:auto!important;transform:none!important;flex:0 0 34px!important;width:34px!important}html body>header.p4f-right-shell #p4fDashboardToggle:before,html body>header.p4f-right-shell #p4fDashboardToggle:after{content:none!important}html body>header.p4f-right-shell #p4fSectionActions button{width:28px!important;padding:3px!important} @media(max-width:480px){html body>header.p4f-right-shell.p4f-viewing-resource #p4fWorkspaceDisplay button:disabled{display:none!important}}';document.head.append(style)})();

;(()=>{const s=document.createElement('style');s.textContent=`
html body #roleHome .hubCompactHeading{gap:5px!important;margin:0 0 6px!important}
html body #roleHome .hubSubsection h2,html body #roleHome .hubSubsection h3{font-size:15px!important;margin:6px 0!important}
html body #roleHome .hubSubsection p{font-size:13px!important;margin:5px 0!important}
html body #roleHome .hubSubsection button{min-height:34px!important;padding:6px 9px!important;font-size:13px!important}
html body #roleHome:has(.hubSubsection:not([hidden])){padding-top:4px!important}
html body #roleHome .hubSubsection input,html body #roleHome .hubSubsection select{min-height:34px!important;font-size:13px!important}
`;document.head.append(s)})();
;(()=>{const s=document.createElement('style');s.textContent=`
html body #roleHome .hubUnifiedFeed #notifications .panel-header{display:none!important}
html body #roleHome .hubUnifiedFeed #notifications{min-height:0!important}
html body #roleHome .hubUnifiedFeed #notifications>div{margin-top:0!important}
html body #roleHome .hubSubsection{padding:6px!important}
html body #roleHome .hubSubsection :is(section,article){margin-block:5px!important}
html body #roleHome .hubSubsection :is(h2,h3,p){margin-block:4px!important}
html body .panel-header:has(.p4f-repeated-title):not(:has(button:not([hidden]),input,select,a)){display:none!important}
html body .panel-header:has(.p4f-repeated-title){padding-block:4px!important;min-height:0!important}
`;document.head.append(s)})();
;(()=>{const s=document.createElement('style');s.textContent='@media(max-width:767px){html body>header.p4f-right-shell.p4f-right-shell{height:48px!important;min-height:48px!important;max-height:48px!important;padding-block:0!important}html body>header.p4f-right-shell :is(#p4fSectionBack,#p4fDashboardToggle){height:40px!important;min-height:40px!important}}';document.head.append(s)})();

;(()=>{const s=document.createElement('style');s.textContent='html body:has(#p4fLibraryPanel)>header.p4f-right-shell.p4f-contextual-header #p4fWorkspaceDisplay #hubBell:not([hidden]){display:none!important}';document.head.append(s)})();
;(()=>{const drawer=document.getElementById('workspaceNav'),shade=document.getElementById('p4fDashboardShade');if(!drawer||!shade)return;drawer.style.setProperty('z-index','2147483001','important');shade.style.setProperty('z-index','2147483000','important');drawer.style.setProperty('isolation','isolate','important');const s=document.createElement('style');s.textContent='html.p4f-dashboard-open body #workspaceNav#workspaceNav{pointer-events:auto!important}html.p4f-dashboard-open body #workspaceNav :is(a,button,select,summary){pointer-events:auto!important;touch-action:manipulation}';document.head.append(s)})();

;(()=>{const s=document.createElement('style');s.textContent='html body #dashboard #overviewPanel.p4f-route-hidden{display:none!important}';document.head.append(s)})();

;(()=>{const s=document.createElement('style');s.textContent=`
html body #workspaceNav#workspaceNav{--drawer-bg:#4c1d95;--drawer-ink:#fff;--drawer-muted:#fff;--drawer-accent:#fff;--drawer-selected:#6332ad;--drawer-line:#ffffff35;background:var(--drawer-bg)!important;color:var(--drawer-ink)!important;border-left:1px solid var(--drawer-line)!important;box-shadow:-12px 0 36px #24104426!important}
html[data-theme=dark] body #workspaceNav#workspaceNav,html body.dark #workspaceNav#workspaceNav,html.dark body #workspaceNav#workspaceNav,body[data-theme=dark] #workspaceNav#workspaceNav{--drawer-bg:#4c1d95;--drawer-ink:#fff;--drawer-muted:#fff;--drawer-accent:#fff;--drawer-selected:#6332ad;--drawer-line:#ffffff35}
html body #workspaceNav#workspaceNav .workspaceBrand{background:linear-gradient(120deg,#48208e,#7134c6)!important;color:white!important;border:0!important;border-radius:10px!important;padding:10px!important;box-shadow:none!important}
html body #workspaceNav#workspaceNav>small,html body #workspaceNav#workspaceNav .accountText small{color:var(--drawer-muted)!important}
html body #workspaceNav#workspaceNav #accountMenu{background:var(--drawer-selected)!important;color:var(--drawer-ink)!important;border:1px solid var(--drawer-line)!important;border-radius:12px!important;box-shadow:none!important}
html body #workspaceNav#workspaceNav .accountText strong{color:var(--drawer-ink)!important}
html body #workspaceNav#workspaceNav :is(nav,.workspaceBottom){background:transparent!important;border-color:var(--drawer-line)!important;box-shadow:none!important}
html body #workspaceNav#workspaceNav :is(nav a,nav button,.workspaceBottom button,#accountMenu a,#accountMenu button){background:transparent!important;color:var(--drawer-ink)!important;border:1px solid transparent!important;border-radius:9px!important;box-shadow:none!important;text-shadow:none!important;min-height:36px!important;padding:6px 9px!important}
html body #workspaceNav#workspaceNav :is(nav a,nav button,.workspaceBottom button,#accountMenu a,#accountMenu button):is(:hover,:focus-visible,.selected,[aria-current=page]){background:var(--drawer-selected)!important;color:var(--drawer-accent)!important;border-color:var(--drawer-line)!important}
html body #workspaceNav#workspaceNav :is(nav,.workspaceBottom,#accountMenu) .p4f-vicon{background:transparent!important;color:var(--drawer-accent)!important;box-shadow:none!important;border:0!important;filter:none!important}
html body #workspaceNav#workspaceNav :is(nav,.workspaceBottom,#accountMenu) .p4f-vicon svg{stroke:currentColor!important;filter:none!important}
html body #workspaceNav#workspaceNav #p4fDrawerClose{color:var(--drawer-accent)!important;background:var(--drawer-selected)!important;border-radius:9px!important}
html body #workspaceNav#workspaceNav :is(#adminLogout,#teacherLogout,#studentLogout){color:#fff!important}
`;document.head.append(s)})();

;(()=>{const s=document.createElement('style');s.textContent=`html body #workspaceNav#workspaceNav :is(label,small,strong,summary,a,button,select,.profileHeading,.p4f-menu-label,.p4f-menu-identity){color:#fff!important}html body #workspaceNav#workspaceNav :is(button,select,summary){background:#ffffff12!important;border-color:#ffffff30!important}html body #workspaceNav#workspaceNav select option{background:#4c1d95!important;color:#fff!important}html body #workspaceNav#workspaceNav svg{color:#fff!important}html body #workspaceNav#workspaceNav svg[fill="none"]{stroke:currentColor!important}html body #workspaceNav#workspaceNav #accountMenu{background:#ffffff12!important}html body #workspaceNav#workspaceNav :is(button,a,summary):hover{background:#ffffff25!important}html body #workspaceNav#workspaceNav #p4fDrawerClose{background:#ffffff20!important;color:#fff!important}`;document.head.append(s)})();
;(()=>{const s=document.createElement('style');s.textContent='.p4f-semantic-icon{display:inline-grid!important;place-items:center;color:#6d28d9}.p4f-semantic-icon svg{width:70%;height:70%;max-width:32px;max-height:32px;overflow:visible}#workspaceNav .p4f-semantic-icon{color:white!important}';document.head.append(s)})();

;(()=>{const style=document.createElement('style');style.textContent=`
#roleHome .p4fAcademicFilters{display:grid;gap:6px;margin:0 0 8px;padding:0;min-width:0}
#roleHome .p4fBoardTabs{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,85px),1fr));gap:4px;overflow:visible;padding:0}
html body #roleHome .p4fBoardTabs button{min-width:0!important;width:100%!important;min-height:26px!important;padding:3px 5px!important;margin:0!important;border:1px solid #c4b5fd!important;border-radius:8px!important;background:var(--paper,#fff)!important;color:#6d28d9!important;font-size:12px!important;font-weight:650!important;white-space:normal;line-height:1.15;overflow-wrap:normal;word-break:normal}
html body #roleHome .p4fBoardTabs button[aria-pressed=true]{background:#6d28d9!important;color:white!important}
#roleHome .p4fAcademicRow{display:grid;grid-template-columns:minmax(75px,1fr) minmax(0,2.5fr);gap:7px}
#roleHome .p4fAcademicRow label{display:grid;gap:3px;margin:0!important;font-size:11px;min-width:0}
html body #roleHome .p4fAcademicRow select,#roleHome .p4fFixedClass{box-sizing:border-box;width:100%;min-width:0;min-height:34px;padding:6px 8px!important;margin:0!important;border:1px solid #c4b5fd;border-radius:8px;background:var(--paper,#fff);color:inherit;font-size:13px}
#roleHome .p4fAcademicChapter:only-child{grid-column:1/-1}
body.dark #roleHome .p4fBoardTabs button:not([aria-pressed=true]){color:#ddd6fe!important;background:#28223c!important}
body.dark #roleHome .p4fFixedClass{background:#28223c}
`;document.head.append(style)})();
;(()=>{const style=document.createElement('style');style.textContent=`
html body>header.p4f-right-shell.p4f-right-shell #p4fSectionTitle{display:flex!important;align-items:center!important;gap:6px!important;overflow:hidden!important}
#p4fSectionTitle>span:not(.p4f-title-art){min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
html body>header.p4f-right-shell #p4fSectionTitle>.p4f-title-glyph{width:26px!important;height:26px!important;flex:0 0 26px!important;margin:0!important;padding:4px;box-sizing:border-box;border-radius:7px;background:linear-gradient(145deg,#a78bfa,#6d28d9 55%,#4c1d95);color:white;filter:drop-shadow(0 2px 1px #3b076466);stroke:white!important}
html body>header.p4f-right-shell #p4fSectionActions{display:flex;align-items:center;gap:2px;max-width:45%;overflow-x:auto;scrollbar-width:none}
html body>header.p4f-right-shell #p4fSectionActions button{flex:0 0 34px!important;width:34px!important;min-width:34px!important;height:36px!important;margin:0!important;padding:5px!important;background:transparent!important;color:white!important;border:0!important;box-shadow:none!important}
html body>header.p4f-right-shell :is(#p4fSectionActions button,#p4fSectionBack,#p4fDashboardToggle,#hubBell)>svg{width:22px!important;height:22px!important;flex:none;filter:drop-shadow(0 2px 1px #3b076488)}
html body>header.p4f-right-shell :is(#p4fSectionActions button,#p4fSectionBack,#p4fDashboardToggle,#hubBell):focus-visible{outline:2px solid white!important;outline-offset:-3px}
@media(max-width:360px){html body>header.p4f-right-shell #p4fSectionTitle>.p4f-title-glyph{width:22px!important;height:22px!important;flex-basis:22px!important}html body>header.p4f-right-shell #p4fSectionActions button{width:30px!important;min-width:30px!important;flex-basis:30px!important}}
`;document.head.append(style)})();

;(()=>{const st=document.createElement('style');st.textContent=`
html body>header.p4f-right-shell #p4fSectionTitle{flex:1 1 0!important;min-width:0!important;max-width:none!important}
html body>header.p4f-right-shell #p4fSectionActions{flex:0 1 auto!important;min-width:0!important;max-width:40%!important}
html body>header.p4f-right-shell #p4fSectionActions:empty{display:none!important}
html body>header.p4f-right-shell :is(#p4fSectionBack,#p4fAdminDoubtsRefresh,#hubBell)[hidden]{display:none!important}
html body #roleHome{min-width:0;box-sizing:border-box}
html body #roleHome :is(.p4fAcademicRow,.p4fAcademicFilters,.studentProgressSections,.reviewFilterRow,.reviewBody)>*{min-width:0;box-sizing:border-box}
html body #roleHome :is(.p4fAcademicRow,.reviewFilterRow) select{max-width:100%;text-overflow:ellipsis}
html body #roleHome :is(button,a,select):focus-visible{outline:2px solid #8b5cf6;outline-offset:1px}
@media(max-width:380px){html body>header.p4f-right-shell #p4fSectionTitle{gap:3px!important;font-size:13px!important}html body>header.p4f-right-shell #p4fSectionActions{max-width:32%!important}}
`;document.head.append(st)})();



