(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["404.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("base.html", true, "404.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
output += t_4;
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 1;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "<section class=\"section page-head\">\n  <div class=\"wrap narrow\">\n    <h1>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"not_found_title"), env.opts.autoescape);
output += "</h1>\n    <p class=\"lead\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"not_found_text"), env.opts.autoescape);
output += "</p>\n    <p><a class=\"btn btn-primary\" href=\"/\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"back_home"), env.opts.autoescape);
output += "</a></p>\n  </div>\n</section>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_content: b_content,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["about.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("base.html", true, "about.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
output += t_4;
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 1;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "<section class=\"section page-head\">\n  <div class=\"wrap\">\n    <h1>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"about_title"), env.opts.autoescape);
output += "</h1>\n  </div>\n</section>\n<section class=\"section tight\">\n  <div class=\"wrap about\">\n";
if(runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"profile")),"about_image")) {
output += "    <img class=\"about-img\" src=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"profile")),"about_image"), env.opts.autoescape);
output += "\" alt=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"name"), env.opts.autoescape);
output += "\" loading=\"lazy\" decoding=\"async\">\n";
;
}
output += "    <div class=\"prose\">\n";
frame = frame.push();
var t_8 = (lineno = 13, colno = 58, runtime.callWrap(runtime.memberLookup(((runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"profile")),"about_text") || "")),"split"), "--expression--[\"split\"]", context, ["\n"]));
if(t_8) {t_8 = runtime.fromIterator(t_8);
var t_7 = t_8.length;
for(var t_6=0; t_6 < t_8.length; t_6++) {
var t_9 = t_8[t_6];
frame.set("para", t_9);
frame.set("loop.index", t_6 + 1);
frame.set("loop.index0", t_6);
frame.set("loop.revindex", t_7 - t_6);
frame.set("loop.revindex0", t_7 - t_6 - 1);
frame.set("loop.first", t_6 === 0);
frame.set("loop.last", t_6 === t_7 - 1);
frame.set("loop.length", t_7);
if(env.getFilter("trim").call(context, t_9)) {
output += "<p>";
output += runtime.suppressValue(t_9, env.opts.autoescape);
output += "</p>";
;
}
;
}
}
frame = frame.pop();
output += "      <p><a class=\"btn btn-primary\" href=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "cta_href"), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"book_now"), env.opts.autoescape);
output += "</a></p>\n    </div>\n  </div>\n</section>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_content: b_content,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["admin/aspetto.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("admin/base.html", true, "admin/aspetto.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
output += t_4;
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_7,t_6) {
if(t_7) { cb(t_7); return; }
output += t_6;
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_title(env, context, frame, runtime, cb) {
var lineno = 1;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"nav_look"), env.opts.autoescape);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "<h1>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"nav_look"), env.opts.autoescape);
output += "</h1>\n<form class=\"panel form\" method=\"post\" action=\"/admin/aspetto\">\n  <div class=\"two\">\n    <label>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"color"), env.opts.autoescape);
output += "<input type=\"color\" name=\"site_color\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"site_color"), env.opts.autoescape);
output += "\"></label>\n    <label>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"theme"), env.opts.autoescape);
output += "<select name=\"site_theme\"><option value=\"light\"";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"site_theme") != "dark") {
output += " selected";
;
}
output += ">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"light"), env.opts.autoescape);
output += "</option><option value=\"dark\"";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"site_theme") == "dark") {
output += " selected";
;
}
output += ">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"dark"), env.opts.autoescape);
output += "</option></select></label>\n  </div>\n  <h2>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"images"), env.opts.autoescape);
output += "</h2>\n  <div class=\"img-row\">\n";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"site_logo")) {
output += "<img src=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"site_logo"), env.opts.autoescape);
output += "\" alt=\"\" class=\"thumb\">";
;
}
output += "    <label>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"logo"), env.opts.autoescape);
output += "<input type=\"file\" name=\"site_logo\" accept=\"image/*\"></label>\n";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"site_logo")) {
output += "<label class=\"check\"><input type=\"checkbox\" name=\"remove_site_logo\" value=\"1\"> ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"remove_photo"), env.opts.autoescape);
output += "</label>";
;
}
output += "  </div>\n  <div class=\"img-row\">\n";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"site_hero_image")) {
output += "<img src=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"site_hero_image"), env.opts.autoescape);
output += "\" alt=\"\" class=\"thumb wide\">";
;
}
output += "    <label>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"hero"), env.opts.autoescape);
output += "<input type=\"file\" name=\"site_hero_image\" accept=\"image/*\"></label>\n";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"site_hero_image")) {
output += "<label class=\"check\"><input type=\"checkbox\" name=\"remove_site_hero_image\" value=\"1\"> ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"remove_photo"), env.opts.autoescape);
output += "</label>";
;
}
output += "  </div>\n  <h2>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"sections_shown"), env.opts.autoescape);
output += "</h2>\n  <div class=\"checks col\">\n    <label><input type=\"checkbox\" name=\"site_show_gallery\" value=\"1\"";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"site_show_gallery") != "0") {
output += " checked";
;
}
output += "> ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"show_gallery"), env.opts.autoescape);
output += "</label>\n    <label><input type=\"checkbox\" name=\"site_show_reviews\" value=\"1\"";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"site_show_reviews") != "0") {
output += " checked";
;
}
output += "> ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"show_reviews"), env.opts.autoescape);
output += "</label>\n    <label><input type=\"checkbox\" name=\"site_show_inquiry\" value=\"1\"";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"site_show_inquiry") != "0") {
output += " checked";
;
}
output += "> ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"show_inquiry"), env.opts.autoescape);
output += "</label>\n    <label><input type=\"checkbox\" name=\"site_preview\" value=\"1\"";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"site_preview") == "1") {
output += " checked";
;
}
output += "> ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"preview_ribbon"), env.opts.autoescape);
output += "</label>\n  </div>\n  <button class=\"btn btn-big\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"save"), env.opts.autoescape);
output += "</button>\n</form>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_title: b_title,
b_content: b_content,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["admin/attivita.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("admin/base.html", true, "admin/attivita.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
output += t_4;
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_7,t_6) {
if(t_7) { cb(t_7); return; }
output += t_6;
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_title(env, context, frame, runtime, cb) {
var lineno = 1;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"nav_business"), env.opts.autoescape);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "<h1>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"nav_business"), env.opts.autoescape);
output += "</h1>\n<form class=\"panel form\" method=\"post\" action=\"/admin/attivita\">\n  <label>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"business_name"), env.opts.autoescape);
output += "<input name=\"business_name\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"business_name"), env.opts.autoescape);
output += "\" required maxlength=\"80\"></label>\n  <label>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"about_text"), env.opts.autoescape);
output += "<textarea name=\"about_text\" rows=\"6\" maxlength=\"2000\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"about_text"), env.opts.autoescape);
output += "</textarea></label>\n  <p class=\"muted small\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"about_hint"), env.opts.autoescape);
output += "</p>\n  <div class=\"img-row\">\n";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"about_image")) {
output += "<img src=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"about_image"), env.opts.autoescape);
output += "\" alt=\"\" class=\"thumb\">";
;
}
output += "    <label>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"about_image"), env.opts.autoescape);
output += "<input type=\"file\" name=\"about_image\" accept=\"image/*\"></label>\n";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"about_image")) {
output += "<label class=\"check\"><input type=\"checkbox\" name=\"remove_about_image\" value=\"1\"> ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"remove_photo"), env.opts.autoescape);
output += "</label>";
;
}
output += "  </div>\n  <h2>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"contacts"), env.opts.autoescape);
output += "</h2>\n  <div class=\"two\">\n    <label>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"address"), env.opts.autoescape);
output += "<input name=\"address\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"address"), env.opts.autoescape);
output += "\" maxlength=\"200\"></label>\n    <label>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"area"), env.opts.autoescape);
output += "<input name=\"site_area\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"site_area"), env.opts.autoescape);
output += "\" maxlength=\"200\"></label>\n    <label>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"phone"), env.opts.autoescape);
output += "<input name=\"contact_phone\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"contact_phone"), env.opts.autoescape);
output += "\" maxlength=\"40\"></label>\n    <label>WhatsApp<input name=\"contact_whatsapp\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"contact_whatsapp"), env.opts.autoescape);
output += "\" maxlength=\"40\"></label>\n    <label>Email<input name=\"contact_email\" type=\"email\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"contact_email"), env.opts.autoescape);
output += "\" maxlength=\"120\"></label>\n    <label>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"website"), env.opts.autoescape);
output += "<input name=\"website\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"website"), env.opts.autoescape);
output += "\" maxlength=\"200\"></label>\n    <label>Instagram<input name=\"instagram\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"instagram"), env.opts.autoescape);
output += "\" maxlength=\"200\"></label>\n    <label>Facebook<input name=\"facebook\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"facebook"), env.opts.autoescape);
output += "\" maxlength=\"200\"></label>\n    <label>TikTok<input name=\"tiktok\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"tiktok"), env.opts.autoescape);
output += "\" maxlength=\"200\"></label>\n  </div>\n  <label>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"wa_message"), env.opts.autoescape);
output += "<input name=\"site_whatsapp_message\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"site_whatsapp_message"), env.opts.autoescape);
output += "\" maxlength=\"300\"></label>\n  <div class=\"two\">\n    <label>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"lat"), env.opts.autoescape);
output += "<input name=\"site_geo_lat\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"site_geo_lat"), env.opts.autoescape);
output += "\" inputmode=\"decimal\"></label>\n    <label>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"lng"), env.opts.autoescape);
output += "<input name=\"site_geo_lng\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"site_geo_lng"), env.opts.autoescape);
output += "\" inputmode=\"decimal\"></label>\n  </div>\n  <p class=\"muted small\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"map_hint"), env.opts.autoescape);
output += "</p>\n  <button class=\"btn btn-big\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"save"), env.opts.autoescape);
output += "</button>\n</form>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_title: b_title,
b_content: b_content,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["admin/base.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
output += "<!doctype html>\n<html lang=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "lang"), env.opts.autoescape);
output += "\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<meta name=\"robots\" content=\"noindex, nofollow\">\n<title>";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_2,t_1) {
if(t_2) { cb(t_2); return; }
output += t_1;
output += " · ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"business_name"), env.opts.autoescape);
output += "</title>\n<style>:root{--primary:";
output += runtime.suppressValue(runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "st")),"colors")),"accent"), env.opts.autoescape);
output += "}</style>\n<link rel=\"stylesheet\" href=\"demo/admin.css\">\n</head>\n<body class=\"";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("body_class"))(env, context, frame, runtime, function(t_4,t_3) {
if(t_4) { cb(t_4); return; }
output += t_3;
output += "\">\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("bar"))(env, context, frame, runtime, function(t_6,t_5) {
if(t_6) { cb(t_6); return; }
output += t_5;
if(runtime.contextOrFrameLookup(context, frame, "flash")) {
output += "<p class=\"flash\" role=\"status\">";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "flash"), env.opts.autoescape);
output += "</p>";
;
}
output += "<main class=\"main\">";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_8,t_7) {
if(t_8) { cb(t_8); return; }
output += t_7;
output += "</main>\n</body>\n</html>\n";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_title(env, context, frame, runtime, cb) {
var lineno = 6;
var colno = 10;
var output = "";
try {
var frame = frame.push(true);
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"dashboard"), env.opts.autoescape);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_body_class(env, context, frame, runtime, cb) {
var lineno = 10;
var colno = 16;
var output = "";
try {
var frame = frame.push(true);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_bar(env, context, frame, runtime, cb) {
var lineno = 11;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "<header class=\"bar\">\n  <a class=\"logo\" href=\"/admin\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"business_name"), env.opts.autoescape);
output += "</a>\n  <nav class=\"tabs\" aria-label=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"sections"), env.opts.autoescape);
output += "\">\n";
frame = frame.push();
var t_11 = [["/admin",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"nav_calendar"),runtime.contextOrFrameLookup(context, frame, "pending")],["/admin/richieste",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"nav_requests"),runtime.contextOrFrameLookup(context, frame, "unread")],["/admin/attivita",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"nav_business"),0],["/admin/testi",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"nav_texts"),0],["/admin/aspetto",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"nav_look"),0],["/admin/servizi",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"nav_services"),0],["/admin/orari",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"nav_hours"),0],["/admin/galleria",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"nav_gallery"),0],["/admin/recensioni",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"nav_reviews"),0],["/admin/regole",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"nav_rules"),0]];
if(t_11) {t_11 = runtime.fromIterator(t_11);
var t_9;
if(runtime.isArray(t_11)) {
var t_10 = t_11.length;
for(t_9=0; t_9 < t_11.length; t_9++) {
var t_12 = t_11[t_9][0];
frame.set("[object Object]", t_11[t_9][0]);
var t_13 = t_11[t_9][1];
frame.set("[object Object]", t_11[t_9][1]);
var t_14 = t_11[t_9][2];
frame.set("[object Object]", t_11[t_9][2]);
frame.set("loop.index", t_9 + 1);
frame.set("loop.index0", t_9);
frame.set("loop.revindex", t_10 - t_9);
frame.set("loop.revindex0", t_10 - t_9 - 1);
frame.set("loop.first", t_9 === 0);
frame.set("loop.last", t_9 === t_10 - 1);
frame.set("loop.length", t_10);
output += "      <a href=\"";
output += runtime.suppressValue(t_12, env.opts.autoescape);
output += "\"";
if(runtime.contextOrFrameLookup(context, frame, "path") == t_12 || (t_12 != "/admin" && (lineno = 20, colno = 82, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "path")),"indexOf"), "path[\"indexOf\"]", context, [t_12])) == 0)) {
output += " aria-current=\"page\"";
;
}
output += ">";
output += runtime.suppressValue(t_13, env.opts.autoescape);
if(t_14) {
output += " <span class=\"badge\">";
output += runtime.suppressValue(t_14, env.opts.autoescape);
output += "</span>";
;
}
output += "</a>\n";
;
}
} else {
t_9 = -1;
var t_10 = runtime.keys(t_11).length;
for(var t_15 in t_11) {
t_9++;
var t_16 = t_11[t_15];
frame.set("href", t_15);
frame.set("label", t_16);
frame.set("loop.index", t_9 + 1);
frame.set("loop.index0", t_9);
frame.set("loop.revindex", t_10 - t_9);
frame.set("loop.revindex0", t_10 - t_9 - 1);
frame.set("loop.first", t_9 === 0);
frame.set("loop.last", t_9 === t_10 - 1);
frame.set("loop.length", t_10);
output += "      <a href=\"";
output += runtime.suppressValue(t_15, env.opts.autoescape);
output += "\"";
if(runtime.contextOrFrameLookup(context, frame, "path") == t_15 || (t_15 != "/admin" && (lineno = 20, colno = 82, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "path")),"indexOf"), "path[\"indexOf\"]", context, [t_15])) == 0)) {
output += " aria-current=\"page\"";
;
}
output += ">";
output += runtime.suppressValue(t_16, env.opts.autoescape);
if(t_14) {
output += " <span class=\"badge\">";
output += runtime.suppressValue(t_14, env.opts.autoescape);
output += "</span>";
;
}
output += "</a>\n";
;
}
}
}
frame = frame.pop();
output += "  </nav>\n  <div class=\"who\">\n    <a class=\"btn btn-small btn-ghost\" href=\"/\" target=\"_blank\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"view_site"), env.opts.autoescape);
output += "</a>\n    <form method=\"post\" action=\"/admin/logout\"><button class=\"btn btn-small btn-ghost\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"logout"), env.opts.autoescape);
output += "</button></form>\n  </div>\n</header>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 30;
var colno = 22;
var output = "";
try {
var frame = frame.push(true);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_title: b_title,
b_body_class: b_body_class,
b_bar: b_bar,
b_content: b_content,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["admin/calendario.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("admin/base.html", true, "admin/calendario.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
output += t_4;
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_7,t_6) {
if(t_7) { cb(t_7); return; }
output += t_6;
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_title(env, context, frame, runtime, cb) {
var lineno = 1;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"nav_calendar"), env.opts.autoescape);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
if(env.getFilter("length").call(context, runtime.contextOrFrameLookup(context, frame, "pending_list"))) {
output += "<section class=\"panel warn\">\n  <h2>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"to_confirm"), env.opts.autoescape);
output += " (";
output += runtime.suppressValue(env.getFilter("length").call(context, runtime.contextOrFrameLookup(context, frame, "pending_list")), env.opts.autoescape);
output += ")</h2>\n  <ul class=\"agenda\">\n";
frame = frame.push();
var t_10 = runtime.contextOrFrameLookup(context, frame, "pending_list");
if(t_10) {t_10 = runtime.fromIterator(t_10);
var t_9 = t_10.length;
for(var t_8=0; t_8 < t_10.length; t_8++) {
var t_11 = t_10[t_8];
frame.set("b", t_11);
frame.set("loop.index", t_8 + 1);
frame.set("loop.index0", t_8);
frame.set("loop.revindex", t_9 - t_8);
frame.set("loop.revindex0", t_9 - t_8 - 1);
frame.set("loop.first", t_8 === 0);
frame.set("loop.last", t_8 === t_9 - 1);
frame.set("loop.length", t_9);
output += "    <li class=\"appt s-";
output += runtime.suppressValue(runtime.memberLookup((t_11),"status"), env.opts.autoescape);
output += "\">\n      <div><strong>";
output += runtime.suppressValue(env.getFilter("sl").call(context, runtime.memberLookup((t_11),"day"),8,10), env.opts.autoescape);
output += "/";
output += runtime.suppressValue(env.getFilter("sl").call(context, runtime.memberLookup((t_11),"day"),5,7), env.opts.autoescape);
output += " · ";
output += runtime.suppressValue(runtime.memberLookup((t_11),"time"), env.opts.autoescape);
output += "</strong> ";
output += runtime.suppressValue(runtime.memberLookup((t_11),"service_name"), env.opts.autoescape);
output += "<br>";
output += runtime.suppressValue(runtime.memberLookup((t_11),"customer_name"), env.opts.autoescape);
output += " · <a href=\"tel:";
output += runtime.suppressValue(runtime.memberLookup((t_11),"customer_phone"), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(runtime.memberLookup((t_11),"customer_phone"), env.opts.autoescape);
output += "</a>";
if(runtime.memberLookup((t_11),"notes")) {
output += "<br><em>";
output += runtime.suppressValue(runtime.memberLookup((t_11),"notes"), env.opts.autoescape);
output += "</em>";
;
}
output += "</div>\n      <form class=\"inline\" method=\"post\" action=\"/admin/appuntamenti\"><input type=\"hidden\" name=\"id\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_11),"id"), env.opts.autoescape);
output += "\">\n        <button class=\"btn btn-small\" name=\"status\" value=\"confirmed\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"confirm"), env.opts.autoescape);
output += "</button>\n        <button class=\"btn btn-small btn-ghost\" name=\"status\" value=\"rejected\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"reject"), env.opts.autoescape);
output += "</button></form>\n    </li>\n";
;
}
}
frame = frame.pop();
output += "  </ul>\n</section>\n";
;
}
output += "\n<div class=\"cal-wrap\">\n<section class=\"panel cal\">\n  <div class=\"cal-head\">\n    <a class=\"btn btn-small btn-ghost\" href=\"/admin?mese=";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "prev"), env.opts.autoescape);
output += "\" aria-label=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"prev_month"), env.opts.autoescape);
output += "\">←</a>\n    <h1>";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "month_label"), env.opts.autoescape);
output += "</h1>\n    <a class=\"btn btn-small btn-ghost\" href=\"/admin?mese=";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "next"), env.opts.autoescape);
output += "\" aria-label=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"next_month"), env.opts.autoescape);
output += "\">→</a>\n  </div>\n  <div class=\"grid7 dow\">";
frame = frame.push();
var t_14 = runtime.contextOrFrameLookup(context, frame, "weekdays");
if(t_14) {t_14 = runtime.fromIterator(t_14);
var t_13 = t_14.length;
for(var t_12=0; t_12 < t_14.length; t_12++) {
var t_15 = t_14[t_12];
frame.set("w", t_15);
frame.set("loop.index", t_12 + 1);
frame.set("loop.index0", t_12);
frame.set("loop.revindex", t_13 - t_12);
frame.set("loop.revindex0", t_13 - t_12 - 1);
frame.set("loop.first", t_12 === 0);
frame.set("loop.last", t_12 === t_13 - 1);
frame.set("loop.length", t_13);
output += "<span>";
output += runtime.suppressValue(t_15, env.opts.autoescape);
output += "</span>";
;
}
}
frame = frame.pop();
output += "</div>\n";
frame = frame.push();
var t_18 = runtime.contextOrFrameLookup(context, frame, "weeks");
if(t_18) {t_18 = runtime.fromIterator(t_18);
var t_17 = t_18.length;
for(var t_16=0; t_16 < t_18.length; t_16++) {
var t_19 = t_18[t_16];
frame.set("week", t_19);
frame.set("loop.index", t_16 + 1);
frame.set("loop.index0", t_16);
frame.set("loop.revindex", t_17 - t_16);
frame.set("loop.revindex0", t_17 - t_16 - 1);
frame.set("loop.first", t_16 === 0);
frame.set("loop.last", t_16 === t_17 - 1);
frame.set("loop.length", t_17);
output += "  <div class=\"grid7\">\n";
frame = frame.push();
var t_22 = t_19;
if(t_22) {t_22 = runtime.fromIterator(t_22);
var t_21 = t_22.length;
for(var t_20=0; t_20 < t_22.length; t_20++) {
var t_23 = t_22[t_20];
frame.set("d", t_23);
frame.set("loop.index", t_20 + 1);
frame.set("loop.index0", t_20);
frame.set("loop.revindex", t_21 - t_20);
frame.set("loop.revindex0", t_21 - t_20 - 1);
frame.set("loop.first", t_20 === 0);
frame.set("loop.last", t_20 === t_21 - 1);
frame.set("loop.length", t_21);
output += "    <a class=\"cell";
if(runtime.memberLookup((t_23),"out")) {
output += " out";
;
}
if(runtime.memberLookup((t_23),"today")) {
output += " today";
;
}
if(runtime.memberLookup((t_23),"selected")) {
output += " sel";
;
}
if(runtime.memberLookup((t_23),"closed")) {
output += " closed";
;
}
output += "\" href=\"/admin?giorno=";
output += runtime.suppressValue(runtime.memberLookup((t_23),"day"), env.opts.autoescape);
output += "\">\n      <span class=\"num\">";
output += runtime.suppressValue(runtime.memberLookup((t_23),"num"), env.opts.autoescape);
if(runtime.memberLookup((t_23),"pending")) {
output += " <i class=\"dot\" title=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"to_confirm"), env.opts.autoescape);
output += "\"></i>";
;
}
output += "</span>\n";
frame = frame.push();
var t_26 = runtime.memberLookup((t_23),"items");
if(t_26) {t_26 = runtime.fromIterator(t_26);
var t_25 = t_26.length;
for(var t_24=0; t_24 < t_26.length; t_24++) {
var t_27 = t_26[t_24];
frame.set("b", t_27);
frame.set("loop.index", t_24 + 1);
frame.set("loop.index0", t_24);
frame.set("loop.revindex", t_25 - t_24);
frame.set("loop.revindex0", t_25 - t_24 - 1);
frame.set("loop.first", t_24 === 0);
frame.set("loop.last", t_24 === t_25 - 1);
frame.set("loop.length", t_25);
output += "<span class=\"ev s-";
output += runtime.suppressValue(runtime.memberLookup((t_27),"status"), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(runtime.memberLookup((t_27),"time"), env.opts.autoescape);
output += " ";
output += runtime.suppressValue(runtime.memberLookup((t_27),"customer_name"), env.opts.autoescape);
output += "</span>";
;
}
}
frame = frame.pop();
if(runtime.memberLookup((t_23),"more")) {
output += "<span class=\"more\">+";
output += runtime.suppressValue(runtime.memberLookup((t_23),"more"), env.opts.autoescape);
output += "</span>";
;
}
if(runtime.memberLookup((t_23),"count")) {
output += "<span class=\"count\">";
output += runtime.suppressValue(runtime.memberLookup((t_23),"count"), env.opts.autoescape);
output += "</span>";
;
}
output += "    </a>\n";
;
}
}
frame = frame.pop();
output += "  </div>\n";
;
}
}
frame = frame.pop();
output += "  <p class=\"legend\"><span class=\"ev s-pending\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"st_pending"), env.opts.autoescape);
output += "</span><span class=\"ev s-confirmed\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"st_confirmed"), env.opts.autoescape);
output += "</span><span class=\"ev s-completed\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"st_completed"), env.opts.autoescape);
output += "</span><span class=\"ev s-no_show\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"st_no_show"), env.opts.autoescape);
output += "</span></p>\n</section>\n\n<section class=\"panel day\">\n  <h2>";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "day_label"), env.opts.autoescape);
output += "</h2>\n  <p class=\"muted small\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"hours_that_day"), env.opts.autoescape);
output += ": ";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "day_hours"), env.opts.autoescape);
output += "</p>\n";
if(env.getFilter("length").call(context, runtime.contextOrFrameLookup(context, frame, "agenda"))) {
output += "  <ul class=\"agenda\">\n";
frame = frame.push();
var t_30 = runtime.contextOrFrameLookup(context, frame, "agenda");
if(t_30) {t_30 = runtime.fromIterator(t_30);
var t_29 = t_30.length;
for(var t_28=0; t_28 < t_30.length; t_28++) {
var t_31 = t_30[t_28];
frame.set("b", t_31);
frame.set("loop.index", t_28 + 1);
frame.set("loop.index0", t_28);
frame.set("loop.revindex", t_29 - t_28);
frame.set("loop.revindex0", t_29 - t_28 - 1);
frame.set("loop.first", t_28 === 0);
frame.set("loop.last", t_28 === t_29 - 1);
frame.set("loop.length", t_29);
output += "    <li class=\"appt s-";
output += runtime.suppressValue(runtime.memberLookup((t_31),"status"), env.opts.autoescape);
output += "\">\n      <div>\n        <strong>";
output += runtime.suppressValue(runtime.memberLookup((t_31),"time"), env.opts.autoescape);
output += "–";
output += runtime.suppressValue(runtime.memberLookup((t_31),"end"), env.opts.autoescape);
output += "</strong> ";
output += runtime.suppressValue(runtime.memberLookup((t_31),"service_name"), env.opts.autoescape);
if(runtime.memberLookup((t_31),"price_text")) {
output += " · ";
output += runtime.suppressValue(runtime.memberLookup((t_31),"price_text"), env.opts.autoescape);
;
}
output += "<br>\n        ";
output += runtime.suppressValue(runtime.memberLookup((t_31),"customer_name"), env.opts.autoescape);
if(runtime.memberLookup((t_31),"customer_phone")) {
output += " · <a href=\"tel:";
output += runtime.suppressValue(runtime.memberLookup((t_31),"customer_phone"), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(runtime.memberLookup((t_31),"customer_phone"), env.opts.autoescape);
output += "</a>";
;
}
if(runtime.memberLookup((t_31),"customer_email")) {
output += "<br><a href=\"mailto:";
output += runtime.suppressValue(runtime.memberLookup((t_31),"customer_email"), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(runtime.memberLookup((t_31),"customer_email"), env.opts.autoescape);
output += "</a>";
;
}
if(runtime.memberLookup((t_31),"notes")) {
output += "<br><em>";
output += runtime.suppressValue(runtime.memberLookup((t_31),"notes"), env.opts.autoescape);
output += "</em>";
;
}
output += "        <br><span class=\"muted small\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"code_booking"), env.opts.autoescape);
output += " ";
output += runtime.suppressValue(runtime.memberLookup((t_31),"code"), env.opts.autoescape);
output += " · ";
output += runtime.suppressValue((runtime.memberLookup((t_31),"source") == "site"?runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"from_site"):runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"from_admin")), env.opts.autoescape);
output += "</span>\n      </div>\n      <form class=\"inline\" method=\"post\" action=\"/admin/appuntamenti\"><input type=\"hidden\" name=\"id\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_31),"id"), env.opts.autoescape);
output += "\">\n        <select name=\"status\" onchange=\"this.form.submit()\" aria-label=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"status"), env.opts.autoescape);
output += "\">";
frame = frame.push();
var t_34 = runtime.contextOrFrameLookup(context, frame, "STATUS");
if(t_34) {t_34 = runtime.fromIterator(t_34);
var t_33 = t_34.length;
for(var t_32=0; t_32 < t_34.length; t_32++) {
var t_35 = t_34[t_32];
frame.set("k", t_35);
frame.set("loop.index", t_32 + 1);
frame.set("loop.index0", t_32);
frame.set("loop.revindex", t_33 - t_32);
frame.set("loop.revindex0", t_33 - t_32 - 1);
frame.set("loop.first", t_32 === 0);
frame.set("loop.last", t_32 === t_33 - 1);
frame.set("loop.length", t_33);
output += "<option value=\"";
output += runtime.suppressValue(t_35, env.opts.autoescape);
output += "\"";
if(t_35 == runtime.memberLookup((t_31),"status")) {
output += " selected";
;
}
output += ">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"st_" + t_35), env.opts.autoescape);
output += "</option>";
;
}
}
frame = frame.pop();
output += "</select>\n      </form>\n    </li>\n";
;
}
}
frame = frame.pop();
output += "  </ul>\n";
;
}
else {
output += "<p class=\"muted\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"no_appointments"), env.opts.autoescape);
output += "</p>";
;
}
output += "\n";
if(env.getFilter("length").call(context, runtime.contextOrFrameLookup(context, frame, "services"))) {
output += "  <details class=\"add\"";
if(!env.getFilter("length").call(context, runtime.contextOrFrameLookup(context, frame, "agenda"))) {
output += " open";
;
}
output += ">\n    <summary>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"add_appointment"), env.opts.autoescape);
output += "</summary>\n    <form class=\"form\" method=\"post\" action=\"/admin/appuntamenti\">\n      <input type=\"hidden\" name=\"action\" value=\"add\">\n      <div class=\"two\">\n        <label>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"day"), env.opts.autoescape);
output += "<input type=\"date\" name=\"day\" value=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "day"), env.opts.autoescape);
output += "\" required></label>\n        <label>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"time"), env.opts.autoescape);
output += "<input type=\"time\" name=\"time\" value=\"10:00\" step=\"300\" required></label>\n      </div>\n      <label>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"service"), env.opts.autoescape);
output += "<select name=\"service_id\">";
frame = frame.push();
var t_38 = runtime.contextOrFrameLookup(context, frame, "services");
if(t_38) {t_38 = runtime.fromIterator(t_38);
var t_37 = t_38.length;
for(var t_36=0; t_36 < t_38.length; t_36++) {
var t_39 = t_38[t_36];
frame.set("x", t_39);
frame.set("loop.index", t_36 + 1);
frame.set("loop.index0", t_36);
frame.set("loop.revindex", t_37 - t_36);
frame.set("loop.revindex0", t_37 - t_36 - 1);
frame.set("loop.first", t_36 === 0);
frame.set("loop.last", t_36 === t_37 - 1);
frame.set("loop.length", t_37);
output += "<option value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_39),"id"), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(runtime.memberLookup((t_39),"name"), env.opts.autoescape);
output += "</option>";
;
}
}
frame = frame.pop();
output += "</select></label>\n      <div class=\"two\">\n        <label>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"customer"), env.opts.autoescape);
output += "<input name=\"name\" required maxlength=\"80\"></label>\n        <label>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"phone"), env.opts.autoescape);
output += "<input name=\"phone\" type=\"tel\" maxlength=\"40\"></label>\n      </div>\n      <label>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"notes"), env.opts.autoescape);
output += "<input name=\"notes\" maxlength=\"300\"></label>\n      <button class=\"btn\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"add"), env.opts.autoescape);
output += "</button>\n    </form>\n  </details>\n";
;
}
output += "</section>\n</div>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_title: b_title,
b_content: b_content,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["admin/galleria.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("admin/base.html", true, "admin/galleria.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
output += t_4;
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_7,t_6) {
if(t_7) { cb(t_7); return; }
output += t_6;
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_title(env, context, frame, runtime, cb) {
var lineno = 1;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"nav_gallery"), env.opts.autoescape);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "<h1>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"nav_gallery"), env.opts.autoescape);
output += "</h1>\n<form class=\"panel form\" method=\"post\" action=\"/admin/galleria\">\n  <input type=\"hidden\" name=\"action\" value=\"add\">\n  <h2>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"add_photo"), env.opts.autoescape);
output += "</h2>\n  <div class=\"three\">\n    <label>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"photo"), env.opts.autoescape);
output += "<input type=\"file\" name=\"image\" accept=\"image/*\" required></label>\n    <label>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"alt"), env.opts.autoescape);
output += "<input name=\"alt\" maxlength=\"200\"></label>\n";
if(runtime.contextOrFrameLookup(context, frame, "has_cats")) {
output += "<label>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"category"), env.opts.autoescape);
output += "<input name=\"category\" list=\"cats\" maxlength=\"30\"></label>";
;
}
output += "  </div>\n  <datalist id=\"cats\">";
frame = frame.push();
var t_10 = runtime.contextOrFrameLookup(context, frame, "cats");
if(t_10) {t_10 = runtime.fromIterator(t_10);
var t_9 = t_10.length;
for(var t_8=0; t_8 < t_10.length; t_8++) {
var t_11 = t_10[t_8];
frame.set("c", t_11);
frame.set("loop.index", t_8 + 1);
frame.set("loop.index0", t_8);
frame.set("loop.revindex", t_9 - t_8);
frame.set("loop.revindex0", t_9 - t_8 - 1);
frame.set("loop.first", t_8 === 0);
frame.set("loop.last", t_8 === t_9 - 1);
frame.set("loop.length", t_9);
output += "<option value=\"";
output += runtime.suppressValue(t_11, env.opts.autoescape);
output += "\">";
;
}
}
frame = frame.pop();
output += "</datalist>\n  <button class=\"btn\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"add"), env.opts.autoescape);
output += "</button>\n</form>\n<div class=\"gal\">\n";
frame = frame.push();
var t_14 = runtime.contextOrFrameLookup(context, frame, "items");
if(t_14) {t_14 = runtime.fromIterator(t_14);
var t_13 = t_14.length;
for(var t_12=0; t_12 < t_14.length; t_12++) {
var t_15 = t_14[t_12];
frame.set("g", t_15);
frame.set("loop.index", t_12 + 1);
frame.set("loop.index0", t_12);
frame.set("loop.revindex", t_13 - t_12);
frame.set("loop.revindex0", t_13 - t_12 - 1);
frame.set("loop.first", t_12 === 0);
frame.set("loop.last", t_12 === t_13 - 1);
frame.set("loop.length", t_13);
output += "  <form class=\"panel gal-item";
if(!runtime.memberLookup((t_15),"visible")) {
output += " off";
;
}
output += "\" method=\"post\" action=\"/admin/galleria\">\n    <input type=\"hidden\" name=\"id\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_15),"id"), env.opts.autoescape);
output += "\">\n    <img src=\"";
output += runtime.suppressValue(runtime.memberLookup((t_15),"image_url"), env.opts.autoescape);
output += "\" alt=\"";
output += runtime.suppressValue(runtime.memberLookup((t_15),"alt"), env.opts.autoescape);
output += "\" loading=\"lazy\">\n    <label>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"alt"), env.opts.autoescape);
output += "<input name=\"alt\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_15),"alt"), env.opts.autoescape);
output += "\" maxlength=\"200\"></label>\n";
if(runtime.contextOrFrameLookup(context, frame, "has_cats")) {
output += "<label>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"category"), env.opts.autoescape);
output += "<input name=\"category\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_15),"category") || "", env.opts.autoescape);
output += "\" list=\"cats\" maxlength=\"30\"></label>";
;
}
output += "    <label>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"order"), env.opts.autoescape);
output += "<input name=\"sort_order\" type=\"number\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_15),"sort_order"), env.opts.autoescape);
output += "\"></label>\n    <div class=\"row\">\n      <button class=\"btn btn-small\" name=\"action\" value=\"save\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"save"), env.opts.autoescape);
output += "</button>\n      <button class=\"btn btn-small btn-ghost\" name=\"action\" value=\"toggle\">";
output += runtime.suppressValue((runtime.memberLookup((t_15),"visible")?runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"hide"):runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"show")), env.opts.autoescape);
output += "</button>\n      <button class=\"btn btn-small btn-danger\" name=\"action\" value=\"delete\" onclick=\"return confirm('";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"delete_confirm"), env.opts.autoescape);
output += "')\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"delete"), env.opts.autoescape);
output += "</button>\n    </div>\n  </form>\n";
;
}
}
frame = frame.pop();
output += "</div>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_title: b_title,
b_content: b_content,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["admin/login.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("admin/base.html", true, "admin/login.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
output += t_4;
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("body_class"))(env, context, frame, runtime, function(t_7,t_6) {
if(t_7) { cb(t_7); return; }
output += t_6;
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("bar"))(env, context, frame, runtime, function(t_9,t_8) {
if(t_9) { cb(t_9); return; }
output += t_8;
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_11,t_10) {
if(t_11) { cb(t_11); return; }
output += t_10;
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_title(env, context, frame, runtime, cb) {
var lineno = 1;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"login"), env.opts.autoescape);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_body_class(env, context, frame, runtime, cb) {
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "login";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_bar(env, context, frame, runtime, cb) {
var lineno = 3;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 4;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "<form class=\"panel login-box form\" method=\"post\" action=\"/admin/login\">\n  <h1>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"business_name"), env.opts.autoescape);
output += "</h1>\n  <p class=\"muted\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"login_intro"), env.opts.autoescape);
output += "</p>\n  <label>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"code_label"), env.opts.autoescape);
output += "<input name=\"code\" type=\"password\" required autocomplete=\"current-password\" autofocus></label>\n  <button class=\"btn btn-big\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"login"), env.opts.autoescape);
output += "</button>\n  <p class=\"hint\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"demo_code_hint"), env.opts.autoescape);
output += "</p>\n  <p class=\"muted small\"><a href=\"/\">← ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"view_site"), env.opts.autoescape);
output += "</a></p>\n</form>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_title: b_title,
b_body_class: b_body_class,
b_bar: b_bar,
b_content: b_content,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["admin/orari.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("admin/base.html", true, "admin/orari.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
output += t_4;
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_7,t_6) {
if(t_7) { cb(t_7); return; }
output += t_6;
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_title(env, context, frame, runtime, cb) {
var lineno = 1;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"nav_hours"), env.opts.autoescape);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "<h1>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"nav_hours"), env.opts.autoescape);
output += "</h1>\n<form class=\"panel form\" method=\"post\" action=\"/admin/orari\">\n  <table class=\"list hours-edit\">\n    <thead><tr><th></th><th>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"closed"), env.opts.autoescape);
output += "</th><th>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"opens"), env.opts.autoescape);
output += "</th><th>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"closes"), env.opts.autoescape);
output += "</th><th>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"break"), env.opts.autoescape);
output += "</th></tr></thead>\n    <tbody>\n";
frame = frame.push();
var t_10 = runtime.contextOrFrameLookup(context, frame, "rows");
if(t_10) {t_10 = runtime.fromIterator(t_10);
var t_9 = t_10.length;
for(var t_8=0; t_8 < t_10.length; t_8++) {
var t_11 = t_10[t_8];
frame.set("h", t_11);
frame.set("loop.index", t_8 + 1);
frame.set("loop.index0", t_8);
frame.set("loop.revindex", t_9 - t_8);
frame.set("loop.revindex0", t_9 - t_8 - 1);
frame.set("loop.first", t_8 === 0);
frame.set("loop.last", t_8 === t_9 - 1);
frame.set("loop.length", t_9);
output += "      <tr><th>";
output += runtime.suppressValue(runtime.memberLookup((t_11),"name"), env.opts.autoescape);
output += "</th>\n        <td><input type=\"checkbox\" name=\"closed_";
output += runtime.suppressValue(runtime.memberLookup((t_11),"weekday"), env.opts.autoescape);
output += "\" value=\"1\"";
if(runtime.memberLookup((t_11),"closed")) {
output += " checked";
;
}
output += " aria-label=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"closed"), env.opts.autoescape);
output += " ";
output += runtime.suppressValue(runtime.memberLookup((t_11),"name"), env.opts.autoescape);
output += "\"></td>\n        <td><input type=\"time\" name=\"open_";
output += runtime.suppressValue(runtime.memberLookup((t_11),"weekday"), env.opts.autoescape);
output += "\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_11),"open_time") || "", env.opts.autoescape);
output += "\" aria-label=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"opens"), env.opts.autoescape);
output += "\"></td>\n        <td><input type=\"time\" name=\"close_";
output += runtime.suppressValue(runtime.memberLookup((t_11),"weekday"), env.opts.autoescape);
output += "\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_11),"close_time") || "", env.opts.autoescape);
output += "\" aria-label=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"closes"), env.opts.autoescape);
output += "\"></td>\n        <td><input type=\"time\" name=\"bs_";
output += runtime.suppressValue(runtime.memberLookup((t_11),"weekday"), env.opts.autoescape);
output += "\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_11),"break_start") || "", env.opts.autoescape);
output += "\" aria-label=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"break"), env.opts.autoescape);
output += "\"> – <input type=\"time\" name=\"be_";
output += runtime.suppressValue(runtime.memberLookup((t_11),"weekday"), env.opts.autoescape);
output += "\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_11),"break_end") || "", env.opts.autoescape);
output += "\" aria-label=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"break"), env.opts.autoescape);
output += "\"></td></tr>\n";
;
}
}
frame = frame.pop();
output += "    </tbody>\n  </table>\n  <p class=\"muted small\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"hours_hint"), env.opts.autoescape);
output += "</p>\n  <button class=\"btn btn-big\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"save"), env.opts.autoescape);
output += "</button>\n</form>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_title: b_title,
b_content: b_content,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["admin/recensioni.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("admin/base.html", true, "admin/recensioni.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
output += t_4;
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_7,t_6) {
if(t_7) { cb(t_7); return; }
output += t_6;
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_title(env, context, frame, runtime, cb) {
var lineno = 1;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"nav_reviews"), env.opts.autoescape);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "<h1>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"nav_reviews"), env.opts.autoescape);
output += "</h1>\n<p class=\"muted\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"reviews_hint"), env.opts.autoescape);
output += "</p>\n";
var macro_t_8 = runtime.makeMacro(
["r"], 
[], 
function (l_r, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("r", l_r);
var t_9 = "";t_9 += "  <div class=\"three\">\n    <label>";
t_9 += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"author"), env.opts.autoescape);
t_9 += "<input name=\"author\" value=\"";
t_9 += runtime.suppressValue((l_r?runtime.memberLookup((l_r),"author"):""), env.opts.autoescape);
t_9 += "\" maxlength=\"60\" required></label>\n    <label>";
t_9 += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"stars"), env.opts.autoescape);
t_9 += "<select name=\"rating\">";
frame = frame.push();
var t_12 = [5,4,3,2,1];
if(t_12) {t_12 = runtime.fromIterator(t_12);
var t_11 = t_12.length;
for(var t_10=0; t_10 < t_12.length; t_10++) {
var t_13 = t_12[t_10];
frame.set("n", t_13);
frame.set("loop.index", t_10 + 1);
frame.set("loop.index0", t_10);
frame.set("loop.revindex", t_11 - t_10);
frame.set("loop.revindex0", t_11 - t_10 - 1);
frame.set("loop.first", t_10 === 0);
frame.set("loop.last", t_10 === t_11 - 1);
frame.set("loop.length", t_11);
t_9 += "<option";
if(l_r && runtime.memberLookup((l_r),"rating") == t_13) {
t_9 += " selected";
;
}
t_9 += ">";
t_9 += runtime.suppressValue(t_13, env.opts.autoescape);
t_9 += "</option>";
;
}
}
frame = frame.pop();
t_9 += "</select></label>\n    <label>";
t_9 += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"date"), env.opts.autoescape);
t_9 += "<input type=\"date\" name=\"review_date\" value=\"";
t_9 += runtime.suppressValue((l_r?runtime.memberLookup((l_r),"review_date"):runtime.contextOrFrameLookup(context, frame, "today")), env.opts.autoescape);
t_9 += "\"></label>\n  </div>\n  <label>";
t_9 += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"text"), env.opts.autoescape);
t_9 += "<textarea name=\"text\" rows=\"3\" maxlength=\"800\" required>";
t_9 += runtime.suppressValue((l_r?runtime.memberLookup((l_r),"text"):""), env.opts.autoescape);
t_9 += "</textarea></label>\n  <label class=\"check\"><input type=\"checkbox\" name=\"is_demo\" value=\"1\"";
if(!l_r || runtime.memberLookup((l_r),"is_demo")) {
t_9 += " checked";
;
}
t_9 += "> ";
t_9 += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"is_sample"), env.opts.autoescape);
t_9 += "</label>\n";
;
frame = callerFrame;
return new runtime.SafeString(t_9);
});
context.addExport("fields");
context.setVariable("fields", macro_t_8);
frame = frame.push();
var t_16 = runtime.contextOrFrameLookup(context, frame, "items");
if(t_16) {t_16 = runtime.fromIterator(t_16);
var t_15 = t_16.length;
for(var t_14=0; t_14 < t_16.length; t_14++) {
var t_17 = t_16[t_14];
frame.set("r", t_17);
frame.set("loop.index", t_14 + 1);
frame.set("loop.index0", t_14);
frame.set("loop.revindex", t_15 - t_14);
frame.set("loop.revindex0", t_15 - t_14 - 1);
frame.set("loop.first", t_14 === 0);
frame.set("loop.last", t_14 === t_15 - 1);
frame.set("loop.length", t_15);
output += "<form class=\"panel form";
if(!runtime.memberLookup((t_17),"visible")) {
output += " off";
;
}
output += "\" method=\"post\" action=\"/admin/recensioni\">\n  <input type=\"hidden\" name=\"id\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_17),"id"), env.opts.autoescape);
output += "\">\n  ";
output += runtime.suppressValue((lineno = 17, colno = 11, runtime.callWrap(macro_t_8, "fields", context, [t_17])), env.opts.autoescape);
output += "\n  <div class=\"row\">\n    <button class=\"btn btn-small\" name=\"action\" value=\"save\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"save"), env.opts.autoescape);
output += "</button>\n    <button class=\"btn btn-small btn-ghost\" name=\"action\" value=\"toggle\">";
output += runtime.suppressValue((runtime.memberLookup((t_17),"visible")?runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"hide"):runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"show")), env.opts.autoescape);
output += "</button>\n    <button class=\"btn btn-small btn-danger\" name=\"action\" value=\"delete\" onclick=\"return confirm('";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"delete_confirm"), env.opts.autoescape);
output += "')\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"delete"), env.opts.autoescape);
output += "</button>\n  </div>\n</form>\n";
;
}
}
frame = frame.pop();
output += "<form class=\"panel form\" method=\"post\" action=\"/admin/recensioni\">\n  <input type=\"hidden\" name=\"action\" value=\"add\">\n  <h2>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"add_review"), env.opts.autoescape);
output += "</h2>\n  ";
output += runtime.suppressValue((lineno = 28, colno = 11, runtime.callWrap(macro_t_8, "fields", context, [null])), env.opts.autoescape);
output += "\n  <button class=\"btn\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"add"), env.opts.autoescape);
output += "</button>\n</form>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_title: b_title,
b_content: b_content,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["admin/regole.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("admin/base.html", true, "admin/regole.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
output += t_4;
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_7,t_6) {
if(t_7) { cb(t_7); return; }
output += t_6;
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_title(env, context, frame, runtime, cb) {
var lineno = 1;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"nav_rules"), env.opts.autoescape);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "<h1>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"nav_rules"), env.opts.autoescape);
output += "</h1>\n<form class=\"panel form\" method=\"post\" action=\"/admin/regole\">\n  <div class=\"checks col\"><label><input type=\"checkbox\" name=\"require_approval\" value=\"1\"";
if(runtime.inOperator(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"require_approval"),["1","true","yes"])) {
output += " checked";
;
}
output += "> ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"require_approval"), env.opts.autoescape);
output += "</label></div>\n  <div class=\"two\">\n    <label>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"slot_step"), env.opts.autoescape);
output += "<input type=\"number\" name=\"slot_step_min\" min=\"5\" step=\"5\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"slot_step_min"), env.opts.autoescape);
output += "\"></label>\n    <label>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"capacity"), env.opts.autoescape);
output += "<input type=\"number\" name=\"capacity\" min=\"1\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"capacity"), env.opts.autoescape);
output += "\"></label>\n    <label>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"notice"), env.opts.autoescape);
output += "<input name=\"min_notice_h\" inputmode=\"decimal\" value=\"";
output += runtime.suppressValue(env.getFilter("round").call(context, (env.getFilter("int").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"min_notice_min")) / 60),1), env.opts.autoescape);
output += "\"></label>\n    <label>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"horizon"), env.opts.autoescape);
output += "<input type=\"number\" name=\"booking_horizon_days\" min=\"1\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"booking_horizon_days"), env.opts.autoescape);
output += "\"></label>\n  </div>\n  <button class=\"btn btn-big\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"save"), env.opts.autoescape);
output += "</button>\n</form>\n<form class=\"panel form\" method=\"post\" action=\"/admin/accesso\">\n  <h2>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"access"), env.opts.autoescape);
output += "</h2>\n  <label>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"new_code"), env.opts.autoescape);
output += "<input name=\"new_code\" type=\"password\" minlength=\"4\" required autocomplete=\"new-password\"></label>\n  <button class=\"btn\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"change_code"), env.opts.autoescape);
output += "</button>\n</form>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_title: b_title,
b_content: b_content,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["admin/richieste.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("admin/base.html", true, "admin/richieste.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
output += t_4;
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_7,t_6) {
if(t_7) { cb(t_7); return; }
output += t_6;
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_title(env, context, frame, runtime, cb) {
var lineno = 1;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"nav_requests"), env.opts.autoescape);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "<h1>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"nav_requests"), env.opts.autoescape);
output += "</h1>\n<p class=\"muted\">";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "quote_mode")?runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"requests_intro_quote"):runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"requests_intro")), env.opts.autoescape);
output += "</p>\n";
frame = frame.push();
var t_10 = runtime.contextOrFrameLookup(context, frame, "items");
if(t_10) {t_10 = runtime.fromIterator(t_10);
var t_9 = t_10.length;
for(var t_8=0; t_8 < t_10.length; t_8++) {
var t_11 = t_10[t_8];
frame.set("i", t_11);
frame.set("loop.index", t_8 + 1);
frame.set("loop.index0", t_8);
frame.set("loop.revindex", t_9 - t_8);
frame.set("loop.revindex0", t_9 - t_8 - 1);
frame.set("loop.first", t_8 === 0);
frame.set("loop.last", t_8 === t_9 - 1);
frame.set("loop.length", t_9);
output += "<article class=\"panel req";
if(!runtime.memberLookup((t_11),"read")) {
output += " unread";
;
}
output += "\">\n  <div class=\"cat-head\"><h2>";
output += runtime.suppressValue(runtime.memberLookup((t_11),"name"), env.opts.autoescape);
output += "</h2><span class=\"muted small\">";
output += runtime.suppressValue(runtime.memberLookup((t_11),"created_at"), env.opts.autoescape);
output += "</span></div>\n  <p><a href=\"";
output += runtime.suppressValue(((runtime.inOperator("@",runtime.memberLookup((t_11),"contact"))?"mailto:":"tel:")) + runtime.memberLookup((t_11),"contact"), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(runtime.memberLookup((t_11),"contact"), env.opts.autoescape);
output += "</a></p>\n  <p class=\"msg\">";
output += runtime.suppressValue(runtime.memberLookup((t_11),"message"), env.opts.autoescape);
output += "</p>\n  <form class=\"inline\" method=\"post\" action=\"/admin/richieste\"><input type=\"hidden\" name=\"id\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_11),"id"), env.opts.autoescape);
output += "\">\n";
if(runtime.memberLookup((t_11),"read")) {
output += "<button class=\"btn btn-small btn-ghost\" name=\"action\" value=\"unread\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"mark_unread"), env.opts.autoescape);
output += "</button>\n";
;
}
else {
output += "<button class=\"btn btn-small\" name=\"action\" value=\"read\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"mark_read"), env.opts.autoescape);
output += "</button>";
;
}
output += "    <button class=\"btn btn-small btn-danger\" name=\"action\" value=\"delete\" onclick=\"return confirm('";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"delete_confirm"), env.opts.autoescape);
output += "')\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"delete"), env.opts.autoescape);
output += "</button>\n  </form>\n</article>\n";
;
}
}
if (!t_9) {
output += "<p class=\"panel muted\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"no_requests"), env.opts.autoescape);
output += "</p>\n";
}
frame = frame.pop();
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_title: b_title,
b_content: b_content,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["admin/servizi.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("admin/base.html", true, "admin/servizi.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
output += t_4;
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_7,t_6) {
if(t_7) { cb(t_7); return; }
output += t_6;
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_title(env, context, frame, runtime, cb) {
var lineno = 1;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"nav_services"), env.opts.autoescape);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "<div class=\"cat-head\"><h1>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"nav_services"), env.opts.autoescape);
output += "</h1><a class=\"btn\" href=\"/admin/servizi/0\">+ ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"new_service"), env.opts.autoescape);
output += "</a></div>\n<section class=\"panel\">\n  <table class=\"list\">\n    <thead><tr><th>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"service"), env.opts.autoescape);
output += "</th><th>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"duration"), env.opts.autoescape);
output += "</th><th class=\"num\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"price"), env.opts.autoescape);
output += "</th><th>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"bookable_col"), env.opts.autoescape);
output += "</th><th></th></tr></thead>\n    <tbody>\n";
frame = frame.push();
var t_10 = runtime.contextOrFrameLookup(context, frame, "items");
if(t_10) {t_10 = runtime.fromIterator(t_10);
var t_9 = t_10.length;
for(var t_8=0; t_8 < t_10.length; t_8++) {
var t_11 = t_10[t_8];
frame.set("x", t_11);
frame.set("loop.index", t_8 + 1);
frame.set("loop.index0", t_8);
frame.set("loop.revindex", t_9 - t_8);
frame.set("loop.revindex0", t_9 - t_8 - 1);
frame.set("loop.first", t_8 === 0);
frame.set("loop.last", t_8 === t_9 - 1);
frame.set("loop.length", t_9);
output += "      <tr class=\"";
output += runtime.suppressValue((runtime.memberLookup((t_11),"active")?"":"off"), env.opts.autoescape);
output += "\"><td><strong>";
output += runtime.suppressValue(runtime.memberLookup((t_11),"name"), env.opts.autoescape);
output += "</strong>";
if(!runtime.memberLookup((t_11),"active")) {
output += " <span class=\"pill\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"hidden"), env.opts.autoescape);
output += "</span>";
;
}
output += "<br><span class=\"muted small\">";
output += runtime.suppressValue(env.getFilter("truncate").call(context, runtime.memberLookup((t_11),"description"),90), env.opts.autoescape);
output += "</span></td>\n        <td>";
output += runtime.suppressValue(runtime.memberLookup((t_11),"duration_text"), env.opts.autoescape);
output += "</td><td class=\"num\">";
output += runtime.suppressValue(runtime.memberLookup((t_11),"price_text"), env.opts.autoescape);
output += "</td><td>";
output += runtime.suppressValue((runtime.memberLookup((t_11),"bookable")?runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"yes"):runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"no")), env.opts.autoescape);
output += "</td>\n        <td><a href=\"/admin/servizi/";
output += runtime.suppressValue(runtime.memberLookup((t_11),"id"), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"edit"), env.opts.autoescape);
output += "</a></td></tr>\n";
;
}
}
frame = frame.pop();
output += "    </tbody>\n  </table>\n</section>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_title: b_title,
b_content: b_content,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["admin/servizio.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("admin/base.html", true, "admin/servizio.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
output += t_4;
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_7,t_6) {
if(t_7) { cb(t_7); return; }
output += t_6;
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_title(env, context, frame, runtime, cb) {
var lineno = 1;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "it")?runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "it")),"name"):runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"new_service")), env.opts.autoescape);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "<p><a href=\"/admin/servizi\">← ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"nav_services"), env.opts.autoescape);
output += "</a></p>\n<h1>";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "it")?runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "it")),"name"):runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"new_service")), env.opts.autoescape);
output += "</h1>\n<form class=\"panel form\" method=\"post\" action=\"/admin/servizi/";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "it")?runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "it")),"id"):0), env.opts.autoescape);
output += "\">\n  <label>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"name"), env.opts.autoescape);
output += "<input name=\"name\" value=\"";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "it")?runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "it")),"name"):""), env.opts.autoescape);
output += "\" required maxlength=\"100\"></label>\n  <label>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"description"), env.opts.autoescape);
output += "<textarea name=\"description\" rows=\"3\" maxlength=\"500\">";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "it")?runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "it")),"description"):""), env.opts.autoescape);
output += "</textarea></label>\n  <div class=\"three\">\n    <label>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"price"), env.opts.autoescape);
output += " (";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"currency"), env.opts.autoescape);
output += ")<input name=\"price\" inputmode=\"decimal\" value=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "price"), env.opts.autoescape);
output += "\"></label>\n    <label>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"price_label"), env.opts.autoescape);
output += "<input name=\"price_label\" value=\"";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "it")?runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "it")),"price_label"):""), env.opts.autoescape);
output += "\" maxlength=\"40\" placeholder=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"price_label_ph"), env.opts.autoescape);
output += "\"></label>\n    <label>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"duration"), env.opts.autoescape);
output += " (min)<input name=\"duration_min\" type=\"number\" min=\"5\" step=\"5\" value=\"";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "it")?runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "it")),"duration_min"):30), env.opts.autoescape);
output += "\"></label>\n  </div>\n  <label>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"order"), env.opts.autoescape);
output += "<input name=\"sort_order\" type=\"number\" value=\"";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "it")?runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "it")),"sort_order"):99), env.opts.autoescape);
output += "\" class=\"short\"></label>\n  <div class=\"checks col\">\n    <label><input type=\"checkbox\" name=\"bookable\" value=\"1\"";
if(!runtime.contextOrFrameLookup(context, frame, "it") || runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "it")),"bookable")) {
output += " checked";
;
}
output += "> ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"bookable"), env.opts.autoescape);
output += "</label>\n    <label><input type=\"checkbox\" name=\"active\" value=\"1\"";
if(!runtime.contextOrFrameLookup(context, frame, "it") || runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "it")),"active")) {
output += " checked";
;
}
output += "> ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"visible_site"), env.opts.autoescape);
output += "</label>\n  </div>\n  <div class=\"img-row\">\n";
if(runtime.contextOrFrameLookup(context, frame, "it") && runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "it")),"image_url")) {
output += "<img src=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "it")),"image_url"), env.opts.autoescape);
output += "\" alt=\"\" class=\"thumb\">";
;
}
output += "    <label>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"photo"), env.opts.autoescape);
output += "<input type=\"file\" name=\"image\" accept=\"image/*\"></label>\n";
if(runtime.contextOrFrameLookup(context, frame, "it") && runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "it")),"image_url")) {
output += "<label class=\"check\"><input type=\"checkbox\" name=\"remove_image\" value=\"1\"> ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"remove_photo"), env.opts.autoescape);
output += "</label>";
;
}
output += "  </div>\n  <div class=\"row\">\n    <button class=\"btn\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"save"), env.opts.autoescape);
output += "</button>\n";
if(runtime.contextOrFrameLookup(context, frame, "it")) {
output += "<button class=\"btn btn-danger\" name=\"delete\" value=\"1\" onclick=\"return confirm('";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"delete_confirm"), env.opts.autoescape);
output += "')\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"delete"), env.opts.autoescape);
output += "</button>";
;
}
output += "  </div>\n</form>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_title: b_title,
b_content: b_content,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["admin/testi.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("admin/base.html", true, "admin/testi.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
output += t_4;
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_7,t_6) {
if(t_7) { cb(t_7); return; }
output += t_6;
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_title(env, context, frame, runtime, cb) {
var lineno = 1;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"nav_texts"), env.opts.autoescape);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "<h1>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"nav_texts"), env.opts.autoescape);
output += "</h1>\n<form class=\"panel form\" method=\"post\" action=\"/admin/testi\">\n  <h2>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"home_texts"), env.opts.autoescape);
output += "</h2>\n  <label>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"headline"), env.opts.autoescape);
output += "<input name=\"site_headline\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"site_headline"), env.opts.autoescape);
output += "\" maxlength=\"120\"></label>\n  <label>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"subtitle"), env.opts.autoescape);
output += "<textarea name=\"site_subtitle\" rows=\"2\" maxlength=\"300\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"site_subtitle"), env.opts.autoescape);
output += "</textarea></label>\n  <h2>Google</h2>\n  <label>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"seo_title"), env.opts.autoescape);
output += "<input name=\"seo_title\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"seo_title"), env.opts.autoescape);
output += "\" maxlength=\"120\"></label>\n  <label>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"seo_description"), env.opts.autoescape);
output += "<textarea name=\"seo_description\" rows=\"2\" maxlength=\"300\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"seo_description"), env.opts.autoescape);
output += "</textarea></label>\n  <label>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"seo_keywords"), env.opts.autoescape);
output += "<input name=\"seo_keywords\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"seo_keywords"), env.opts.autoescape);
output += "\" maxlength=\"300\"></label>\n  <h2>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"page_texts"), env.opts.autoescape);
output += "</h2>\n  <p class=\"muted small\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"page_texts_hint"), env.opts.autoescape);
output += "</p>\n  <div class=\"texts\">\n";
frame = frame.push();
var t_10 = runtime.contextOrFrameLookup(context, frame, "keys");
if(t_10) {t_10 = runtime.fromIterator(t_10);
var t_8;
if(runtime.isArray(t_10)) {
var t_9 = t_10.length;
for(t_8=0; t_8 < t_10.length; t_8++) {
var t_11 = t_10[t_8][0];
frame.set("[object Object]", t_10[t_8][0]);
var t_12 = t_10[t_8][1];
frame.set("[object Object]", t_10[t_8][1]);
var t_13 = t_10[t_8][2];
frame.set("[object Object]", t_10[t_8][2]);
frame.set("loop.index", t_8 + 1);
frame.set("loop.index0", t_8);
frame.set("loop.revindex", t_9 - t_8);
frame.set("loop.revindex0", t_9 - t_8 - 1);
frame.set("loop.first", t_8 === 0);
frame.set("loop.last", t_8 === t_9 - 1);
frame.set("loop.length", t_9);
output += "    <label><span>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"k_" + t_11) || t_11, env.opts.autoescape);
output += "</span>\n";
if(env.getFilter("length").call(context, t_12) > 60) {
output += "<textarea name=\"t_";
output += runtime.suppressValue(t_11, env.opts.autoescape);
output += "\" rows=\"2\" maxlength=\"600\">";
output += runtime.suppressValue(t_12, env.opts.autoescape);
output += "</textarea>";
;
}
else {
output += "<input name=\"t_";
output += runtime.suppressValue(t_11, env.opts.autoescape);
output += "\" value=\"";
output += runtime.suppressValue(t_12, env.opts.autoescape);
output += "\" maxlength=\"600\">";
;
}
if(t_12 != t_13) {
output += "<small class=\"muted\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"original"), env.opts.autoescape);
output += ": ";
output += runtime.suppressValue(t_13, env.opts.autoescape);
output += "</small>";
;
}
output += "    </label>\n";
;
}
} else {
t_8 = -1;
var t_9 = runtime.keys(t_10).length;
for(var t_14 in t_10) {
t_8++;
var t_15 = t_10[t_14];
frame.set("key", t_14);
frame.set("value", t_15);
frame.set("loop.index", t_8 + 1);
frame.set("loop.index0", t_8);
frame.set("loop.revindex", t_9 - t_8);
frame.set("loop.revindex0", t_9 - t_8 - 1);
frame.set("loop.first", t_8 === 0);
frame.set("loop.last", t_8 === t_9 - 1);
frame.set("loop.length", t_9);
output += "    <label><span>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"k_" + t_14) || t_14, env.opts.autoescape);
output += "</span>\n";
if(env.getFilter("length").call(context, t_15) > 60) {
output += "<textarea name=\"t_";
output += runtime.suppressValue(t_14, env.opts.autoescape);
output += "\" rows=\"2\" maxlength=\"600\">";
output += runtime.suppressValue(t_15, env.opts.autoescape);
output += "</textarea>";
;
}
else {
output += "<input name=\"t_";
output += runtime.suppressValue(t_14, env.opts.autoescape);
output += "\" value=\"";
output += runtime.suppressValue(t_15, env.opts.autoescape);
output += "\" maxlength=\"600\">";
;
}
if(t_15 != t_13) {
output += "<small class=\"muted\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"original"), env.opts.autoescape);
output += ": ";
output += runtime.suppressValue(t_13, env.opts.autoescape);
output += "</small>";
;
}
output += "    </label>\n";
;
}
}
}
frame = frame.pop();
output += "  </div>\n  <button class=\"btn btn-big\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "A")),"save"), env.opts.autoescape);
output += "</button>\n</form>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_title: b_title,
b_content: b_content,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["base.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
output += "<!doctype html>\n<html lang=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"lang"), env.opts.autoescape);
output += "\" data-theme=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"site_theme") || "light", env.opts.autoescape);
output += "\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"preview")) {
output += "<meta name=\"robots\" content=\"noindex, nofollow\">";
;
}
output += "<title>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "meta")),"title"), env.opts.autoescape);
output += "</title>\n<meta name=\"description\" content=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "meta")),"description"), env.opts.autoescape);
output += "\">\n";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "meta")),"keywords")) {
output += "<meta name=\"keywords\" content=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "meta")),"keywords"), env.opts.autoescape);
output += "\">";
;
}
output += "<link rel=\"canonical\" href=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "meta")),"canonical"), env.opts.autoescape);
output += "\">\n<meta name=\"theme-color\" content=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"primary"), env.opts.autoescape);
output += "\">\n<meta property=\"og:type\" content=\"website\">\n<meta property=\"og:site_name\" content=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"name"), env.opts.autoescape);
output += "\">\n<meta property=\"og:title\" content=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "meta")),"title"), env.opts.autoescape);
output += "\">\n<meta property=\"og:description\" content=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "meta")),"description"), env.opts.autoescape);
output += "\">\n<meta property=\"og:url\" content=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "meta")),"canonical"), env.opts.autoescape);
output += "\">\n<meta property=\"og:locale\" content=\"";
output += runtime.suppressValue((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"lang") == "it"?"it_IT":"en_US"), env.opts.autoescape);
output += "\">\n";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "meta")),"image")) {
output += "<meta property=\"og:image\" content=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "meta")),"image"), env.opts.autoescape);
output += "\">";
;
}
output += "<meta name=\"twitter:card\" content=\"";
output += runtime.suppressValue((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "meta")),"image")?"summary_large_image":"summary"), env.opts.autoescape);
output += "\">\n<meta name=\"twitter:title\" content=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "meta")),"title"), env.opts.autoescape);
output += "\">\n<meta name=\"twitter:description\" content=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "meta")),"description"), env.opts.autoescape);
output += "\">\n";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "meta")),"image")) {
output += "<meta name=\"twitter:image\" content=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "meta")),"image"), env.opts.autoescape);
output += "\">";
;
}
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"site_logo")) {
output += "<link rel=\"icon\" href=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"site_logo"), env.opts.autoescape);
output += "\">";
;
}
output += "<style>\n:root{--primary:";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"primary"), env.opts.autoescape);
output += ";--on-primary:";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"on_primary"), env.opts.autoescape);
output += ";--accent:";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"accent"), env.opts.autoescape);
output += ";--bg:";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"bg"), env.opts.autoescape);
output += ";--surface:";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"surface"), env.opts.autoescape);
output += ";--text:";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"text"), env.opts.autoescape);
output += ";--muted:";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"muted"), env.opts.autoescape);
output += ";--soft:";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"soft"), env.opts.autoescape);
output += ";--border:";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "c")),"border"), env.opts.autoescape);
output += "}\n</style>\n<link rel=\"stylesheet\" href=\"/site-assets/site.css?v=";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "asset_version"), env.opts.autoescape);
output += "\">\n";
if(runtime.inOperator(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"site_style"),["salon","floral"])) {
output += "<link rel=\"stylesheet\" href=\"/site-assets/theme-";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"site_style"), env.opts.autoescape);
output += ".css?v=";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "asset_version"), env.opts.autoescape);
output += "\">";
;
}
output += "<script type=\"application/ld+json\">";
output += runtime.suppressValue(env.getFilter("tojson_safe").call(context, runtime.contextOrFrameLookup(context, frame, "json_ld")), env.opts.autoescape);
output += "</script>\n</head>\n<body>\n<a class=\"skip\" href=\"#main\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"skip"), env.opts.autoescape);
output += "</a>\n";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"preview")) {
output += "<p class=\"ribbon\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"preview_ribbon"), env.opts.autoescape);
output += "</p>";
;
}
output += "<header class=\"topbar\">\n  <div class=\"wrap topbar-in\">\n    <a class=\"brand\" href=\"/\">\n";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"site_logo")) {
output += "<img src=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"site_logo"), env.opts.autoescape);
output += "\" alt=\"\" width=\"40\" height=\"40\">";
;
}
output += "      <span>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"name"), env.opts.autoescape);
output += "</span>\n    </a>\n    <button class=\"menu-btn\" type=\"button\" aria-expanded=\"false\" aria-controls=\"site-nav\" aria-label=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"menu"), env.opts.autoescape);
output += "\">\n      <svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" width=\"24\" height=\"24\"><path d=\"M3 6h18M3 12h18M3 18h18\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"/></svg>\n    </button>\n    <nav id=\"site-nav\" class=\"nav\" aria-label=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"menu"), env.opts.autoescape);
output += "\">\n      <ul>\n";
frame = frame.push();
var t_3 = runtime.contextOrFrameLookup(context, frame, "nav");
if(t_3) {t_3 = runtime.fromIterator(t_3);
var t_1;
if(runtime.isArray(t_3)) {
var t_2 = t_3.length;
for(t_1=0; t_1 < t_3.length; t_1++) {
var t_4 = t_3[t_1][0];
frame.set("[object Object]", t_3[t_1][0]);
var t_5 = t_3[t_1][1];
frame.set("[object Object]", t_3[t_1][1]);
frame.set("loop.index", t_1 + 1);
frame.set("loop.index0", t_1);
frame.set("loop.revindex", t_2 - t_1);
frame.set("loop.revindex0", t_2 - t_1 - 1);
frame.set("loop.first", t_1 === 0);
frame.set("loop.last", t_1 === t_2 - 1);
frame.set("loop.length", t_2);
output += "        <li><a href=\"";
output += runtime.suppressValue(t_4, env.opts.autoescape);
output += "\"";
if(t_4 == runtime.contextOrFrameLookup(context, frame, "path")) {
output += " aria-current=\"page\"";
;
}
output += ">";
output += runtime.suppressValue(t_5, env.opts.autoescape);
output += "</a></li>\n";
;
}
} else {
t_1 = -1;
var t_2 = runtime.keys(t_3).length;
for(var t_6 in t_3) {
t_1++;
var t_7 = t_3[t_6];
frame.set("href", t_6);
frame.set("label", t_7);
frame.set("loop.index", t_1 + 1);
frame.set("loop.index0", t_1);
frame.set("loop.revindex", t_2 - t_1);
frame.set("loop.revindex0", t_2 - t_1 - 1);
frame.set("loop.first", t_1 === 0);
frame.set("loop.last", t_1 === t_2 - 1);
frame.set("loop.length", t_2);
output += "        <li><a href=\"";
output += runtime.suppressValue(t_6, env.opts.autoescape);
output += "\"";
if(t_6 == runtime.contextOrFrameLookup(context, frame, "path")) {
output += " aria-current=\"page\"";
;
}
output += ">";
output += runtime.suppressValue(t_7, env.opts.autoescape);
output += "</a></li>\n";
;
}
}
}
frame = frame.pop();
output += "      </ul>\n      <a class=\"btn btn-primary nav-cta\" href=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "cta_href"), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"book_now"), env.opts.autoescape);
output += "</a>\n    </nav>\n  </div>\n</header>\n\n<main id=\"main\">\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_9,t_8) {
if(t_9) { cb(t_9); return; }
output += t_8;
output += "</main>\n\n<footer class=\"footer\">\n  <div class=\"wrap footer-in\">\n    <div>\n      <p class=\"footer-name\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"name"), env.opts.autoescape);
output += "</p>\n";
if(runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"profile")),"address")) {
output += "<p>";
output += runtime.suppressValue(runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"profile")),"address"), env.opts.autoescape);
output += "</p>";
;
}
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"site_area")) {
output += "<p>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"area"), env.opts.autoescape);
output += ": ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"site_area"), env.opts.autoescape);
output += "</p>";
;
}
output += "      <p>";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "today"), env.opts.autoescape);
output += "</p>\n    </div>\n    <div class=\"footer-links\">\n";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "links")),"tel")) {
output += "<a href=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "links")),"tel"), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"profile")),"contact_phone"), env.opts.autoescape);
output += "</a>";
;
}
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "links")),"email")) {
output += "<a href=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "links")),"email"), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"profile")),"contact_email"), env.opts.autoescape);
output += "</a>";
;
}
frame = frame.push();
var t_12 = [["instagram","Instagram"],["facebook","Facebook"],["tiktok","TikTok"]];
if(t_12) {t_12 = runtime.fromIterator(t_12);
var t_10;
if(runtime.isArray(t_12)) {
var t_11 = t_12.length;
for(t_10=0; t_10 < t_12.length; t_10++) {
var t_13 = t_12[t_10][0];
frame.set("[object Object]", t_12[t_10][0]);
var t_14 = t_12[t_10][1];
frame.set("[object Object]", t_12[t_10][1]);
frame.set("loop.index", t_10 + 1);
frame.set("loop.index0", t_10);
frame.set("loop.revindex", t_11 - t_10);
frame.set("loop.revindex0", t_11 - t_10 - 1);
frame.set("loop.first", t_10 === 0);
frame.set("loop.last", t_10 === t_11 - 1);
frame.set("loop.length", t_11);
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "links")),t_13)) {
output += "<a href=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "links")),t_13), env.opts.autoescape);
output += "\" rel=\"noopener\" target=\"_blank\">";
output += runtime.suppressValue(t_14, env.opts.autoescape);
output += "</a>";
;
}
;
}
} else {
t_10 = -1;
var t_11 = runtime.keys(t_12).length;
for(var t_15 in t_12) {
t_10++;
var t_16 = t_12[t_15];
frame.set("key", t_15);
frame.set("label", t_16);
frame.set("loop.index", t_10 + 1);
frame.set("loop.index0", t_10);
frame.set("loop.revindex", t_11 - t_10);
frame.set("loop.revindex0", t_11 - t_10 - 1);
frame.set("loop.first", t_10 === 0);
frame.set("loop.last", t_10 === t_11 - 1);
frame.set("loop.length", t_11);
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "links")),t_15)) {
output += "<a href=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "links")),t_15), env.opts.autoescape);
output += "\" rel=\"noopener\" target=\"_blank\">";
output += runtime.suppressValue(t_16, env.opts.autoescape);
output += "</a>";
;
}
;
}
}
}
frame = frame.pop();
output += "    </div>\n  </div>\n  <p class=\"wrap copy\">© ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"name"), env.opts.autoescape);
output += ". ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"footer_rights"), env.opts.autoescape);
output += "</p>\n</footer>\n\n<nav class=\"actionbar\" aria-label=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"quick_contacts"), env.opts.autoescape);
output += "\">\n  <a class=\"action action-book\" href=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "cta_href"), env.opts.autoescape);
output += "\">\n    <svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" width=\"22\" height=\"22\"><rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"3\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M3 10h18M8 3v4M16 3v4\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"/></svg>\n    <span>";
output += runtime.suppressValue((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"quote_mode")?runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"book_now"):runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"book")), env.opts.autoescape);
output += "</span>\n  </a>\n";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "links")),"tel")) {
output += "  <a class=\"action\" href=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "links")),"tel"), env.opts.autoescape);
output += "\" aria-label=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"call"), env.opts.autoescape);
output += " ";
output += runtime.suppressValue(runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"profile")),"contact_phone"), env.opts.autoescape);
output += "\">\n    <svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" width=\"22\" height=\"22\"><path d=\"M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z\" fill=\"currentColor\"/></svg>\n    <span>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"call"), env.opts.autoescape);
output += "</span>\n  </a>\n";
;
}
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "links")),"whatsapp")) {
output += "  <a class=\"action\" href=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "links")),"whatsapp"), env.opts.autoescape);
output += "\" rel=\"noopener\" target=\"_blank\" aria-label=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"whatsapp"), env.opts.autoescape);
output += "\">\n    <svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" width=\"22\" height=\"22\"><path d=\"M4 20l1.3-3.9A8.5 8.5 0 1 1 8 19z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M9 9.5c.3 2 2 3.8 4.5 4.5\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"/></svg>\n    <span>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"whatsapp"), env.opts.autoescape);
output += "</span>\n  </a>\n";
;
}
output += "</nav>\n<script src=\"/site-assets/site.js?v=";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "asset_version"), env.opts.autoescape);
output += "\" defer></script>\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("scripts"))(env, context, frame, runtime, function(t_18,t_17) {
if(t_18) { cb(t_18); return; }
output += t_17;
output += "</body>\n</html>\n";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 54;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_scripts(env, context, frame, runtime, cb) {
var lineno = 95;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_content: b_content,
b_scripts: b_scripts,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["book.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("base.html", true, "book.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
output += t_4;
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("scripts"))(env, context, frame, runtime, function(t_7,t_6) {
if(t_7) { cb(t_7); return; }
output += t_6;
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 1;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "<section class=\"section page-head\">\n  <div class=\"wrap narrow\">\n    <h1>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"book_title"), env.opts.autoescape);
output += "</h1>\n    <p class=\"lead\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"book_intro"), env.opts.autoescape);
output += "</p>\n  </div>\n</section>\n<section class=\"section tight\">\n  <div class=\"wrap narrow booking\" id=\"booking\">\n    <noscript><p class=\"notice\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"no_js"), env.opts.autoescape);
output += "</p></noscript>\n\n    <fieldset class=\"step\" id=\"step-service\">\n      <legend>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"step_service"), env.opts.autoescape);
output += "</legend>\n      <div class=\"choices services-choices\">\n";
frame = frame.push();
var t_10 = runtime.contextOrFrameLookup(context, frame, "bookable");
if(t_10) {t_10 = runtime.fromIterator(t_10);
var t_9 = t_10.length;
for(var t_8=0; t_8 < t_10.length; t_8++) {
var t_11 = t_10[t_8];
frame.set("svc", t_11);
frame.set("loop.index", t_8 + 1);
frame.set("loop.index0", t_8);
frame.set("loop.revindex", t_9 - t_8);
frame.set("loop.revindex0", t_9 - t_8 - 1);
frame.set("loop.first", t_8 === 0);
frame.set("loop.last", t_8 === t_9 - 1);
frame.set("loop.length", t_9);
output += "        <label class=\"choice\">\n          <input type=\"radio\" name=\"service\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_11),"id"), env.opts.autoescape);
output += "\" data-duration=\"";
output += runtime.suppressValue(runtime.memberLookup((t_11),"duration_min"), env.opts.autoescape);
output += "\"\n";
if(runtime.contextOrFrameLookup(context, frame, "preselected") == runtime.memberLookup((t_11),"id") || env.getFilter("length").call(context, runtime.contextOrFrameLookup(context, frame, "bookable")) == 1) {
output += "checked";
;
}
output += ">\n          <span><strong>";
output += runtime.suppressValue(runtime.memberLookup((t_11),"name"), env.opts.autoescape);
output += "</strong><small>";
output += runtime.suppressValue(runtime.memberLookup((t_11),"duration_text"), env.opts.autoescape);
output += " · ";
output += runtime.suppressValue(runtime.memberLookup((t_11),"price_text"), env.opts.autoescape);
output += "</small></span>\n        </label>\n";
;
}
}
frame = frame.pop();
output += "      </div>\n    </fieldset>\n\n    <fieldset class=\"step\" id=\"step-day\" hidden>\n      <legend>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"step_day"), env.opts.autoescape);
output += "</legend>\n      <div class=\"days\" role=\"radiogroup\"></div>\n    </fieldset>\n\n    <fieldset class=\"step\" id=\"step-time\" hidden>\n      <legend>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"step_time"), env.opts.autoescape);
output += "</legend>\n      <p class=\"step-msg\" role=\"status\" aria-live=\"polite\"></p>\n      <div class=\"times\"></div>\n    </fieldset>\n\n    <form class=\"step form\" id=\"step-details\" hidden>\n      <fieldset>\n        <legend>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"step_details"), env.opts.autoescape);
output += "</legend>\n        <p class=\"summary\" aria-live=\"polite\"></p>\n        <label>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"field_name"), env.opts.autoescape);
output += "<input name=\"customer_name\" required minlength=\"2\" maxlength=\"80\" autocomplete=\"name\"></label>\n        <label>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"field_phone"), env.opts.autoescape);
output += "<input name=\"customer_phone\" type=\"tel\" required minlength=\"5\" maxlength=\"30\" autocomplete=\"tel\"></label>\n        <label>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"field_email"), env.opts.autoescape);
output += "<input name=\"customer_email\" type=\"email\" maxlength=\"120\" autocomplete=\"email\"></label>\n        <label>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"field_notes"), env.opts.autoescape);
output += "<textarea name=\"notes\" maxlength=\"500\" rows=\"3\"></textarea></label>\n        <p class=\"small\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"pay_at_shop"), env.opts.autoescape);
output += "</p>\n        <p class=\"form-error\" role=\"alert\"></p>\n        <button class=\"btn btn-primary btn-big\" type=\"submit\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"confirm_booking"), env.opts.autoescape);
output += "</button>\n      </fieldset>\n    </form>\n\n    <div class=\"card result\" id=\"result\" hidden tabindex=\"-1\">\n      <h2 class=\"result-title\"></h2>\n      <p class=\"result-text\"></p>\n      <p class=\"label\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"booking_code"), env.opts.autoescape);
output += "</p>\n      <p class=\"code\"></p>\n      <p class=\"small\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"booking_code_hint"), env.opts.autoescape);
output += "</p>\n      <a class=\"btn btn-ghost\" href=\"/book\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"book_another"), env.opts.autoescape);
output += "</a>\n    </div>\n\n    <details class=\"card manage\">\n      <summary>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"manage_title"), env.opts.autoescape);
output += "</summary>\n      <p>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"manage_intro"), env.opts.autoescape);
output += "</p>\n      <form class=\"form manage-form\">\n        <label>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"booking_code"), env.opts.autoescape);
output += "<input name=\"code\" required minlength=\"4\" maxlength=\"12\" autocapitalize=\"characters\"></label>\n        <button class=\"btn btn-ghost\" type=\"submit\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"manage_find"), env.opts.autoescape);
output += "</button>\n      </form>\n      <div class=\"manage-result\" aria-live=\"polite\"></div>\n    </details>\n  </div>\n</section>\n<script id=\"book-data\" type=\"application/json\">";
output += runtime.suppressValue(env.getFilter("tojson_safe").call(context, {"t": runtime.contextOrFrameLookup(context, frame, "t"),"info": runtime.contextOrFrameLookup(context, frame, "booking_info"),"preselected": runtime.contextOrFrameLookup(context, frame, "preselected")}), env.opts.autoescape);
output += "</script>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_scripts(env, context, frame, runtime, cb) {
var lineno = 72;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "<script src=\"/site-assets/book.js?v=";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "asset_version"), env.opts.autoescape);
output += "\" defer></script>";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_content: b_content,
b_scripts: b_scripts,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["contact.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("base.html", true, "contact.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
env.getTemplate("macros.html", false, "contact.html", false, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
t_4.getExported(function(t_6,t_4) {
if(t_6) { cb(t_6); return; }
if(Object.prototype.hasOwnProperty.call(t_4, "hours_table")) {
var t_7 = t_4.hours_table;
} else {
cb(new Error("cannot import 'hours_table'")); return;
}
context.setVariable("hours_table", t_7);
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_9,t_8) {
if(t_9) { cb(t_9); return; }
output += t_8;
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "<section class=\"section page-head\">\n  <div class=\"wrap\"><h1>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"contact_title"), env.opts.autoescape);
output += "</h1></div>\n</section>\n<section class=\"section tight\">\n  <div class=\"wrap split\">\n    <div>\n      <ul class=\"contact-list\">\n";
if(runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"profile")),"address")) {
output += "<li><span class=\"label\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"address"), env.opts.autoescape);
output += "</span>";
output += runtime.suppressValue(runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"profile")),"address"), env.opts.autoescape);
output += "</li>";
;
}
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"site_area")) {
output += "<li><span class=\"label\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"area"), env.opts.autoescape);
output += "</span>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"site_area"), env.opts.autoescape);
output += "</li>";
;
}
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "links")),"tel")) {
output += "<li><span class=\"label\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"phone"), env.opts.autoescape);
output += "</span><a href=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "links")),"tel"), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"profile")),"contact_phone"), env.opts.autoescape);
output += "</a></li>";
;
}
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "links")),"whatsapp")) {
output += "<li><span class=\"label\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"whatsapp"), env.opts.autoescape);
output += "</span><a href=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "links")),"whatsapp"), env.opts.autoescape);
output += "\" rel=\"noopener\" target=\"_blank\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"profile")),"contact_whatsapp"), env.opts.autoescape);
output += "</a></li>";
;
}
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "links")),"email")) {
output += "<li><span class=\"label\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"email"), env.opts.autoescape);
output += "</span><a href=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "links")),"email"), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"profile")),"contact_email"), env.opts.autoescape);
output += "</a></li>";
;
}
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "links")),"website")) {
output += "<li><span class=\"label\">Web</span><a href=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "links")),"website"), env.opts.autoescape);
output += "\" rel=\"noopener\" target=\"_blank\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"profile")),"website"), env.opts.autoescape);
output += "</a></li>";
;
}
output += "      </ul>\n";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "links")),"instagram") || runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "links")),"facebook") || runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "links")),"tiktok")) {
output += "      <h2 class=\"h3\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"follow_us"), env.opts.autoescape);
output += "</h2>\n      <p class=\"socials\">\n";
frame = frame.push();
var t_12 = [["instagram","Instagram"],["facebook","Facebook"],["tiktok","TikTok"]];
if(t_12) {t_12 = runtime.fromIterator(t_12);
var t_10;
if(runtime.isArray(t_12)) {
var t_11 = t_12.length;
for(t_10=0; t_10 < t_12.length; t_10++) {
var t_13 = t_12[t_10][0];
frame.set("[object Object]", t_12[t_10][0]);
var t_14 = t_12[t_10][1];
frame.set("[object Object]", t_12[t_10][1]);
frame.set("loop.index", t_10 + 1);
frame.set("loop.index0", t_10);
frame.set("loop.revindex", t_11 - t_10);
frame.set("loop.revindex0", t_11 - t_10 - 1);
frame.set("loop.first", t_10 === 0);
frame.set("loop.last", t_10 === t_11 - 1);
frame.set("loop.length", t_11);
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "links")),t_13)) {
output += "<a class=\"btn btn-ghost\" href=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "links")),t_13), env.opts.autoescape);
output += "\" rel=\"noopener\" target=\"_blank\">";
output += runtime.suppressValue(t_14, env.opts.autoescape);
output += "</a>";
;
}
;
}
} else {
t_10 = -1;
var t_11 = runtime.keys(t_12).length;
for(var t_15 in t_12) {
t_10++;
var t_16 = t_12[t_15];
frame.set("key", t_15);
frame.set("label", t_16);
frame.set("loop.index", t_10 + 1);
frame.set("loop.index0", t_10);
frame.set("loop.revindex", t_11 - t_10);
frame.set("loop.revindex0", t_11 - t_10 - 1);
frame.set("loop.first", t_10 === 0);
frame.set("loop.last", t_10 === t_11 - 1);
frame.set("loop.length", t_11);
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "links")),t_15)) {
output += "<a class=\"btn btn-ghost\" href=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "links")),t_15), env.opts.autoescape);
output += "\" rel=\"noopener\" target=\"_blank\">";
output += runtime.suppressValue(t_16, env.opts.autoescape);
output += "</a>";
;
}
;
}
}
}
frame = frame.pop();
output += "      </p>\n";
;
}
output += "      <h2 class=\"h3\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"hours_title"), env.opts.autoescape);
output += "</h2>\n      ";
output += runtime.suppressValue((lineno = 26, colno = 20, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "hours_table"), "hours_table", context, [runtime.contextOrFrameLookup(context, frame, "site"),runtime.contextOrFrameLookup(context, frame, "t")])), env.opts.autoescape);
output += "\n    </div>\n    <div>\n      <div class=\"map\" data-embed=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "links")),"map_embed"), env.opts.autoescape);
output += "\">\n        <div class=\"map-placeholder\">\n          <p>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"map_consent"), env.opts.autoescape);
output += "</p>\n";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "links")),"map_embed")) {
output += "<button class=\"btn btn-primary map-load\" type=\"button\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"show_map"), env.opts.autoescape);
output += "</button>";
;
}
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "links")),"directions")) {
output += "<a class=\"btn btn-ghost\" href=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "links")),"directions"), env.opts.autoescape);
output += "\" rel=\"noopener\" target=\"_blank\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"directions"), env.opts.autoescape);
output += "</a>";
;
}
output += "        </div>\n      </div>\n    </div>\n  </div>\n</section>\n\n";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"show_inquiry")) {
output += "<section class=\"section soft\" id=\"contact-form\">\n  <div class=\"wrap narrow\">\n    <h2>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"form_title"), env.opts.autoescape);
output += "</h2>\n    <p>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"form_intro"), env.opts.autoescape);
output += "</p>\n    <p class=\"form-status\" role=\"status\" aria-live=\"polite\"\n       data-sent=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"form_sent"), env.opts.autoescape);
output += "\" data-error=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"form_error"), env.opts.autoescape);
output += "\" data-limited=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"form_too_many"), env.opts.autoescape);
output += "\" data-sending=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"form_sending"), env.opts.autoescape);
output += "\">";
if(runtime.contextOrFrameLookup(context, frame, "form_status") == "sent") {
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"form_sent"), env.opts.autoescape);
;
}
else {
if(runtime.contextOrFrameLookup(context, frame, "form_status") == "error") {
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"form_error"), env.opts.autoescape);
;
}
else {
if(runtime.contextOrFrameLookup(context, frame, "form_status") == "limited") {
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"form_too_many"), env.opts.autoescape);
;
}
;
}
;
}
output += "</p>\n    <form class=\"form inquiry\" method=\"post\" action=\"/api/site/inquiries\">\n      <label>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"form_name"), env.opts.autoescape);
output += "<input name=\"name\" required minlength=\"2\" maxlength=\"80\" autocomplete=\"name\"></label>\n      <label>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"form_contact"), env.opts.autoescape);
output += "<input name=\"contact\" required minlength=\"5\" maxlength=\"120\" autocomplete=\"email\"></label>\n";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"quote_mode")) {
output += "      <div class=\"two\">\n        <label>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"event_date"), env.opts.autoescape);
output += "<input name=\"event_date\" type=\"date\" min=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "min_date"), env.opts.autoescape);
output += "\" required></label>\n        <label>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"event_type"), env.opts.autoescape);
output += "<select name=\"event_type\" required>\n          <option value=\"\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"choose"), env.opts.autoescape);
output += "</option>\n";
frame = frame.push();
var t_19 = (lineno = 55, colno = 44, runtime.callWrap(runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"event_types")),"split"), "t[\"event_types\"][\"split\"]", context, [","]));
if(t_19) {t_19 = runtime.fromIterator(t_19);
var t_18 = t_19.length;
for(var t_17=0; t_17 < t_19.length; t_17++) {
var t_20 = t_19[t_17];
frame.set("kind", t_20);
frame.set("loop.index", t_17 + 1);
frame.set("loop.index0", t_17);
frame.set("loop.revindex", t_18 - t_17);
frame.set("loop.revindex0", t_18 - t_17 - 1);
frame.set("loop.first", t_17 === 0);
frame.set("loop.last", t_17 === t_18 - 1);
frame.set("loop.length", t_18);
output += "<option";
if(runtime.contextOrFrameLookup(context, frame, "wanted") == t_20) {
output += " selected";
;
}
output += ">";
output += runtime.suppressValue(t_20, env.opts.autoescape);
output += "</option>";
;
}
}
frame = frame.pop();
output += "        </select></label>\n      </div>\n      <label>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"event_location"), env.opts.autoescape);
output += "<input name=\"location\" maxlength=\"120\"></label>\n      <div class=\"two\">\n        <label>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"guests"), env.opts.autoescape);
output += "<input name=\"guests\" type=\"number\" min=\"1\" max=\"5000\" inputmode=\"numeric\"></label>\n        <label>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"budget"), env.opts.autoescape);
output += "<select name=\"budget\">\n          <option value=\"\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"choose"), env.opts.autoescape);
output += "</option>\n";
frame = frame.push();
var t_23 = (lineno = 63, colno = 37, runtime.callWrap(runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"budgets")),"split"), "t[\"budgets\"][\"split\"]", context, ["|"]));
if(t_23) {t_23 = runtime.fromIterator(t_23);
var t_22 = t_23.length;
for(var t_21=0; t_21 < t_23.length; t_21++) {
var t_24 = t_23[t_21];
frame.set("b", t_24);
frame.set("loop.index", t_21 + 1);
frame.set("loop.index0", t_21);
frame.set("loop.revindex", t_22 - t_21);
frame.set("loop.revindex0", t_22 - t_21 - 1);
frame.set("loop.first", t_21 === 0);
frame.set("loop.last", t_21 === t_22 - 1);
frame.set("loop.length", t_22);
output += "<option>";
output += runtime.suppressValue(t_24, env.opts.autoescape);
output += "</option>";
;
}
}
frame = frame.pop();
output += "        </select></label>\n      </div>\n      <label>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"form_message"), env.opts.autoescape);
output += "<textarea name=\"message\" maxlength=\"1200\" rows=\"4\"></textarea></label>\n";
;
}
else {
output += "      <label>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"form_message"), env.opts.autoescape);
output += "<textarea name=\"message\" required minlength=\"5\" maxlength=\"2000\" rows=\"5\"></textarea></label>\n";
;
}
output += "      <div class=\"hp\" aria-hidden=\"true\"><label>Website<input name=\"website\" tabindex=\"-1\" autocomplete=\"off\"></label></div>\n      <p class=\"small\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"form_privacy"), env.opts.autoescape);
output += "</p>\n      <button class=\"btn btn-primary\" type=\"submit\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"form_send"), env.opts.autoescape);
output += "</button>\n    </form>\n";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"quote_mode")) {
output += "    <p class=\"after-send\"";
if(runtime.contextOrFrameLookup(context, frame, "form_status") != "sent") {
output += " hidden";
;
}
output += "><a class=\"btn btn-primary\" href=\"/book\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"book_consult"), env.opts.autoescape);
output += "</a></p>\n";
;
}
output += "  </div>\n</section>\n";
;
}
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_content: b_content,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["gallery.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("base.html", true, "gallery.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
env.getTemplate("macros.html", false, "gallery.html", false, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
t_4.getExported(function(t_6,t_4) {
if(t_6) { cb(t_6); return; }
if(Object.prototype.hasOwnProperty.call(t_4, "gallery_grid")) {
var t_7 = t_4.gallery_grid;
} else {
cb(new Error("cannot import 'gallery_grid'")); return;
}
context.setVariable("gallery_grid", t_7);
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_9,t_8) {
if(t_9) { cb(t_9); return; }
output += t_8;
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "<section class=\"section page-head\">\n  <div class=\"wrap\">\n    <h1>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"gallery_title"), env.opts.autoescape);
output += "</h1>\n    <p class=\"lead\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"gallery_intro"), env.opts.autoescape);
output += "</p>\n  </div>\n</section>\n<section class=\"section tight\"><div class=\"wrap\">\n";
if(env.getFilter("length").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"categories")) > 1) {
output += "  <div class=\"filters\" role=\"group\" aria-label=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"filter_label"), env.opts.autoescape);
output += "\" hidden>\n    <button type=\"button\" class=\"filter\" data-filter=\"\" aria-pressed=\"true\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"filter_all"), env.opts.autoescape);
output += "</button>\n";
frame = frame.push();
var t_12 = runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"categories");
if(t_12) {t_12 = runtime.fromIterator(t_12);
var t_10;
if(runtime.isArray(t_12)) {
var t_11 = t_12.length;
for(t_10=0; t_10 < t_12.length; t_10++) {
var t_13 = t_12[t_10][0];
frame.set("[object Object]", t_12[t_10][0]);
var t_14 = t_12[t_10][1];
frame.set("[object Object]", t_12[t_10][1]);
frame.set("loop.index", t_10 + 1);
frame.set("loop.index0", t_10);
frame.set("loop.revindex", t_11 - t_10);
frame.set("loop.revindex0", t_11 - t_10 - 1);
frame.set("loop.first", t_10 === 0);
frame.set("loop.last", t_10 === t_11 - 1);
frame.set("loop.length", t_11);
output += "<button type=\"button\" class=\"filter\" data-filter=\"";
output += runtime.suppressValue(t_13, env.opts.autoescape);
output += "\" aria-pressed=\"false\">";
output += runtime.suppressValue(t_14, env.opts.autoescape);
output += "</button>";
;
}
} else {
t_10 = -1;
var t_11 = runtime.keys(t_12).length;
for(var t_15 in t_12) {
t_10++;
var t_16 = t_12[t_15];
frame.set("key", t_15);
frame.set("label", t_16);
frame.set("loop.index", t_10 + 1);
frame.set("loop.index0", t_10);
frame.set("loop.revindex", t_11 - t_10);
frame.set("loop.revindex0", t_11 - t_10 - 1);
frame.set("loop.first", t_10 === 0);
frame.set("loop.last", t_10 === t_11 - 1);
frame.set("loop.length", t_11);
output += "<button type=\"button\" class=\"filter\" data-filter=\"";
output += runtime.suppressValue(t_15, env.opts.autoescape);
output += "\" aria-pressed=\"false\">";
output += runtime.suppressValue(t_16, env.opts.autoescape);
output += "</button>";
;
}
}
}
frame = frame.pop();
output += "  </div>\n";
;
}
output += "  ";
output += runtime.suppressValue((lineno = 16, colno = 17, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "gallery_grid"), "gallery_grid", context, [runtime.contextOrFrameLookup(context, frame, "site"),runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"gallery")])), env.opts.autoescape);
output += "</div></section>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_content: b_content,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["home.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("base.html", true, "home.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
env.getTemplate("macros.html", false, "home.html", false, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
t_4.getExported(function(t_6,t_4) {
if(t_6) { cb(t_6); return; }
if(Object.prototype.hasOwnProperty.call(t_4, "service_card")) {
var t_7 = t_4.service_card;
} else {
cb(new Error("cannot import 'service_card'")); return;
}
context.setVariable("service_card", t_7);
if(Object.prototype.hasOwnProperty.call(t_4, "review_card")) {
var t_8 = t_4.review_card;
} else {
cb(new Error("cannot import 'review_card'")); return;
}
context.setVariable("review_card", t_8);
if(Object.prototype.hasOwnProperty.call(t_4, "gallery_grid")) {
var t_9 = t_4.gallery_grid;
} else {
cb(new Error("cannot import 'gallery_grid'")); return;
}
context.setVariable("gallery_grid", t_9);
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_11,t_10) {
if(t_11) { cb(t_11); return; }
output += t_10;
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "<section class=\"hero\">\n";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"site_hero_image")) {
output += "  <img class=\"hero-img\" src=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"site_hero_image"), env.opts.autoescape);
output += "\" alt=\"\" fetchpriority=\"high\" decoding=\"async\">\n";
;
}
output += "  <div class=\"wrap hero-in\">\n    <h1>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"site_headline") || runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"name"), env.opts.autoescape);
output += "</h1>\n";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"site_subtitle")) {
output += "<p class=\"lead\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"site_subtitle"), env.opts.autoescape);
output += "</p>";
;
}
output += "    <div class=\"hero-actions\">\n      <a class=\"btn btn-primary btn-big\" href=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "cta_href"), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"book_now"), env.opts.autoescape);
output += "</a>\n      <p class=\"today-pill\">";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "today"), env.opts.autoescape);
output += "</p>\n    </div>\n  </div>\n</section>\n\n";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"services")) {
output += "<section class=\"section\">\n  <div class=\"wrap\">\n    <div class=\"section-head\">\n      <h2>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"services_title"), env.opts.autoescape);
output += "</h2>\n      <a class=\"more\" href=\"/services\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"see_all_services"), env.opts.autoescape);
output += " →</a>\n    </div>\n    <div class=\"grid services\">\n";
frame = frame.push();
var t_14 = env.getFilter("sl").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"services"),0,(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"quote_mode")?5:4));
if(t_14) {t_14 = runtime.fromIterator(t_14);
var t_13 = t_14.length;
for(var t_12=0; t_12 < t_14.length; t_12++) {
var t_15 = t_14[t_12];
frame.set("svc", t_15);
frame.set("loop.index", t_12 + 1);
frame.set("loop.index0", t_12);
frame.set("loop.revindex", t_13 - t_12);
frame.set("loop.revindex0", t_13 - t_12 - 1);
frame.set("loop.first", t_12 === 0);
frame.set("loop.last", t_12 === t_13 - 1);
frame.set("loop.length", t_13);
output += runtime.suppressValue((lineno = 25, colno = 86, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "service_card"), "service_card", context, [t_15,runtime.contextOrFrameLookup(context, frame, "t")])), env.opts.autoescape);
;
}
}
frame = frame.pop();
output += "    </div>\n  </div>\n</section>\n";
;
}
output += "\n";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"quote_mode")) {
output += "<section class=\"section cta-band\">\n  <div class=\"wrap narrow\">\n    <h2>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"cta_title"), env.opts.autoescape);
output += "</h2>\n    <p>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"cta_text"), env.opts.autoescape);
output += "</p>\n    <a class=\"btn btn-primary btn-big\" href=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "cta_href"), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"book_now"), env.opts.autoescape);
output += "</a>\n  </div>\n</section>\n";
;
}
output += "\n";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"show_reviews")) {
output += "<section class=\"section soft\">\n  <div class=\"wrap\">\n    <div class=\"section-head\">\n      <h2>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"reviews_title"), env.opts.autoescape);
output += "</h2>\n      <a class=\"more\" href=\"/reviews\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"see_reviews"), env.opts.autoescape);
output += " →</a>\n    </div>\n    <div class=\"grid reviews\">\n";
frame = frame.push();
var t_18 = env.getFilter("sl").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"reviews"),0,3);
if(t_18) {t_18 = runtime.fromIterator(t_18);
var t_17 = t_18.length;
for(var t_16=0; t_16 < t_18.length; t_16++) {
var t_19 = t_18[t_16];
frame.set("r", t_19);
frame.set("loop.index", t_16 + 1);
frame.set("loop.index0", t_16);
frame.set("loop.revindex", t_17 - t_16);
frame.set("loop.revindex0", t_17 - t_16 - 1);
frame.set("loop.first", t_16 === 0);
frame.set("loop.last", t_16 === t_17 - 1);
frame.set("loop.length", t_17);
output += runtime.suppressValue((lineno = 49, colno = 56, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "review_card"), "review_card", context, [t_19,runtime.contextOrFrameLookup(context, frame, "t")])), env.opts.autoescape);
;
}
}
frame = frame.pop();
output += "    </div>\n  </div>\n</section>\n";
;
}
output += "\n";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"show_gallery")) {
output += "<section class=\"section\">\n  <div class=\"wrap\">\n    <div class=\"section-head\">\n      <h2>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"gallery_title"), env.opts.autoescape);
output += "</h2>\n      <a class=\"more\" href=\"/gallery\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"see_gallery"), env.opts.autoescape);
output += " →</a>\n    </div>\n    ";
output += runtime.suppressValue((lineno = 62, colno = 19, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "gallery_grid"), "gallery_grid", context, [runtime.contextOrFrameLookup(context, frame, "site"),env.getFilter("sl").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"gallery"),0,6)])), env.opts.autoescape);
output += "\n  </div>\n</section>\n";
;
}
output += "\n<section class=\"section soft\">\n  <div class=\"wrap split\">\n    <div>\n      <h2>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"quick_contacts"), env.opts.autoescape);
output += "</h2>\n      <ul class=\"contact-list\">\n";
if(runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"profile")),"address")) {
output += "<li><span class=\"label\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"address"), env.opts.autoescape);
output += "</span>";
output += runtime.suppressValue(runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"profile")),"address"), env.opts.autoescape);
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "links")),"directions")) {
output += " · <a href=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "links")),"directions"), env.opts.autoescape);
output += "\" rel=\"noopener\" target=\"_blank\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"directions"), env.opts.autoescape);
output += "</a>";
;
}
output += "</li>";
;
}
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "links")),"tel")) {
output += "<li><span class=\"label\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"phone"), env.opts.autoescape);
output += "</span><a href=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "links")),"tel"), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"profile")),"contact_phone"), env.opts.autoescape);
output += "</a></li>";
;
}
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "links")),"whatsapp")) {
output += "<li><span class=\"label\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"whatsapp"), env.opts.autoescape);
output += "</span><a href=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "links")),"whatsapp"), env.opts.autoescape);
output += "\" rel=\"noopener\" target=\"_blank\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"profile")),"contact_whatsapp"), env.opts.autoescape);
output += "</a></li>";
;
}
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "links")),"email")) {
output += "<li><span class=\"label\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"email"), env.opts.autoescape);
output += "</span><a href=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "links")),"email"), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"profile")),"contact_email"), env.opts.autoescape);
output += "</a></li>";
;
}
output += "      </ul>\n    </div>\n    <div class=\"card today-card\">\n      <h3>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"hours_title"), env.opts.autoescape);
output += "</h3>\n      <p class=\"big\">";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "today"), env.opts.autoescape);
output += "</p>\n      <a href=\"/contact\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"contact_title"), env.opts.autoescape);
output += " →</a>\n    </div>\n  </div>\n</section>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_content: b_content,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["macros.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
var macro_t_1 = runtime.makeMacro(
["rating", "t"], 
[], 
function (l_rating, l_t, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("rating", l_rating);
frame.set("t", l_t);
var t_2 = "";t_2 += "<span class=\"stars\" role=\"img\" aria-label=\"";
t_2 += runtime.suppressValue((lineno = 1, colno = 68, runtime.callWrap(runtime.memberLookup((runtime.memberLookup((l_t),"rating_label")),"replace"), "t[\"rating_label\"][\"replace\"]", context, ["{n}",env.getFilter("string").call(context, l_rating)])), env.opts.autoescape);
t_2 += "\">";
frame = frame.push();
var t_5 = (lineno = 2, colno = 20, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "range"), "range", context, [1,6]));
if(t_5) {t_5 = runtime.fromIterator(t_5);
var t_4 = t_5.length;
for(var t_3=0; t_3 < t_5.length; t_3++) {
var t_6 = t_5[t_3];
frame.set("i", t_6);
frame.set("loop.index", t_3 + 1);
frame.set("loop.index0", t_3);
frame.set("loop.revindex", t_4 - t_3);
frame.set("loop.revindex0", t_4 - t_3 - 1);
frame.set("loop.first", t_3 === 0);
frame.set("loop.last", t_3 === t_4 - 1);
frame.set("loop.length", t_4);
t_2 += "<span aria-hidden=\"true\" class=\"";
t_2 += runtime.suppressValue((t_6 <= l_rating?"on":"off"), env.opts.autoescape);
t_2 += "\">★</span>";
;
}
}
frame = frame.pop();
t_2 += "</span>";
;
frame = callerFrame;
return new runtime.SafeString(t_2);
});
context.addExport("stars");
context.setVariable("stars", macro_t_1);
output += "\n";
var macro_t_7 = runtime.makeMacro(
["r", "t"], 
[], 
function (l_r, l_t, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("r", l_r);
frame.set("t", l_t);
var t_8 = "";t_8 += "<figure class=\"card review\">\n  ";
t_8 += runtime.suppressValue((lineno = 8, colno = 10, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "stars"), "stars", context, [runtime.memberLookup((l_r),"rating"),l_t])), env.opts.autoescape);
t_8 += "\n  <blockquote>";
t_8 += runtime.suppressValue(runtime.memberLookup((l_r),"text"), env.opts.autoescape);
t_8 += "</blockquote>\n  <figcaption>\n    <strong>";
t_8 += runtime.suppressValue(runtime.memberLookup((l_r),"author"), env.opts.autoescape);
t_8 += "</strong>\n    <time datetime=\"";
t_8 += runtime.suppressValue(runtime.memberLookup((l_r),"review_date"), env.opts.autoescape);
t_8 += "\">";
t_8 += runtime.suppressValue(runtime.memberLookup((l_r),"review_date"), env.opts.autoescape);
t_8 += "</time>\n";
if(runtime.memberLookup((l_r),"is_demo")) {
t_8 += "<span class=\"tag\">";
t_8 += runtime.suppressValue(runtime.memberLookup((l_t),"sample_review"), env.opts.autoescape);
t_8 += "</span>";
;
}
t_8 += "  </figcaption>\n</figure>";
;
frame = callerFrame;
return new runtime.SafeString(t_8);
});
context.addExport("review_card");
context.setVariable("review_card", macro_t_7);
output += "\n";
var macro_t_9 = runtime.makeMacro(
["svc", "t"], 
["quote"], 
function (l_svc, l_t, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("svc", l_svc);
frame.set("t", l_t);
frame.set("quote", Object.prototype.hasOwnProperty.call(kwargs, "quote") ? kwargs["quote"] : false);var t_10 = "";t_10 += "<article class=\"card service\">\n";
if(runtime.memberLookup((l_svc),"image_url")) {
t_10 += "<img class=\"service-img\" src=\"";
t_10 += runtime.suppressValue(runtime.memberLookup((l_svc),"image_url"), env.opts.autoescape);
t_10 += "\" alt=\"\" width=\"72\" height=\"72\" loading=\"lazy\" decoding=\"async\">";
;
}
t_10 += "  <div class=\"service-body\">\n    <h3>";
t_10 += runtime.suppressValue(runtime.memberLookup((l_svc),"name"), env.opts.autoescape);
t_10 += "</h3>\n";
if(runtime.memberLookup((l_svc),"description")) {
t_10 += "<p>";
t_10 += runtime.suppressValue(runtime.memberLookup((l_svc),"description"), env.opts.autoescape);
t_10 += "</p>";
;
}
t_10 += "    <p class=\"meta\">";
if(runtime.memberLookup((l_svc),"bookable")) {
t_10 += "<span>";
t_10 += runtime.suppressValue(runtime.memberLookup((l_svc),"duration_text"), env.opts.autoescape);
t_10 += "</span> · ";
;
}
t_10 += "<strong class=\"price\">";
t_10 += runtime.suppressValue(runtime.memberLookup((l_svc),"price_text"), env.opts.autoescape);
t_10 += "</strong></p>\n  </div>\n";
if(runtime.memberLookup((l_svc),"bookable")) {
t_10 += "  <a class=\"btn btn-small\" href=\"/book?service=";
t_10 += runtime.suppressValue(runtime.memberLookup((l_svc),"id"), env.opts.autoescape);
t_10 += "\" aria-label=\"";
t_10 += runtime.suppressValue(runtime.memberLookup((l_t),"book"), env.opts.autoescape);
t_10 += ": ";
t_10 += runtime.suppressValue(runtime.memberLookup((l_svc),"name"), env.opts.autoescape);
t_10 += "\">";
t_10 += runtime.suppressValue(runtime.memberLookup((l_t),"book"), env.opts.autoescape);
t_10 += "</a>\n";
;
}
else {
t_10 += "  <a class=\"btn btn-small\" href=\"/contact?service=";
t_10 += runtime.suppressValue(env.getFilter("urlencode").call(context, runtime.memberLookup((l_svc),"name")), env.opts.autoescape);
t_10 += "#contact-form\" aria-label=\"";
t_10 += runtime.suppressValue(runtime.memberLookup((l_t),"ask_quote"), env.opts.autoescape);
t_10 += ": ";
t_10 += runtime.suppressValue(runtime.memberLookup((l_svc),"name"), env.opts.autoescape);
t_10 += "\">";
t_10 += runtime.suppressValue(runtime.memberLookup((l_t),"ask_quote"), env.opts.autoescape);
t_10 += "</a>\n";
;
}
t_10 += "</article>";
;
frame = callerFrame;
return new runtime.SafeString(t_10);
});
context.addExport("service_card");
context.setVariable("service_card", macro_t_9);
output += "\n";
var macro_t_11 = runtime.makeMacro(
["site", "t"], 
[], 
function (l_site, l_t, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("site", l_site);
frame.set("t", l_t);
var t_12 = "";t_12 += "<table class=\"hours\">\n  <caption class=\"sr\">";
t_12 += runtime.suppressValue(runtime.memberLookup((l_t),"hours_title"), env.opts.autoescape);
t_12 += "</caption>\n  <tbody>\n";
frame = frame.push();
var t_15 = runtime.memberLookup((l_site),"hours");
if(t_15) {t_15 = runtime.fromIterator(t_15);
var t_14 = t_15.length;
for(var t_13=0; t_13 < t_15.length; t_13++) {
var t_16 = t_15[t_13];
frame.set("h", t_16);
frame.set("loop.index", t_13 + 1);
frame.set("loop.index0", t_13);
frame.set("loop.revindex", t_14 - t_13);
frame.set("loop.revindex0", t_14 - t_13 - 1);
frame.set("loop.first", t_13 === 0);
frame.set("loop.last", t_13 === t_14 - 1);
frame.set("loop.length", t_14);
t_12 += "    <tr";
if(runtime.memberLookup((t_16),"is_today")) {
t_12 += " class=\"today\"";
;
}
t_12 += ">\n      <th scope=\"row\">";
t_12 += runtime.suppressValue(runtime.memberLookup((t_16),"name"), env.opts.autoescape);
if(runtime.memberLookup((t_16),"is_today")) {
t_12 += " <span class=\"tag\">";
t_12 += runtime.suppressValue(runtime.memberLookup((l_t),"today"), env.opts.autoescape);
t_12 += "</span>";
;
}
t_12 += "</th>\n      <td>";
t_12 += runtime.suppressValue(runtime.memberLookup((t_16),"text"), env.opts.autoescape);
t_12 += "</td>\n    </tr>\n";
;
}
}
frame = frame.pop();
t_12 += "  </tbody>\n</table>";
;
frame = callerFrame;
return new runtime.SafeString(t_12);
});
context.addExport("hours_table");
context.setVariable("hours_table", macro_t_11);
output += "\n";
var macro_t_17 = runtime.makeMacro(
["site", "items"], 
[], 
function (l_site, l_items, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("site", l_site);
frame.set("items", l_items);
var t_18 = "";t_18 += "<ul class=\"gallery\">\n";
frame = frame.push();
var t_21 = l_items;
if(t_21) {t_21 = runtime.fromIterator(t_21);
var t_20 = t_21.length;
for(var t_19=0; t_19 < t_21.length; t_19++) {
var t_22 = t_21[t_19];
frame.set("g", t_22);
frame.set("loop.index", t_19 + 1);
frame.set("loop.index0", t_19);
frame.set("loop.revindex", t_20 - t_19);
frame.set("loop.revindex0", t_20 - t_19 - 1);
frame.set("loop.first", t_19 === 0);
frame.set("loop.last", t_19 === t_20 - 1);
frame.set("loop.length", t_20);
t_18 += "  <li data-category=\"";
t_18 += runtime.suppressValue(runtime.memberLookup((t_22),"category"), env.opts.autoescape);
t_18 += "\">\n    <a href=\"";
t_18 += runtime.suppressValue(runtime.memberLookup((t_22),"image_url"), env.opts.autoescape);
t_18 += "\" class=\"lightbox-link\" data-alt=\"";
t_18 += runtime.suppressValue(runtime.memberLookup((t_22),"alt"), env.opts.autoescape);
t_18 += "\">\n      <img src=\"";
t_18 += runtime.suppressValue(runtime.memberLookup((t_22),"image_url"), env.opts.autoescape);
t_18 += "\" alt=\"";
t_18 += runtime.suppressValue(runtime.memberLookup((t_22),"alt"), env.opts.autoescape);
t_18 += "\" loading=\"lazy\" decoding=\"async\"\n";
if(runtime.memberLookup((t_22),"width")) {
t_18 += "width=\"";
t_18 += runtime.suppressValue(runtime.memberLookup((t_22),"width"), env.opts.autoescape);
t_18 += "\" height=\"";
t_18 += runtime.suppressValue(runtime.memberLookup((t_22),"height"), env.opts.autoescape);
t_18 += "\"";
;
}
t_18 += ">\n    </a>\n  </li>\n";
;
}
}
frame = frame.pop();
t_18 += "</ul>";
;
frame = callerFrame;
return new runtime.SafeString(t_18);
});
context.addExport("gallery_grid");
context.setVariable("gallery_grid", macro_t_17);
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["reviews.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("base.html", true, "reviews.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
env.getTemplate("macros.html", false, "reviews.html", false, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
t_4.getExported(function(t_6,t_4) {
if(t_6) { cb(t_6); return; }
if(Object.prototype.hasOwnProperty.call(t_4, "review_card")) {
var t_7 = t_4.review_card;
} else {
cb(new Error("cannot import 'review_card'")); return;
}
context.setVariable("review_card", t_7);
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_9,t_8) {
if(t_9) { cb(t_9); return; }
output += t_8;
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "<section class=\"section page-head\">\n  <div class=\"wrap\"><h1>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"reviews_title"), env.opts.autoescape);
output += "</h1></div>\n</section>\n<section class=\"section tight\">\n  <div class=\"wrap grid reviews\">\n";
frame = frame.push();
var t_12 = runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"reviews");
if(t_12) {t_12 = runtime.fromIterator(t_12);
var t_11 = t_12.length;
for(var t_10=0; t_10 < t_12.length; t_10++) {
var t_13 = t_12[t_10];
frame.set("r", t_13);
frame.set("loop.index", t_10 + 1);
frame.set("loop.index0", t_10);
frame.set("loop.revindex", t_11 - t_10);
frame.set("loop.revindex0", t_11 - t_10 - 1);
frame.set("loop.first", t_10 === 0);
frame.set("loop.last", t_10 === t_11 - 1);
frame.set("loop.length", t_11);
output += runtime.suppressValue((lineno = 8, colno = 45, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "review_card"), "review_card", context, [t_13,runtime.contextOrFrameLookup(context, frame, "t")])), env.opts.autoescape);
;
}
}
frame = frame.pop();
output += "  </div>\n</section>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_content: b_content,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["services.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("base.html", true, "services.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
env.getTemplate("macros.html", false, "services.html", false, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
t_4.getExported(function(t_6,t_4) {
if(t_6) { cb(t_6); return; }
if(Object.prototype.hasOwnProperty.call(t_4, "service_card")) {
var t_7 = t_4.service_card;
} else {
cb(new Error("cannot import 'service_card'")); return;
}
context.setVariable("service_card", t_7);
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_9,t_8) {
if(t_9) { cb(t_9); return; }
output += t_8;
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "<section class=\"section page-head\">\n  <div class=\"wrap\">\n    <h1>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"services_title"), env.opts.autoescape);
output += "</h1>\n    <p class=\"lead\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"services_intro"), env.opts.autoescape);
output += "</p>\n  </div>\n</section>\n<section class=\"section tight\">\n  <div class=\"wrap grid services\">\n";
frame = frame.push();
var t_12 = runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "site")),"services");
if(t_12) {t_12 = runtime.fromIterator(t_12);
var t_11 = t_12.length;
for(var t_10=0; t_10 < t_12.length; t_10++) {
var t_13 = t_12[t_10];
frame.set("svc", t_13);
frame.set("loop.index", t_10 + 1);
frame.set("loop.index0", t_10);
frame.set("loop.revindex", t_11 - t_10);
frame.set("loop.revindex0", t_11 - t_10 - 1);
frame.set("loop.first", t_10 === 0);
frame.set("loop.last", t_10 === t_11 - 1);
frame.set("loop.length", t_11);
output += runtime.suppressValue((lineno = 11, colno = 49, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "service_card"), "service_card", context, [t_13,runtime.contextOrFrameLookup(context, frame, "t")])), env.opts.autoescape);
;
}
}
frame = frame.pop();
output += "  </div>\n</section>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_content: b_content,
root: root
};

})();
})();
