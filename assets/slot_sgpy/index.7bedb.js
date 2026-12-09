System.register("chunks:///_virtual/SgpyGameController.ts",["./rollupPluginModLoBabelHelpers.js","cc","./SlotGameController.ts","./SgpyTheme.ts"],(function(e){var t,o,r,n,l;return{setters:[function(e){t=e.inheritsLoose},function(e){o=e.cclegacy,r=e._decorator},function(e){n=e.SlotGameController},function(e){l=e.SGPY_THEME}],execute:function(){var c;o._RF.push({},"d966ebIzmNI8KoY470DUAWx","SgpyGameController",void 0);var u=r.ccclass;e("SgpyGameController",u("SgpyGameController")(c=function(e){function o(){return e.apply(this,arguments)||this}return t(o,e),o.prototype.getTheme=function(){return l},o}(n))||c);o._RF.pop()}}}));

System.register("chunks:///_virtual/SgpyTheme.ts",["cc","./I18n.ts","./SlotInfoText.ts"],(function(t){var s,e,n;return{setters:[function(t){s=t.cclegacy},function(t){e=t.I18n},function(t){n=t.SlotInfoText}],execute:function(){s._RF.push({},"e0026REsI1IfKgYjY/9dU+0","SgpyTheme",void 0);var o={base:95.44,ante:95.87,buy:95.53};function l(t){var s=[e.t("slot.sgpy.sym.wildHead"),e.t("slot.sgpy.sym.wild1"),e.t("slot.sgpy.sym.wild2")];return t.features.expandingWild&&s.push(e.t("slot.sgpy.sym.expand",{rows:t.reels.rows})),s.push("",e.t("slot.sgpy.sym.scatterHead"),e.t("slot.sgpy.sym.scatter1"),e.t("slot.sgpy.sym.scatter2")),t.features.expandingWild&&s.push(e.t("slot.sgpy.sym.scatter3")),{title:e.t("slot.sgpy.symTitle"),lines:s}}t("SGPY_THEME",{gameId:"sgpy",bundle:"slot_sgpy",title:"Three Kingdoms gold",symbolWinFx:{H1:"fx_h1_guanyu",H2:"fx_h2_caocao",H3:"fx_h3_liubei",H4:"fx_h4_diaochan"},wildPayText:function(){return e.t("slot.sgpy.wildPay")},scatterPayTitle:function(){return e.t("slot.sgpy.scatterTitle")},infoPages:function(t,s){var a=e.t("slot.sgpy.scatterName"),i=[n.rules(t),l(t),n.freeSpins(t,a,[e.t("slot.sgpy.fsReels")])],r=n.anteAndBuy(t,s,a);return r&&i.push(r),i.push(n.maxWin(t,s),n.fairness(t,o),n.controls(t)),i}});s._RF.pop()}}}));

System.register("chunks:///_virtual/slot_sgpy",["./SgpyGameController.ts","./SgpyTheme.ts"],(function(){return{setters:[null,null],execute:function(){}}}));

(function(r) {
  r('virtual:///prerequisite-imports/slot_sgpy', 'chunks:///_virtual/slot_sgpy'); 
})(function(mid, cid) {
    System.register(mid, [cid], function (_export, _context) {
    return {
        setters: [function(_m) {
            var _exportObj = {};

            for (var _key in _m) {
              if (_key !== "default" && _key !== "__esModule") _exportObj[_key] = _m[_key];
            }
      
            _export(_exportObj);
        }],
        execute: function () { }
    };
    });
});