// The Hart Seer: builds a 3D, parented, rig-ready comp from the "layers" folder.
(function () {
  var W = 1344, H = 1792, ZOOM = 2666;
  var dir = new Folder(new File($.fileName).parent.fsName + "/layers");
  if (!dir.exists) dir = Folder.selectDialog("Select the layers folder");
  if (!dir) return;
  app.beginUndoGroup("Build Hart Seer rig");
  if (!app.project) app.newProject();
  var folder = app.project.items.addFolder("Hart Seer layers");
  var comp = app.project.items.addComp("Hart Seer RIG", W, H, 1, 10, 30);
  // back to front: name, depth (bigger = farther), pivot x, pivot y
  var parts = [
    ["black_background", 320, 672, 896], ["backdrop", 220, 672, 900], ["veil", 130, 672, 600],
    ["body", 90, 672, 1180], ["table", 80, 672, 1300], ["hair", 70, 672, 660],
    ["head", 60, 672, 830], ["eyelids_closed", 59, 655, 730], ["earring_left", 55, 617, 778],
    ["earring_right", 54, 738, 742], ["flowers_vase", 50, 375, 1190], ["candle_left", 30, 330, 1230],
    ["candle_right", 29, 1000, 1180], ["flame_left", 28, 336, 866], ["flame_right", 27, 1000, 866],
    ["crystals", 20, 1005, 1265], ["arm_left", 10, 500, 940], ["arm_right", 9, 845, 940],
    ["card_deck", -10, 485, 1270], ["cards_spread", -11, 800, 1270], ["ball_stand", -20, 672, 1255],
    ["ball_glow", -25, 672, 1130], ["crystal_ball", -30, 672, 1195], ["hand_left", -40, 525, 1062],
    ["hand_right", -41, 825, 1075], ["cabinet", -90, 672, 896], ["fortune_card", -100, 962, 1470]
  ];
  var L = {}, missing = [];
  for (var i = 0; i < parts.length; i++) {
    var p = parts[i], f = new File(dir.fsName + "/" + p[0] + ".png");
    if (!f.exists) { missing.push(p[0]); continue; }
    var item = app.project.importFile(new ImportOptions(f));
    item.parentFolder = folder;
    var layer = comp.layers.add(item);
    layer.name = p[0];
    layer.threeDLayer = true;
    var k = (ZOOM + p[1]) / ZOOM;
    var tr = layer.property("ADBE Transform Group");
    tr.property("ADBE Anchor Point").setValue([p[2], p[3], 0]);
    tr.property("ADBE Position").setValue([W / 2 + (p[2] - W / 2) * k, H / 2 + (p[3] - H / 2) * k, p[1]]);
    // the background is oversized so camera moves do not show its edges
    var s = k * 100 * (p[0] === "black_background" ? 1.3 : 1);
    tr.property("ADBE Scale").setValue([s, s, s]);
    L[p[0]] = layer;
  }
  var links = [["head","body"],["eyelids_closed","head"],["earring_left","head"],["earring_right","head"],
    ["hair","head"],["veil","head"],["arm_left","body"],["arm_right","body"],["hand_left","arm_left"],
    ["hand_right","arm_right"],["flame_left","candle_left"],["flame_right","candle_right"],["ball_glow","crystal_ball"]];
  for (var j = 0; j < links.length; j++)
    if (L[links[j][0]] && L[links[j][1]]) L[links[j][0]].parent = L[links[j][1]];
  if (L.eyelids_closed) L.eyelids_closed.property("ADBE Transform Group").property("ADBE Opacity").setValue(0);
  if (L.ball_glow) L.ball_glow.blendingMode = BlendingMode.SCREEN;
  var cam = comp.layers.addCamera("Camera", [W / 2, H / 2]);
  cam.autoOrient = AutoOrientType.NO_AUTO_ORIENT;
  cam.property("ADBE Camera Options Group").property("ADBE Camera Zoom").setValue(ZOOM);
  cam.property("ADBE Transform Group").property("ADBE Position").setValue([W / 2, H / 2, -ZOOM]);
  comp.openInViewer();
  app.endUndoGroup();
  if (missing.length) alert("Missing files: " + missing.join(", "));
})();
