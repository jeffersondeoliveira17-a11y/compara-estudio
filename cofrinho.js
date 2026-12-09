/* Cofrinho: mini jogo do porquinho (só celular, até 900 px). Arquivo separado de propósito: se o index.html falhar, a página continua inteira. */
(function () {
  if (window.__cfLoaded) return;
  window.__cfLoaded = 1;
  var topo = document.getElementById("topo");
  var header = topo && topo.querySelector(":scope>header");
  if (!header) return;
  var st = document.createElement("style");
  st.id = "cf-css";
  st.textContent =
    '\n/* ===== Cofrinho (mini jogo do porquinho) \u00b7 s\u00f3 celular ===== */\na:has(>.pv),a:has(>.pv):focus,a:has(>.pv):active{-webkit-tap-highlight-color:transparent;outline:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}\n#cfplay{display:none}\n#cfbar,#cfcream{display:none}\n@media (max-width:900px){\n#topo>header{transition:margin-bottom .6s cubic-bezier(.65,0,.35,1)}\n#cfplay{display:inline-flex;align-items:center;justify-content:center;border:0;background:transparent;padding:0 6px;margin-left:7px;min-height:44px;box-sizing:border-box;cursor:pointer;-webkit-tap-highlight-color:transparent}\n#topo.gopen>header{margin-bottom:286px;transition:margin-bottom 1s cubic-bezier(.3,1.28,.45,1)}\n#topo.gopen .nav-links{opacity:0;pointer-events:none;transition:opacity .3s}\n#topo .pig-l,#topo .pig-r,#topo .moeda-m{transition:margin-top .6s cubic-bezier(.65,0,.35,1)}\n#topo .moeda-m[style*="top: 350px"]{top:calc(216px + 34.3vw) !important;width:calc(22vw - 10px) !important}\n#topo .moeda-m[style*="top: 152px"]{left:calc(-7vw + 37px) !important;top:167px !important}\n#topo.gz .moeda-m[style*="top: 152px"]{z-index:11 !important;pointer-events:none}\n#topo.gz .pig-l{z-index:12 !important;pointer-events:none}\n#topo.gopen .moeda-m[style*="top: 152px"]{margin-top:228px;transition:margin-top 1s cubic-bezier(.3,1.28,.45,1)}\n#topo.gopen .pig-l{margin-top:128px;transition:margin-top 1s cubic-bezier(.3,1.28,.45,1)}\n#topo.gopen .pig-r,#topo.gopen .moeda-m[style*="top: 350px"]{margin-top:286px;transition:margin-top 1s cubic-bezier(.3,1.28,.45,1)}\n#cfcream{display:block;position:absolute;left:0;right:0;top:0;height:108px;z-index:-1;pointer-events:none;background:linear-gradient(#FFF8E8,#FFF8E8) top/100% calc(100% - 18px) no-repeat;transition:height .6s cubic-bezier(.65,0,.35,1)}\n#topo.gopen #cfcream{height:394px;transition:height 1s cubic-bezier(.3,1.28,.45,1)}\n#cfbar{display:block;position:absolute;left:0;right:0;top:0;height:108px;z-index:6;pointer-events:none;touch-action:pan-y;transition:height .6s cubic-bezier(.65,0,.35,1);font-family:Roboto,system-ui,sans-serif;color:#102532;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}\n#cfbar.open{height:378px;pointer-events:auto;touch-action:none;transition:height 1s cubic-bezier(.3,1.28,.45,1)}\n#cfbar *{-webkit-tap-highlight-color:transparent}\n#cfhud{position:absolute;left:24px;top:24px;opacity:0;transform:translateY(8px);transition:opacity .4s .5s,transform .4s .5s;pointer-events:none}\n#cfbar.open #cfhud{opacity:1;transform:none}\n#cfbar.ended #cfhud{opacity:0;transition:opacity .25s}\n#cfhud small{display:block;font-size:11px;font-weight:700;letter-spacing:.09em;text-transform:uppercase;color:#102532;opacity:.55}\n#cfhud b{display:block;font-size:40px;line-height:1.05;font-weight:900;letter-spacing:-.03em}\n#cflives{display:flex;gap:6px;margin-top:6px}\n#cflives i{width:12px;height:12px;border-radius:50%;background:#F6B003;box-shadow:inset 0 -2px 0 rgba(0,0,0,.18);transition:transform .25s,opacity .25s,background .25s}\n#cflives i.off{background:#102532;opacity:.18;transform:scale(.7)}\n#cfpig{display:none;position:absolute;left:0;top:0;width:63px;height:52px;will-change:transform;z-index:3;touch-action:none}\n#cfpig img,.cfghost img{display:block;width:100%;height:100%;object-fit:contain;object-position:50% 100%;pointer-events:none;-webkit-user-drag:none}\n#cfpig img{transform-origin:50% 100%}\n.cfghost{position:absolute;left:0;top:0;width:63px;height:52px;pointer-events:none;will-change:transform,opacity;opacity:0;z-index:2}\n#cfsh{position:absolute;left:0;top:0;width:52px;height:14px;background:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABoAAAAHCAYAAAAWAl2LAAAAgUlEQVR42mNgwAMKMjr+k0LjA4zIhk6YUcEI0/Tk2SsGGSkxhifPXhEyA65ORkoMRXzCjAq4+UzEWPLiBX76zLkrDDB9yDSyTxnRvY1suISEGNwwYgBMvYSEGNynMJ8xwbwHo2GSMMXE0DDMwMDAYGKkg2EJXeOIKICcumCY1FQHAJojd+n13Q4dAAAAAElFTkSuQmCC) center/100% 100% no-repeat;image-rendering:pixelated;opacity:.2;pointer-events:none;z-index:1;display:none}\n.cfleaf{position:absolute;left:0;top:0;width:38px;height:24px;image-rendering:pixelated;pointer-events:none;will-change:transform;z-index:3}\n.cfcoin{position:absolute;left:0;top:0;width:4.4px;height:22px;pointer-events:none;will-change:transform;z-index:4}\n.cfcoin img{display:block;width:100%;height:100%}\n.cfplus{position:absolute;left:0;top:0;font:900 14px/1 Roboto,system-ui,sans-serif;color:#102532;pointer-events:none;z-index:6;opacity:0}\n#cfover{position:absolute;left:0;right:0;top:70px;text-align:center;opacity:0;pointer-events:none;transform:translateY(8px);transition:opacity .35s,transform .35s;z-index:7}\n#cfover.on{opacity:1;pointer-events:auto;transform:none}\n#cfover b{display:block;font-size:26px;font-weight:900;letter-spacing:-.02em}\n#cfover p{margin:6px 0 14px;font-size:14px;font-weight:500;opacity:.75}\n#cfover button{height:42px;padding:0 20px;margin:0 4px;border:0;border-radius:999px;font:700 15px/42px Roboto,system-ui,sans-serif;cursor:pointer}\n#cfagain{background:#102532;color:#F6B003}\n#cfclose,#cfswap{background:transparent;color:#102532;box-shadow:inset 0 0 0 2px #102532}\n#cfover .row2{margin-top:10px}\n#cfover .row2 button{height:34px;line-height:34px;font-size:14px;padding:0 14px}\n#cfpick{position:absolute;left:0;right:0;top:54px;text-align:center;opacity:0;pointer-events:none;transform:translateY(10px);transition:opacity .35s,transform .35s;z-index:8}\n#cfpick.on{opacity:1;pointer-events:auto;transform:none}\n#cfpick b{display:block;margin-top:15px;font-size:22px;font-weight:900;letter-spacing:-.02em}\n#cfpick p{margin:4px 0 0;font-size:13px;font-weight:500;opacity:.65}\n#cfpick .cfopts{display:flex;justify-content:center;gap:34px;margin-top:22px}\n#cfpick button{position:relative;border:0;background:transparent;padding:0 0 18px;width:104px;font:700 14px Roboto,system-ui,sans-serif;color:#102532;cursor:pointer;transition:transform .15s}\n#cfpick button:active{transform:scale(.94)}\n#cfpick button{isolation:isolate;overflow:visible;padding-top:14px;margin-top:-14px}\n#cfpick .cfpg{position:relative;display:block;width:96px;margin:0 auto 16px}\n#cfpick .cfpg img{display:block;width:100%;height:auto;pointer-events:none}\n#cfpick .cfpg::after{content:"";position:absolute;left:12%;right:12%;bottom:-4px;height:7px;border-radius:50%;background:#0B1B24;opacity:.2;z-index:-1}\n#cfx{position:absolute;right:12px;top:13px;width:39px;height:39px;border:0;border-radius:0;background:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNyIgaGVpZ2h0PSIxNyIgdmlld0JveD0iMCAwIDE3IDE3IiBzaGFwZS1yZW5kZXJpbmc9ImNyaXNwRWRnZXMiPjxwYXRoIGZpbGw9IiMyZTMyM2QiIGQ9Ik0yIDBoMXYxaC0xek0zIDBoMXYxaC0xek00IDBoMXYxaC0xek01IDBoMXYxaC0xek02IDBoMXYxaC0xek03IDBoMXYxaC0xek04IDBoMXYxaC0xek05IDBoMXYxaC0xek0xMCAwaDF2MWgtMXpNMTEgMGgxdjFoLTF6TTEyIDBoMXYxaC0xek0xMyAwaDF2MWgtMXpNMTQgMGgxdjFoLTF6TTEgMWgxdjFoLTF6TTE1IDFoMXYxaC0xek0wIDJoMXYxaC0xek0xNiAyaDF2MWgtMXpNMCAzaDF2MWgtMXpNMTYgM2gxdjFoLTF6TTAgNGgxdjFoLTF6TTQgNGgxdjFoLTF6TTUgNGgxdjFoLTF6TTExIDRoMXYxaC0xek0xMiA0aDF2MWgtMXpNMTYgNGgxdjFoLTF6TTAgNWgxdjFoLTF6TTQgNWgxdjFoLTF6TTEwIDVoMXYxaC0xek0xNiA1aDF2MWgtMXpNMCA2aDF2MWgtMXpNNSA2aDF2MWgtMXpNMTYgNmgxdjFoLTF6TTAgN2gxdjFoLTF6TTE2IDdoMXYxaC0xek0wIDhoMXYxaC0xek0xNiA4aDF2MWgtMXpNMCA5aDF2MWgtMXpNMTYgOWgxdjFoLTF6TTAgMTBoMXYxaC0xek01IDEwaDF2MWgtMXpNMTYgMTBoMXYxaC0xek0wIDExaDF2MWgtMXpNNCAxMWgxdjFoLTF6TTE2IDExaDF2MWgtMXpNMCAxMmgxdjFoLTF6TTE2IDEyaDF2MWgtMXpNMCAxM2gxdjFoLTF6TTE2IDEzaDF2MWgtMXpNMCAxNGgxdjFoLTF6TTE2IDE0aDF2MWgtMXpNMSAxNWgxdjFoLTF6TTE1IDE1aDF2MWgtMXpNMiAxNmgxdjFoLTF6TTMgMTZoMXYxaC0xek00IDE2aDF2MWgtMXpNNSAxNmgxdjFoLTF6TTYgMTZoMXYxaC0xek03IDE2aDF2MWgtMXpNOCAxNmgxdjFoLTF6TTkgMTZoMXYxaC0xek0xMCAxNmgxdjFoLTF6TTExIDE2aDF2MWgtMXpNMTIgMTZoMXYxaC0xek0xMyAxNmgxdjFoLTF6TTE0IDE2aDF2MWgtMXoiLz48cGF0aCBmaWxsPSIjNzY3ZThjIiBkPSJNMiAxaDF2MWgtMXpNMyAxaDF2MWgtMXpNNCAxaDF2MWgtMXpNNSAxaDF2MWgtMXpNNiAxaDF2MWgtMXpNNyAxaDF2MWgtMXpNOCAxaDF2MWgtMXpNOSAxaDF2MWgtMXpNMTAgMWgxdjFoLTF6TTExIDFoMXYxaC0xek0xMiAxaDF2MWgtMXpNMTMgMWgxdjFoLTF6TTE0IDFoMXYxaC0xek0xIDJoMXYxaC0xek0yIDJoMXYxaC0xek0xNCAyaDF2MWgtMXpNMTUgMmgxdjFoLTF6TTEgM2gxdjFoLTF6TTE1IDNoMXYxaC0xek0xIDRoMXYxaC0xek0xNSA0aDF2MWgtMXpNMSA1aDF2MWgtMXpNNSA1aDF2MWgtMXpNNiA1aDF2MWgtMXpNMTEgNWgxdjFoLTF6TTEyIDVoMXYxaC0xek0xNSA1aDF2MWgtMXpNMSA2aDF2MWgtMXpNNiA2aDF2MWgtMXpNNyA2aDF2MWgtMXpNOCA2aDF2MWgtMXpNOSA2aDF2MWgtMXpNMTAgNmgxdjFoLTF6TTExIDZoMXYxaC0xek0xNSA2aDF2MWgtMXpNMSA3aDF2MWgtMXpNNiA3aDF2MWgtMXpNNyA3aDF2MWgtMXpNOCA3aDF2MWgtMXpNOSA3aDF2MWgtMXpNMTAgN2gxdjFoLTF6TTE1IDdoMXYxaC0xek0xIDhoMXYxaC0xek02IDhoMXYxaC0xek03IDhoMXYxaC0xek04IDhoMXYxaC0xek05IDhoMXYxaC0xek0xMCA4aDF2MWgtMXpNMTUgOGgxdjFoLTF6TTEgOWgxdjFoLTF6TTUgOWgxdjFoLTF6TTYgOWgxdjFoLTF6TTcgOWgxdjFoLTF6TTggOWgxdjFoLTF6TTkgOWgxdjFoLTF6TTEwIDloMXYxaC0xek0xNSA5aDF2MWgtMXpNMSAxMGgxdjFoLTF6TTYgMTBoMXYxaC0xek03IDEwaDF2MWgtMXpNOCAxMGgxdjFoLTF6TTkgMTBoMXYxaC0xek0xMCAxMGgxdjFoLTF6TTExIDEwaDF2MWgtMXpNMTUgMTBoMXYxaC0xek0xIDExaDF2MWgtMXpNNSAxMWgxdjFoLTF6TTYgMTFoMXYxaC0xek0xMCAxMWgxdjFoLTF6TTExIDExaDF2MWgtMXpNMTIgMTFoMXYxaC0xek0xNSAxMWgxdjFoLTF6TTEgMTJoMXYxaC0xek00IDEyaDF2MWgtMXpNNSAxMmgxdjFoLTF6TTExIDEyaDF2MWgtMXpNMTIgMTJoMXYxaC0xek0xNSAxMmgxdjFoLTF6TTEgMTNoMXYxaC0xek0xNSAxM2gxdjFoLTF6TTEgMTRoMXYxaC0xek0yIDE0aDF2MWgtMXpNMTQgMTRoMXYxaC0xek0xNSAxNGgxdjFoLTF6TTIgMTVoMXYxaC0xek0zIDE1aDF2MWgtMXpNNCAxNWgxdjFoLTF6TTUgMTVoMXYxaC0xek02IDE1aDF2MWgtMXpNNyAxNWgxdjFoLTF6TTggMTVoMXYxaC0xek05IDE1aDF2MWgtMXpNMTAgMTVoMXYxaC0xek0xMSAxNWgxdjFoLTF6TTEyIDE1aDF2MWgtMXpNMTMgMTVoMXYxaC0xek0xNCAxNWgxdjFoLTF6Ii8+PHBhdGggZmlsbD0iI2ZmZmZmZiIgZD0iTTMgMmgxdjFoLTF6TTQgMmgxdjFoLTF6TTUgMmgxdjFoLTF6TTkgMmgxdjFoLTF6TTIgM2gxdjFoLTF6TTEyIDZoMXYxaC0xek0xMSA3aDF2MWgtMXpNMTEgOGgxdjFoLTF6TTggMTFoMXYxaC0xek02IDEyaDF2MWgtMXpNNyAxMmgxdjFoLTF6Ii8+PHBhdGggZmlsbD0iI2MzYzhkMSIgZD0iTTYgMmgxdjFoLTF6TTcgMmgxdjFoLTF6TTggMmgxdjFoLTF6TTEwIDJoMXYxaC0xek0xMSAyaDF2MWgtMXpNMTIgMmgxdjFoLTF6TTEzIDJoMXYxaC0xek0zIDNoMXYxaC0xek00IDNoMXYxaC0xek01IDNoMXYxaC0xek02IDNoMXYxaC0xek03IDNoMXYxaC0xek04IDNoMXYxaC0xek05IDNoMXYxaC0xek0xMCAzaDF2MWgtMXpNMTEgM2gxdjFoLTF6TTEyIDNoMXYxaC0xek0xMyAzaDF2MWgtMXpNMTQgM2gxdjFoLTF6TTIgNGgxdjFoLTF6TTMgNGgxdjFoLTF6TTYgNGgxdjFoLTF6TTcgNGgxdjFoLTF6TTggNGgxdjFoLTF6TTkgNGgxdjFoLTF6TTEwIDRoMXYxaC0xek0xMyA0aDF2MWgtMXpNMTQgNGgxdjFoLTF6TTIgNWgxdjFoLTF6TTMgNWgxdjFoLTF6TTcgNWgxdjFoLTF6TTggNWgxdjFoLTF6TTkgNWgxdjFoLTF6TTEzIDVoMXYxaC0xek0xNCA1aDF2MWgtMXpNMiA2aDF2MWgtMXpNMyA2aDF2MWgtMXpNNCA2aDF2MWgtMXpNMTMgNmgxdjFoLTF6TTE0IDZoMXYxaC0xek0yIDdoMXYxaC0xek0zIDdoMXYxaC0xek00IDdoMXYxaC0xek01IDdoMXYxaC0xek0xMiA3aDF2MWgtMXpNMTMgN2gxdjFoLTF6TTE0IDdoMXYxaC0xek0yIDhoMXYxaC0xek0zIDhoMXYxaC0xek00IDhoMXYxaC0xek01IDhoMXYxaC0xek0xMiA4aDF2MWgtMXpNMTMgOGgxdjFoLTF6TTE0IDhoMXYxaC0xek0yIDloMXYxaC0xek0zIDloMXYxaC0xek00IDloMXYxaC0xek0xMSA5aDF2MWgtMXpNMTIgOWgxdjFoLTF6TTEzIDloMXYxaC0xek0xNCA5aDF2MWgtMXpNMiAxMGgxdjFoLTF6TTMgMTBoMXYxaC0xek00IDEwaDF2MWgtMXpNMTIgMTBoMXYxaC0xek0xMyAxMGgxdjFoLTF6TTE0IDEwaDF2MWgtMXpNMiAxMWgxdjFoLTF6TTMgMTFoMXYxaC0xek03IDExaDF2MWgtMXpNOSAxMWgxdjFoLTF6TTEzIDExaDF2MWgtMXpNMTQgMTFoMXYxaC0xek0yIDEyaDF2MWgtMXpNMyAxMmgxdjFoLTF6TTggMTJoMXYxaC0xek05IDEyaDF2MWgtMXpNMTAgMTJoMXYxaC0xek0xMyAxMmgxdjFoLTF6TTE0IDEyaDF2MWgtMXpNMiAxM2gxdjFoLTF6TTMgMTNoMXYxaC0xek00IDEzaDF2MWgtMXpNNSAxM2gxdjFoLTF6TTYgMTNoMXYxaC0xek03IDEzaDF2MWgtMXpNOCAxM2gxdjFoLTF6TTkgMTNoMXYxaC0xek0xMCAxM2gxdjFoLTF6TTExIDEzaDF2MWgtMXpNMTIgMTNoMXYxaC0xek0xMyAxM2gxdjFoLTF6TTE0IDEzaDF2MWgtMXpNMyAxNGgxdjFoLTF6TTQgMTRoMXYxaC0xek01IDE0aDF2MWgtMXpNNiAxNGgxdjFoLTF6TTcgMTRoMXYxaC0xek04IDE0aDF2MWgtMXpNOSAxNGgxdjFoLTF6TTEwIDE0aDF2MWgtMXpNMTEgMTRoMXYxaC0xek0xMiAxNGgxdjFoLTF6TTEzIDE0aDF2MWgtMXoiLz48L3N2Zz4=) center/29px 29px no-repeat;image-rendering:pixelated;box-shadow:none;color:transparent;font-size:0;padding:0;cursor:pointer;opacity:0;pointer-events:none;transition:opacity .3s;z-index:9}\n#cfbar.open.gplay:not(.ended) #cfx,#cfbar.open.picking:has(#cfpick.on) #cfx{opacity:1;pointer-events:auto;transition:opacity .4s .5s}\n#cfx:active{transform:translateY(1px)}\n#cfpl{position:absolute;right:12px;top:13px;width:39px;height:39px;border:0;border-radius:0;background:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNyIgaGVpZ2h0PSIxNyIgdmlld0JveD0iMCAwIDE3IDE3IiBzaGFwZS1yZW5kZXJpbmc9ImNyaXNwRWRnZXMiPjxwYXRoIGZpbGw9IiMyZTMyM2QiIGQ9Ik0yIDBoMXYxaC0xek0zIDBoMXYxaC0xek00IDBoMXYxaC0xek01IDBoMXYxaC0xek02IDBoMXYxaC0xek03IDBoMXYxaC0xek04IDBoMXYxaC0xek05IDBoMXYxaC0xek0xMCAwaDF2MWgtMXpNMTEgMGgxdjFoLTF6TTEyIDBoMXYxaC0xek0xMyAwaDF2MWgtMXpNMTQgMGgxdjFoLTF6TTEgMWgxdjFoLTF6TTE1IDFoMXYxaC0xek0wIDJoMXYxaC0xek0xNiAyaDF2MWgtMXpNMCAzaDF2MWgtMXpNMTYgM2gxdjFoLTF6TTAgNGgxdjFoLTF6TTUgNGgxdjFoLTF6TTYgNGgxdjFoLTF6TTE2IDRoMXYxaC0xek0wIDVoMXYxaC0xek01IDVoMXYxaC0xek03IDVoMXYxaC0xek0xNiA1aDF2MWgtMXpNMCA2aDF2MWgtMXpNNSA2aDF2MWgtMXpNOCA2aDF2MWgtMXpNMTYgNmgxdjFoLTF6TTAgN2gxdjFoLTF6TTUgN2gxdjFoLTF6TTkgN2gxdjFoLTF6TTE2IDdoMXYxaC0xek0wIDhoMXYxaC0xek01IDhoMXYxaC0xek0xMCA4aDF2MWgtMXpNMTYgOGgxdjFoLTF6TTAgOWgxdjFoLTF6TTUgOWgxdjFoLTF6TTkgOWgxdjFoLTF6TTE2IDloMXYxaC0xek0wIDEwaDF2MWgtMXpNNSAxMGgxdjFoLTF6TTggMTBoMXYxaC0xek0xNiAxMGgxdjFoLTF6TTAgMTFoMXYxaC0xek01IDExaDF2MWgtMXpNNyAxMWgxdjFoLTF6TTE2IDExaDF2MWgtMXpNMCAxMmgxdjFoLTF6TTUgMTJoMXYxaC0xek02IDEyaDF2MWgtMXpNMTYgMTJoMXYxaC0xek0wIDEzaDF2MWgtMXpNMTYgMTNoMXYxaC0xek0wIDE0aDF2MWgtMXpNMTYgMTRoMXYxaC0xek0xIDE1aDF2MWgtMXpNMTUgMTVoMXYxaC0xek0yIDE2aDF2MWgtMXpNMyAxNmgxdjFoLTF6TTQgMTZoMXYxaC0xek01IDE2aDF2MWgtMXpNNiAxNmgxdjFoLTF6TTcgMTZoMXYxaC0xek04IDE2aDF2MWgtMXpNOSAxNmgxdjFoLTF6TTEwIDE2aDF2MWgtMXpNMTEgMTZoMXYxaC0xek0xMiAxNmgxdjFoLTF6TTEzIDE2aDF2MWgtMXpNMTQgMTZoMXYxaC0xeiIvPjxwYXRoIGZpbGw9IiM3NjdlOGMiIGQ9Ik0yIDFoMXYxaC0xek0zIDFoMXYxaC0xek00IDFoMXYxaC0xek01IDFoMXYxaC0xek02IDFoMXYxaC0xek03IDFoMXYxaC0xek04IDFoMXYxaC0xek05IDFoMXYxaC0xek0xMCAxaDF2MWgtMXpNMTEgMWgxdjFoLTF6TTEyIDFoMXYxaC0xek0xMyAxaDF2MWgtMXpNMTQgMWgxdjFoLTF6TTEgMmgxdjFoLTF6TTIgMmgxdjFoLTF6TTE0IDJoMXYxaC0xek0xNSAyaDF2MWgtMXpNMSAzaDF2MWgtMXpNMTUgM2gxdjFoLTF6TTEgNGgxdjFoLTF6TTE1IDRoMXYxaC0xek0xIDVoMXYxaC0xek02IDVoMXYxaC0xek0xNSA1aDF2MWgtMXpNMSA2aDF2MWgtMXpNNiA2aDF2MWgtMXpNNyA2aDF2MWgtMXpNMTUgNmgxdjFoLTF6TTEgN2gxdjFoLTF6TTYgN2gxdjFoLTF6TTcgN2gxdjFoLTF6TTggN2gxdjFoLTF6TTE1IDdoMXYxaC0xek0xIDhoMXYxaC0xek02IDhoMXYxaC0xek03IDhoMXYxaC0xek04IDhoMXYxaC0xek05IDhoMXYxaC0xek0xNSA4aDF2MWgtMXpNMSA5aDF2MWgtMXpNNiA5aDF2MWgtMXpNNyA5aDF2MWgtMXpNOCA5aDF2MWgtMXpNMTUgOWgxdjFoLTF6TTEgMTBoMXYxaC0xek02IDEwaDF2MWgtMXpNNyAxMGgxdjFoLTF6TTE1IDEwaDF2MWgtMXpNMSAxMWgxdjFoLTF6TTYgMTFoMXYxaC0xek0xNSAxMWgxdjFoLTF6TTEgMTJoMXYxaC0xek0xNSAxMmgxdjFoLTF6TTEgMTNoMXYxaC0xek0xNSAxM2gxdjFoLTF6TTEgMTRoMXYxaC0xek0yIDE0aDF2MWgtMXpNMTQgMTRoMXYxaC0xek0xNSAxNGgxdjFoLTF6TTIgMTVoMXYxaC0xek0zIDE1aDF2MWgtMXpNNCAxNWgxdjFoLTF6TTUgMTVoMXYxaC0xek02IDE1aDF2MWgtMXpNNyAxNWgxdjFoLTF6TTggMTVoMXYxaC0xek05IDE1aDF2MWgtMXpNMTAgMTVoMXYxaC0xek0xMSAxNWgxdjFoLTF6TTEyIDE1aDF2MWgtMXpNMTMgMTVoMXYxaC0xek0xNCAxNWgxdjFoLTF6Ii8+PHBhdGggZmlsbD0iI2ZmZmZmZiIgZD0iTTMgMmgxdjFoLTF6TTQgMmgxdjFoLTF6TTUgMmgxdjFoLTF6TTkgMmgxdjFoLTF6TTIgM2gxdjFoLTF6Ii8+PHBhdGggZmlsbD0iI2MzYzhkMSIgZD0iTTYgMmgxdjFoLTF6TTcgMmgxdjFoLTF6TTggMmgxdjFoLTF6TTEwIDJoMXYxaC0xek0xMSAyaDF2MWgtMXpNMTIgMmgxdjFoLTF6TTEzIDJoMXYxaC0xek0zIDNoMXYxaC0xek00IDNoMXYxaC0xek01IDNoMXYxaC0xek02IDNoMXYxaC0xek03IDNoMXYxaC0xek04IDNoMXYxaC0xek05IDNoMXYxaC0xek0xMCAzaDF2MWgtMXpNMTEgM2gxdjFoLTF6TTEyIDNoMXYxaC0xek0xMyAzaDF2MWgtMXpNMTQgM2gxdjFoLTF6TTIgNGgxdjFoLTF6TTMgNGgxdjFoLTF6TTQgNGgxdjFoLTF6TTcgNGgxdjFoLTF6TTggNGgxdjFoLTF6TTkgNGgxdjFoLTF6TTEwIDRoMXYxaC0xek0xMSA0aDF2MWgtMXpNMTIgNGgxdjFoLTF6TTEzIDRoMXYxaC0xek0xNCA0aDF2MWgtMXpNMiA1aDF2MWgtMXpNMyA1aDF2MWgtMXpNNCA1aDF2MWgtMXpNOCA1aDF2MWgtMXpNOSA1aDF2MWgtMXpNMTAgNWgxdjFoLTF6TTExIDVoMXYxaC0xek0xMiA1aDF2MWgtMXpNMTMgNWgxdjFoLTF6TTE0IDVoMXYxaC0xek0yIDZoMXYxaC0xek0zIDZoMXYxaC0xek00IDZoMXYxaC0xek05IDZoMXYxaC0xek0xMCA2aDF2MWgtMXpNMTEgNmgxdjFoLTF6TTEyIDZoMXYxaC0xek0xMyA2aDF2MWgtMXpNMTQgNmgxdjFoLTF6TTIgN2gxdjFoLTF6TTMgN2gxdjFoLTF6TTQgN2gxdjFoLTF6TTEwIDdoMXYxaC0xek0xMSA3aDF2MWgtMXpNMTIgN2gxdjFoLTF6TTEzIDdoMXYxaC0xek0xNCA3aDF2MWgtMXpNMiA4aDF2MWgtMXpNMyA4aDF2MWgtMXpNNCA4aDF2MWgtMXpNMTEgOGgxdjFoLTF6TTEyIDhoMXYxaC0xek0xMyA4aDF2MWgtMXpNMTQgOGgxdjFoLTF6TTIgOWgxdjFoLTF6TTMgOWgxdjFoLTF6TTQgOWgxdjFoLTF6TTEwIDloMXYxaC0xek0xMSA5aDF2MWgtMXpNMTIgOWgxdjFoLTF6TTEzIDloMXYxaC0xek0xNCA5aDF2MWgtMXpNMiAxMGgxdjFoLTF6TTMgMTBoMXYxaC0xek00IDEwaDF2MWgtMXpNOSAxMGgxdjFoLTF6TTEwIDEwaDF2MWgtMXpNMTEgMTBoMXYxaC0xek0xMiAxMGgxdjFoLTF6TTEzIDEwaDF2MWgtMXpNMTQgMTBoMXYxaC0xek0yIDExaDF2MWgtMXpNMyAxMWgxdjFoLTF6TTQgMTFoMXYxaC0xek04IDExaDF2MWgtMXpNOSAxMWgxdjFoLTF6TTEwIDExaDF2MWgtMXpNMTEgMTFoMXYxaC0xek0xMiAxMWgxdjFoLTF6TTEzIDExaDF2MWgtMXpNMTQgMTFoMXYxaC0xek0yIDEyaDF2MWgtMXpNMyAxMmgxdjFoLTF6TTQgMTJoMXYxaC0xek03IDEyaDF2MWgtMXpNOCAxMmgxdjFoLTF6TTkgMTJoMXYxaC0xek0xMCAxMmgxdjFoLTF6TTExIDEyaDF2MWgtMXpNMTIgMTJoMXYxaC0xek0xMyAxMmgxdjFoLTF6TTE0IDEyaDF2MWgtMXpNMiAxM2gxdjFoLTF6TTMgMTNoMXYxaC0xek00IDEzaDF2MWgtMXpNNSAxM2gxdjFoLTF6TTYgMTNoMXYxaC0xek03IDEzaDF2MWgtMXpNOCAxM2gxdjFoLTF6TTkgMTNoMXYxaC0xek0xMCAxM2gxdjFoLTF6TTExIDEzaDF2MWgtMXpNMTIgMTNoMXYxaC0xek0xMyAxM2gxdjFoLTF6TTE0IDEzaDF2MWgtMXpNMyAxNGgxdjFoLTF6TTQgMTRoMXYxaC0xek01IDE0aDF2MWgtMXpNNiAxNGgxdjFoLTF6TTcgMTRoMXYxaC0xek04IDE0aDF2MWgtMXpNOSAxNGgxdjFoLTF6TTEwIDE0aDF2MWgtMXpNMTEgMTRoMXYxaC0xek0xMiAxNGgxdjFoLTF6TTEzIDE0aDF2MWgtMXoiLz48L3N2Zz4=) center/29px 29px no-repeat;image-rendering:pixelated;box-shadow:none;color:transparent;font-size:0;padding:0;cursor:pointer;opacity:0;pointer-events:none;transition:opacity .3s;z-index:9}\n#cfbar.ended:not(.gover) #cfpl{opacity:1;pointer-events:auto;transition:opacity .4s .3s}\n#cfpl:active{transform:translateY(1px)}\n#cfcoin,#cfrank{position:absolute;left:0;right:0;top:0;text-align:center;opacity:0;pointer-events:none;transition:opacity .35s;z-index:7}\n#cfcoin.on,#cfrank.on{opacity:1;pointer-events:auto}\n#cfcoin{cursor:pointer;height:378px}\n#cfintro{box-shadow:0 26px 0 #0B0F1C;position:absolute;left:0;right:0;top:0;height:400px;opacity:0;pointer-events:none;transition:opacity .35s;z-index:7;cursor:pointer;overflow:hidden}\n#cfintro.on{opacity:1;pointer-events:auto}\n#cfintro canvas{image-rendering:pixelated}\n.cfpt{display:flex;align-items:center;justify-content:center;gap:12px;margin:0 0 10px;padding-right:26px}\n.cfpt .cfcnc{width:36px;height:48px;flex:0 0 36px}\n.cfpt .cfcn{transform:scale(3)}\n.cfcnw{display:flex;align-items:center;justify-content:center;gap:12px;margin-top:92px}\n.cfcnc{position:relative;width:24px;height:32px;flex:0 0 24px}\n.cfcn{position:absolute;left:0;top:0;width:12px;height:16px;background-repeat:no-repeat;background-size:84px 16px;image-rendering:pixelated;transform:scale(2);transform-origin:0 0;animation:cfcn .7s steps(7) infinite}\n@keyframes cfcn{from{background-position:0 0}to{background-position:-84px 0}}\n@keyframes cfbl{0%,49%{opacity:1}50%,100%{opacity:0}}\n.cfbl{animation:cfbl 1s steps(1) infinite}\n#cfrank canvas.cfrk{position:absolute;left:50%;top:0;margin-left:-180px;width:360px;height:378px;image-rendering:pixelated}\n#cfbar.picking #cfhud,#cfbar.picking #cflives{opacity:0}\n#cftip{position:absolute;left:0;right:0;top:150px;text-align:center;font-size:14px;font-weight:700;opacity:0;transition:opacity .4s;pointer-events:none;z-index:7}\n#cftip.on{opacity:.75}\n\n\n#cfpick .cfpg{margin-bottom:34px}\n#cfpick .cfpg img{transform-origin:50% 100%;animation:cfpulo1 3.6s linear infinite;animation-delay:0s}\n#cfpick button+button .cfpg img{animation-name:cfpulo2;animation-delay:-1.8s}\n#cfpick .cfpg::after{left:50%;right:auto;width:52px;margin-left:0;bottom:-23px;height:14px;border-radius:0;background:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABoAAAAHCAYAAAAWAl2LAAAAiklEQVR4XmNgwAM2rDrwHyRNLI0PMMIkQYYFhDkwwgw9sO8Eg4OTBZgmBGDqQDQyAJkH4zPBXIzPkjPnroDV46J7euaA5WGOgtEwR4MA3AcwAFMEMtTESAduODEAph5EgwDMhyBPMMG8B6NhkjDFxNAgNTB1JSUpGJaAfUSvOCIKIKc6EBtXKsQHAAWVgKkyGWaRAAAAAElFTkSuQmCC) center/100% 100% no-repeat;image-rendering:pixelated;animation:cfpulo1s 3.6s linear infinite;transform:translateX(-50%)}\n#cfpick button+button .cfpg::after{animation-name:cfpulo2s;animation-delay:-1.8s}\n#cfpick .cfopts{margin-top:108px}\n@keyframes cfpulo1{0.0%{transform:translateY(15.0px) scale(1.175,0.724)}1.068%{transform:translateY(-1.0px) scale(1.084,0.852)}2.137%{transform:translateY(-8.9px) scale(1.063,0.885)}3.205%{transform:translateY(-12.6px) scale(1.039,0.926)}4.274%{transform:translateY(-14.3px) scale(1.017,0.966)}5.342%{transform:translateY(-15.3px) scale(1.003,0.993)}6.41%{transform:translateY(-15.6px) scale(0.987,1.027)}7.479%{transform:translateY(-15.3px) scale(0.968,1.067)}8.547%{transform:translateY(-14.6px) scale(0.950,1.108)}9.615%{transform:translateY(-13.9px) scale(0.936,1.141)}10.684%{transform:translateY(-15.3px) scale(0.962,1.081)}11.752%{transform:translateY(-16.9px) scale(0.997,1.007)}12.821%{transform:translateY(-18.3px) scale(1.028,0.946)}13.889%{transform:translateY(-17.3px) scale(1.014,0.973)}14.957%{transform:translateY(-15.9px) scale(0.997,1.007)}16.026%{transform:translateY(-15.3px) scale(0.993,1.013)}17.094%{transform:translateY(-14.6px) scale(0.997,1.007)}18.162%{transform:translateY(-13.6px) scale(0.993,1.013)}19.231%{transform:translateY(-12.3px) scale(0.993,1.013)}20.299%{transform:translateY(-10.9px) scale(0.997,1.007)}21.368%{transform:translateY(-8.9px) scale(0.993,1.013)}22.436%{transform:translateY(-6.6px) scale(0.993,1.013)}23.504%{transform:translateY(-3.6px) scale(0.993,1.013)}24.573%{transform:translateY(0.4px) scale(0.993,1.013)}25.641%{transform:translateY(5.7px) scale(0.993,1.013)}26.709%{transform:translateY(11.3px) scale(1.047,0.912)}27.778%{transform:translateY(15.0px) scale(1.220,0.672)}28.846%{transform:translateY(-8.9px) scale(1.102,0.824)}29.915%{transform:translateY(-20.9px) scale(1.076,0.864)}30.983%{transform:translateY(-26.4px) scale(1.047,0.912)}32.051%{transform:translateY(-28.9px) scale(1.021,0.960)}33.12%{transform:translateY(-30.4px) scale(1.004,0.992)}34.188%{transform:translateY(-30.9px) scale(0.984,1.032)}35.256%{transform:translateY(-30.4px) scale(0.962,1.080)}36.325%{transform:translateY(-29.4px) scale(0.942,1.128)}37.393%{transform:translateY(-28.4px) scale(0.925,1.168)}38.462%{transform:translateY(-30.4px) scale(0.955,1.096)}39.53%{transform:translateY(-32.9px) scale(0.996,1.008)}40.598%{transform:translateY(-34.9px) scale(1.034,0.936)}41.667%{transform:translateY(-33.4px) scale(1.016,0.968)}42.735%{transform:translateY(-31.4px) scale(0.996,1.008)}43.803%{transform:translateY(-30.4px) scale(0.992,1.016)}44.872%{transform:translateY(-29.4px) scale(0.996,1.008)}45.94%{transform:translateY(-27.9px) scale(0.992,1.016)}47.009%{transform:translateY(-25.9px) scale(0.992,1.016)}48.077%{transform:translateY(-23.9px) scale(0.996,1.008)}49.145%{transform:translateY(-20.9px) scale(0.992,1.016)}50.214%{transform:translateY(-17.4px) scale(0.992,1.016)}51.282%{transform:translateY(-12.9px) scale(0.992,1.016)}52.35%{transform:translateY(-7.0px) scale(0.992,1.016)}53.419%{transform:translateY(1.0px) scale(0.992,1.016)}54.487%{transform:translateY(9.5px) scale(1.056,0.896)}55.556%{transform:translateY(15.0px) scale(1.250,0.620)}56.624%{transform:translateY(-16.9px) scale(1.121,0.796)}57.692%{transform:translateY(-32.9px) scale(1.089,0.843)}58.761%{transform:translateY(-40.2px) scale(1.055,0.898)}59.829%{transform:translateY(-43.5px) scale(1.024,0.954)}60.897%{transform:translateY(-45.5px) scale(1.005,0.991)}61.966%{transform:translateY(-46.2px) scale(0.982,1.037)}63.034%{transform:translateY(-45.5px) scale(0.957,1.093)}64.103%{transform:translateY(-44.2px) scale(0.933,1.148)}65.171%{transform:translateY(-42.9px) scale(0.915,1.195)}66.239%{transform:translateY(-45.5px) scale(0.949,1.111)}67.308%{transform:translateY(-48.9px) scale(0.995,1.009)}68.376%{transform:translateY(-51.5px) scale(1.039,0.926)}69.444%{transform:translateY(-49.5px) scale(1.019,0.963)}70.513%{transform:translateY(-46.9px) scale(0.995,1.009)}71.581%{transform:translateY(-45.5px) scale(0.991,1.019)}72.65%{transform:translateY(-44.2px) scale(0.995,1.009)}73.718%{transform:translateY(-42.2px) scale(0.991,1.019)}74.786%{transform:translateY(-39.6px) scale(0.991,1.019)}75.855%{transform:translateY(-36.9px) scale(0.995,1.009)}76.923%{transform:translateY(-32.9px) scale(0.991,1.019)}77.991%{transform:translateY(-28.2px) scale(0.991,1.019)}79.06%{transform:translateY(-22.3px) scale(0.991,1.019)}80.128%{transform:translateY(-14.3px) scale(0.991,1.019)}81.197%{transform:translateY(-3.6px) scale(0.991,1.019)}82.265%{transform:translateY(7.7px) scale(1.066,0.880)}86.667%{transform:translateY(15.0px) scale(1.000,1.000)}100.0%{transform:translateY(15.0px) scale(1.000,1.000)}}\n@keyframes cfpulo1s{0.0%{transform:translateX(-50%) scale(1.684,1.320);opacity:0.687}1.068%{transform:translateX(-50%) scale(1.353,1.000);opacity:0.555}2.137%{transform:translateX(-50%) scale(1.199,1.000);opacity:0.493}3.205%{transform:translateX(-50%) scale(1.110,1.000);opacity:0.458}4.274%{transform:translateX(-50%) scale(1.055,1.000);opacity:0.436}5.342%{transform:translateX(-50%) scale(1.033,1.000);opacity:0.427}6.41%{transform:translateX(-50%) scale(1.011,1.000);opacity:0.418}7.479%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.414}8.547%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.414}9.615%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.414}10.684%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.414}11.752%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.414}12.821%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.414}13.889%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.414}14.957%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.414}16.026%{transform:translateX(-50%) scale(1.022,1.000);opacity:0.423}17.094%{transform:translateX(-50%) scale(1.033,1.000);opacity:0.427}18.162%{transform:translateX(-50%) scale(1.044,1.000);opacity:0.432}19.231%{transform:translateX(-50%) scale(1.066,1.000);opacity:0.440}20.299%{transform:translateX(-50%) scale(1.088,1.000);opacity:0.449}21.368%{transform:translateX(-50%) scale(1.121,1.000);opacity:0.462}22.436%{transform:translateX(-50%) scale(1.166,1.000);opacity:0.480}23.504%{transform:translateX(-50%) scale(1.210,1.000);opacity:0.498}24.573%{transform:translateX(-50%) scale(1.276,1.000);opacity:0.524}25.641%{transform:translateX(-50%) scale(1.364,1.000);opacity:0.559}26.709%{transform:translateX(-50%) scale(1.486,1.000);opacity:0.608}27.778%{transform:translateX(-50%) scale(1.812,1.380);opacity:0.740}28.846%{transform:translateX(-50%) scale(1.419,1.000);opacity:0.581}29.915%{transform:translateX(-50%) scale(1.236,1.000);opacity:0.509}30.983%{transform:translateX(-50%) scale(1.131,1.000);opacity:0.467}32.051%{transform:translateX(-50%) scale(1.066,1.000);opacity:0.440}33.12%{transform:translateX(-50%) scale(1.039,1.000);opacity:0.429}34.188%{transform:translateX(-50%) scale(1.013,1.000);opacity:0.418}35.256%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.414}36.325%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.414}37.393%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.414}38.462%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.414}39.53%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.414}40.598%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.414}41.667%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.414}42.735%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.414}43.803%{transform:translateX(-50%) scale(1.026,1.000);opacity:0.425}44.872%{transform:translateX(-50%) scale(1.039,1.000);opacity:0.429}45.94%{transform:translateX(-50%) scale(1.052,1.000);opacity:0.436}47.009%{transform:translateX(-50%) scale(1.079,1.000);opacity:0.445}48.077%{transform:translateX(-50%) scale(1.105,1.000);opacity:0.456}49.145%{transform:translateX(-50%) scale(1.144,1.000);opacity:0.471}50.214%{transform:translateX(-50%) scale(1.197,1.000);opacity:0.493}51.282%{transform:translateX(-50%) scale(1.249,1.000);opacity:0.513}52.35%{transform:translateX(-50%) scale(1.328,1.000);opacity:0.546}53.419%{transform:translateX(-50%) scale(1.432,1.000);opacity:0.588}54.487%{transform:translateX(-50%) scale(1.577,1.000);opacity:0.645}55.556%{transform:translateX(-50%) scale(1.941,1.440);opacity:0.790}56.624%{transform:translateX(-50%) scale(1.486,1.000);opacity:0.608}57.692%{transform:translateX(-50%) scale(1.273,1.000);opacity:0.524}58.761%{transform:translateX(-50%) scale(1.152,1.000);opacity:0.476}59.829%{transform:translateX(-50%) scale(1.076,1.000);opacity:0.445}60.897%{transform:translateX(-50%) scale(1.046,1.000);opacity:0.432}61.966%{transform:translateX(-50%) scale(1.015,1.000);opacity:0.421}63.034%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.414}64.103%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.414}65.171%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.414}66.239%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.414}67.308%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.414}68.376%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.414}69.444%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.414}70.513%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.414}71.581%{transform:translateX(-50%) scale(1.030,1.000);opacity:0.427}72.65%{transform:translateX(-50%) scale(1.046,1.000);opacity:0.432}73.718%{transform:translateX(-50%) scale(1.061,1.000);opacity:0.438}74.786%{transform:translateX(-50%) scale(1.091,1.000);opacity:0.451}75.855%{transform:translateX(-50%) scale(1.121,1.000);opacity:0.462}76.923%{transform:translateX(-50%) scale(1.167,1.000);opacity:0.480}77.991%{transform:translateX(-50%) scale(1.228,1.000);opacity:0.504}79.06%{transform:translateX(-50%) scale(1.288,1.000);opacity:0.528}80.128%{transform:translateX(-50%) scale(1.379,1.000);opacity:0.566}81.197%{transform:translateX(-50%) scale(1.501,1.000);opacity:0.614}82.265%{transform:translateX(-50%) scale(1.668,1.000);opacity:0.680}86.667%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.414}100.0%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.414}}\n@keyframes cfpulo2{0.0%{transform:translateY(15.0px) scale(1.176,0.723)}1.068%{transform:translateY(-1.2px) scale(1.086,0.848)}2.137%{transform:translateY(-9.3px) scale(1.065,0.881)}3.205%{transform:translateY(-13.4px) scale(1.046,0.914)}4.274%{transform:translateY(-15.1px) scale(1.024,0.954)}5.342%{transform:translateY(-16.1px) scale(1.010,0.980)}6.41%{transform:translateY(-16.1px) scale(0.990,1.020)}7.479%{transform:translateY(-16.1px) scale(0.975,1.053)}8.547%{transform:translateY(-15.4px) scale(0.957,1.092)}9.615%{transform:translateY(-14.8px) scale(0.943,1.125)}10.684%{transform:translateY(-16.1px) scale(0.969,1.066)}11.752%{transform:translateY(-17.8px) scale(1.003,0.993)}12.821%{transform:translateY(-19.2px) scale(1.035,0.934)}13.889%{transform:translateY(-17.8px) scale(1.017,0.967)}14.957%{transform:translateY(-16.8px) scale(1.003,0.993)}16.026%{transform:translateY(-16.1px) scale(1.000,1.000)}17.094%{transform:translateY(-15.4px) scale(1.003,0.993)}18.162%{transform:translateY(-14.4px) scale(1.000,1.000)}19.231%{transform:translateY(-13.1px) scale(1.000,1.000)}20.299%{transform:translateY(-11.7px) scale(1.000,1.000)}21.368%{transform:translateY(-9.7px) scale(1.000,1.000)}22.436%{transform:translateY(-7.3px) scale(1.000,1.000)}23.504%{transform:translateY(-4.3px) scale(1.000,1.000)}24.573%{transform:translateY(-0.2px) scale(1.000,1.000)}25.641%{transform:translateY(5.2px) scale(1.000,1.000)}26.709%{transform:translateY(10.9px) scale(1.053,0.901)}27.778%{transform:translateY(15.0px) scale(1.221,0.671)}28.846%{transform:translateY(-9.3px) scale(1.104,0.820)}29.915%{transform:translateY(-21.5px) scale(1.079,0.859)}30.983%{transform:translateY(-27.6px) scale(1.055,0.898)}32.051%{transform:translateY(-30.1px) scale(1.029,0.945)}33.12%{transform:translateY(-31.7px) scale(1.012,0.976)}34.188%{transform:translateY(-31.7px) scale(0.988,1.024)}35.256%{transform:translateY(-31.7px) scale(0.970,1.063)}36.325%{transform:translateY(-30.6px) scale(0.949,1.110)}37.393%{transform:translateY(-29.6px) scale(0.933,1.149)}38.462%{transform:translateY(-31.7px) scale(0.963,1.078)}39.53%{transform:translateY(-34.2px) scale(1.004,0.992)}40.598%{transform:translateY(-36.2px) scale(1.042,0.922)}41.667%{transform:translateY(-34.2px) scale(1.020,0.961)}42.735%{transform:translateY(-32.7px) scale(1.004,0.992)}43.803%{transform:translateY(-31.7px) scale(1.000,1.000)}44.872%{transform:translateY(-30.6px) scale(1.004,0.992)}45.94%{transform:translateY(-29.1px) scale(1.000,1.000)}47.009%{transform:translateY(-27.1px) scale(1.000,1.000)}48.077%{transform:translateY(-25.1px) scale(1.000,1.000)}49.145%{transform:translateY(-22.0px) scale(1.000,1.000)}50.214%{transform:translateY(-18.5px) scale(1.000,1.000)}51.282%{transform:translateY(-13.9px) scale(1.000,1.000)}52.35%{transform:translateY(-7.8px) scale(1.000,1.000)}53.419%{transform:translateY(0.3px) scale(1.000,1.000)}54.487%{transform:translateY(8.9px) scale(1.065,0.882)}55.556%{transform:translateY(15.0px) scale(1.250,0.619)}56.624%{transform:translateY(-17.5px) scale(1.124,0.791)}57.692%{transform:translateY(-33.7px) scale(1.093,0.837)}58.761%{transform:translateY(-41.8px) scale(1.065,0.882)}59.829%{transform:translateY(-45.2px) scale(1.033,0.936)}60.897%{transform:translateY(-47.2px) scale(1.014,0.973)}61.966%{transform:translateY(-47.2px) scale(0.987,1.027)}63.034%{transform:translateY(-47.2px) scale(0.966,1.073)}64.103%{transform:translateY(-45.9px) scale(0.942,1.127)}65.171%{transform:translateY(-44.5px) scale(0.924,1.172)}66.239%{transform:translateY(-47.2px) scale(0.958,1.091)}67.308%{transform:translateY(-50.6px) scale(1.005,0.991)}68.376%{transform:translateY(-53.3px) scale(1.049,0.909)}69.444%{transform:translateY(-50.6px) scale(1.023,0.955)}70.513%{transform:translateY(-48.6px) scale(1.005,0.991)}71.581%{transform:translateY(-47.2px) scale(1.000,1.000)}72.65%{transform:translateY(-45.9px) scale(1.005,0.991)}73.718%{transform:translateY(-43.8px) scale(1.000,1.000)}74.786%{transform:translateY(-41.1px) scale(1.000,1.000)}75.855%{transform:translateY(-38.4px) scale(1.000,1.000)}76.923%{transform:translateY(-34.4px) scale(1.000,1.000)}77.991%{transform:translateY(-29.6px) scale(1.000,1.000)}79.06%{transform:translateY(-23.5px) scale(1.000,1.000)}80.128%{transform:translateY(-15.4px) scale(1.000,1.000)}81.197%{transform:translateY(-4.6px) scale(1.000,1.000)}82.265%{transform:translateY(6.9px) scale(1.076,0.864)}86.667%{transform:translateY(15.0px) scale(1.000,1.000)}100.0%{transform:translateY(15.0px) scale(1.000,1.000)}}\n@keyframes cfpulo2s{0.0%{transform:translateX(-50%) scale(1.684,1.320);opacity:0.687}1.068%{transform:translateX(-50%) scale(1.353,1.000);opacity:0.555}2.137%{transform:translateX(-50%) scale(1.199,1.000);opacity:0.493}3.205%{transform:translateX(-50%) scale(1.110,1.000);opacity:0.458}4.274%{transform:translateX(-50%) scale(1.055,1.000);opacity:0.436}5.342%{transform:translateX(-50%) scale(1.033,1.000);opacity:0.427}6.41%{transform:translateX(-50%) scale(1.011,1.000);opacity:0.418}7.479%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.414}8.547%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.414}9.615%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.414}10.684%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.414}11.752%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.414}12.821%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.414}13.889%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.414}14.957%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.414}16.026%{transform:translateX(-50%) scale(1.022,1.000);opacity:0.423}17.094%{transform:translateX(-50%) scale(1.033,1.000);opacity:0.427}18.162%{transform:translateX(-50%) scale(1.044,1.000);opacity:0.432}19.231%{transform:translateX(-50%) scale(1.066,1.000);opacity:0.440}20.299%{transform:translateX(-50%) scale(1.088,1.000);opacity:0.449}21.368%{transform:translateX(-50%) scale(1.121,1.000);opacity:0.462}22.436%{transform:translateX(-50%) scale(1.166,1.000);opacity:0.480}23.504%{transform:translateX(-50%) scale(1.210,1.000);opacity:0.498}24.573%{transform:translateX(-50%) scale(1.276,1.000);opacity:0.524}25.641%{transform:translateX(-50%) scale(1.364,1.000);opacity:0.559}26.709%{transform:translateX(-50%) scale(1.486,1.000);opacity:0.608}27.778%{transform:translateX(-50%) scale(1.812,1.380);opacity:0.740}28.846%{transform:translateX(-50%) scale(1.419,1.000);opacity:0.581}29.915%{transform:translateX(-50%) scale(1.236,1.000);opacity:0.509}30.983%{transform:translateX(-50%) scale(1.131,1.000);opacity:0.467}32.051%{transform:translateX(-50%) scale(1.066,1.000);opacity:0.440}33.12%{transform:translateX(-50%) scale(1.039,1.000);opacity:0.429}34.188%{transform:translateX(-50%) scale(1.013,1.000);opacity:0.418}35.256%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.414}36.325%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.414}37.393%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.414}38.462%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.414}39.53%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.414}40.598%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.414}41.667%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.414}42.735%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.414}43.803%{transform:translateX(-50%) scale(1.026,1.000);opacity:0.425}44.872%{transform:translateX(-50%) scale(1.039,1.000);opacity:0.429}45.94%{transform:translateX(-50%) scale(1.052,1.000);opacity:0.436}47.009%{transform:translateX(-50%) scale(1.079,1.000);opacity:0.445}48.077%{transform:translateX(-50%) scale(1.105,1.000);opacity:0.456}49.145%{transform:translateX(-50%) scale(1.144,1.000);opacity:0.471}50.214%{transform:translateX(-50%) scale(1.197,1.000);opacity:0.493}51.282%{transform:translateX(-50%) scale(1.249,1.000);opacity:0.513}52.35%{transform:translateX(-50%) scale(1.328,1.000);opacity:0.546}53.419%{transform:translateX(-50%) scale(1.432,1.000);opacity:0.588}54.487%{transform:translateX(-50%) scale(1.577,1.000);opacity:0.645}55.556%{transform:translateX(-50%) scale(1.941,1.440);opacity:0.790}56.624%{transform:translateX(-50%) scale(1.486,1.000);opacity:0.608}57.692%{transform:translateX(-50%) scale(1.273,1.000);opacity:0.524}58.761%{transform:translateX(-50%) scale(1.152,1.000);opacity:0.476}59.829%{transform:translateX(-50%) scale(1.076,1.000);opacity:0.445}60.897%{transform:translateX(-50%) scale(1.046,1.000);opacity:0.432}61.966%{transform:translateX(-50%) scale(1.015,1.000);opacity:0.421}63.034%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.414}64.103%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.414}65.171%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.414}66.239%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.414}67.308%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.414}68.376%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.414}69.444%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.414}70.513%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.414}71.581%{transform:translateX(-50%) scale(1.030,1.000);opacity:0.427}72.65%{transform:translateX(-50%) scale(1.046,1.000);opacity:0.432}73.718%{transform:translateX(-50%) scale(1.061,1.000);opacity:0.438}74.786%{transform:translateX(-50%) scale(1.091,1.000);opacity:0.451}75.855%{transform:translateX(-50%) scale(1.121,1.000);opacity:0.462}76.923%{transform:translateX(-50%) scale(1.167,1.000);opacity:0.480}77.991%{transform:translateX(-50%) scale(1.228,1.000);opacity:0.504}79.06%{transform:translateX(-50%) scale(1.288,1.000);opacity:0.528}80.128%{transform:translateX(-50%) scale(1.379,1.000);opacity:0.566}81.197%{transform:translateX(-50%) scale(1.501,1.000);opacity:0.614}82.265%{transform:translateX(-50%) scale(1.668,1.000);opacity:0.680}86.667%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.414}100.0%{transform:translateX(-50%) scale(1.000,1.000);opacity:0.414}}\n}\n#cfpick .cfpg img{width:84px;margin:0 auto}\n#cfpig img.px,.cfghost img.px{position:absolute;left:50%;bottom:0;width:60px;height:auto;margin-left:-30px;max-width:none}\n#cfpick .cfpg img,#cfpig img.px,.cfghost img.px{image-rendering:pixelated}\n#cflvl .cfsr{margin:12px 0 6px;gap:6px;align-items:flex-start}\n#cflvl .cfst.s img{width:60px;height:60px;margin-top:6px}\n#cflvl .cfst.c img{width:88px;height:88px}\n#cflvl .cfst.c{transform:translateY(-8px)}\n#cflvl .cfst.r img{width:64px;height:64px;margin-top:4px}\n.cfst.r img{width:64px;height:64px}\n.cfsr.sm .cfst.r img{width:40px;height:40px;margin-top:16px}\n.cfsbar.ch .in{padding:3px 10px 30px}\n#cfover,#cflvl{position:absolute;left:0;right:0;top:40px;text-align:center;opacity:0;pointer-events:none;transform:translateY(8px);transition:opacity .35s,transform .35s;z-index:7}\n#cfover.on,#cflvl.on{opacity:1;pointer-events:auto;transform:none}\n.cfsr{display:flex;justify-content:center;gap:10px;margin:26px 0 10px}\n.cfst{position:relative;display:block}\n.cfst img{display:block;width:60px;height:60px;image-rendering:pixelated}\n.cfsr.sm{gap:8px;margin:32px 0 8px}\n.cfsr.sm .cfst img{width:40px;height:40px}\n.cfst.pop{opacity:0;animation:cfpop .5s ease-out both}\n@keyframes cfpop{0%{opacity:0;transform:scale(.3)}60%{opacity:1;transform:scale(1.25)}100%{opacity:1;transform:scale(1)}}\n.cfsp{position:absolute;width:9px;height:9px;background-repeat:no-repeat;background-size:9px 9px;image-rendering:pixelated;animation:cftw 1.2s steps(1) infinite}\n.cfsp.a{right:-7px;top:-5px}.cfsp.b{left:-7px;bottom:-3px}\n.cfsr.sm .cfsp{width:6px;height:6px;background-size:6px 6px}\n@keyframes cftw{0%{opacity:1}50%{opacity:0}100%{opacity:1}}\n.cfsrow{display:flex;align-items:center;justify-content:center;gap:8px;margin:6px 0 8px}\n.cfci{width:25px;height:24px;background-repeat:no-repeat;background-size:175px 24px;background-position:-75px 0;image-rendering:pixelated}\n#cfbar .cfb{display:inline-block;height:auto;line-height:0;padding:9px 14px;margin:8px 8px 10px;border:0;border-radius:0;background:#F6B003;box-shadow:0 0 0 3px #102532,0 5px 0 3px #102532;cursor:pointer;image-rendering:pixelated;font-size:0}\n#cfbar .cfb.s{background:#FFF8E8}\n#cfbar .cfb:active{transform:translateY(3px);box-shadow:0 0 0 3px #102532,0 2px 0 3px #102532}\n.cfpan canvas{display:block;margin:0 auto}\n#cfbar .cfb canvas{margin:0}\n#cflv{position:absolute;right:62px;top:12px;height:44px;display:flex;align-items:center;opacity:0;pointer-events:none;transition:opacity .4s .5s}\n#cfbar.open #cflv{opacity:.65}\n#cfbar.ended #cflv,#cfbar.picking #cflv{opacity:0;transition:opacity .25s}\n#cfrow{display:flex;align-items:center;gap:10px}\n#cfhc{zoom:.875;display:block;width:25px;height:24px;flex:0 0 25px;background-repeat:no-repeat;background-size:175px 24px;background-position:-75px 0;image-rendering:pixelated}\n#cfsc{line-height:0!important;margin:0!important;transform-origin:0 50%}\n#cfstars{display:flex;gap:3px;margin-top:8px}\n#cfstars img{width:20px;height:20px;image-rendering:pixelated;display:block}\n#cflives i{border-radius:0}\n#cflives{display:none}\n.cfcoin{width:25px;height:24px;background-repeat:no-repeat;background-size:175px 24px;background-position:0 0;image-rendering:pixelated}\n.cfbag{width:38px;height:39px;background-size:38px 39px;background-position:0 0}\n.cfplus canvas{display:block}\n\n.cfsrow canvas{margin:0!important}\n\n.cfsr{align-items:flex-start;gap:6px;margin:10px 0 6px}\n.cfst.c img{width:80px;height:80px}\n.cfst.s img{width:60px;height:60px;margin-top:24px}\n.cfsr.sm .cfst.c img{width:60px;height:60px}\n.cfsr.sm .cfst.s img{width:40px;height:40px;margin-top:16px}\n.cfsp{width:12px;height:12px;background-size:12px 12px}\n.cfsr.sm .cfsp{width:9px;height:9px;background-size:9px 9px}\n.cfsbar{display:flex;width:190px;margin:4px auto 12px;padding:3px;background:#5A1010;clip-path:polygon(3px 0,calc(100% - 3px) 0,calc(100% - 3px) 3px,100% 3px,100% calc(100% - 3px),calc(100% - 3px) calc(100% - 3px),calc(100% - 3px) 100%,3px 100%,3px calc(100% - 3px),0 calc(100% - 3px),0 3px,3px 3px);box-sizing:border-box}\n.cfsbar .in{display:flex;align-items:center;gap:10px;width:100%;padding:6px 10px;background:#DC3026;box-shadow:inset 0 -3px 0 #A31A12,inset 0 3px 0 #F26457;clip-path:polygon(2px 0,calc(100% - 2px) 0,calc(100% - 2px) 2px,100% 2px,100% calc(100% - 2px),calc(100% - 2px) calc(100% - 2px),calc(100% - 2px) 100%,2px 100%,2px calc(100% - 2px),0 calc(100% - 2px),0 2px,2px 2px)}\n.cfsbar canvas{margin:0!important}\n#cfbar .cfb,#cfbar .cfb.s{display:inline-block;padding:3px;margin:6px 6px 10px;border:0;border-radius:0;background:#5A1010;box-shadow:none;clip-path:polygon(3px 0,calc(100% - 3px) 0,calc(100% - 3px) 3px,100% 3px,100% calc(100% - 3px),calc(100% - 3px) calc(100% - 3px),calc(100% - 3px) 100%,3px 100%,3px calc(100% - 3px),0 calc(100% - 3px),0 3px,3px 3px);font-size:0;line-height:0;cursor:pointer}\n#cfbar .cfb .in{display:block;padding:8px 14px;background:#DC3026;box-shadow:inset 0 -4px 0 #A31A12,inset 0 3px 0 #F26457;clip-path:polygon(2px 0,calc(100% - 2px) 0,calc(100% - 2px) 2px,100% 2px,100% calc(100% - 2px),calc(100% - 2px) calc(100% - 2px),calc(100% - 2px) 100%,2px 100%,2px calc(100% - 2px),0 calc(100% - 2px),0 2px,2px 2px)}\n#cfbar .cfb:active{transform:translateY(2px);box-shadow:none}\n#cfbar .cfb:active .in{box-shadow:inset 0 -2px 0 #A31A12,inset 0 3px 0 #F26457}\n\n.cfsbar .in{justify-content:center}\n\n.cfsbar{background:#F43B34}\n.cfsbar .in{background:#C40D0D;box-shadow:inset 0 -3px 0 #9E0808}\n#cfbar .cfb,#cfbar .cfb.s{background:#F43B34}\n#cfbar .cfb .in{background:#C40D0D;box-shadow:inset 0 -3px 0 #9E0808;padding:9px 18px}\n#cfbar .cfb:active .in{box-shadow:inset 0 -1px 0 #9E0808}\n\n#cfover{top:24px}#cflvl{top:34px}\n#cfbar .cfb,#cfbar .cfb.s{margin:3px 6px 4px}\n#cfover .cfsr{margin:6px 0 4px}\n\n.cfsr{position:relative;z-index:2;gap:0;margin:12px 0 0}\n.cfst.s{margin:0 -4px}\n.cfsbar{position:relative;z-index:1;margin:-16px auto 0}\n.cfsbar .in{padding:16px 10px 6px}\n#cfover{top:20px}#cflvl{top:28px}\n#cfbar .cfb,#cfbar .cfb.s{margin:4px 7px 4px}\n\n.cfsr{margin:6px 0 0}\n.cfst.c{transform:translateY(-12px)}\n.cfst.s{margin-top:-3px}\n.cfsbar .in{padding:20px 10px 16px}\n.cfsr.sm .cfst.c{transform:translateY(-4px)}\n\n#cfover .cfsbar .in{padding:18px 10px 8px}\n#cfover .cfsr{margin:30px 0 0}\n\n.cfst.s{margin-top:6px}\n.cfsbar .in{padding:32px 10px 16px}\n#cfover .cfsbar .in{padding:24px 10px 8px}\n\n#cflvl{top:18px}\n#cflvl .cfsr{margin-top:22px}\n.cfsbar .in{flex-direction:column;gap:8px;padding:28px 10px 20px}\n.cfsbar .in .cfrow{display:flex;align-items:center;justify-content:center;gap:10px}\n#cfover .cfsbar .in{padding:24px 10px 20px}\n#cflvl .cfsr,#cfover .cfsr{gap:6px}\n#cflvl .cfst.s,#cfover .cfst.s,#cflvl .cfst.r,#cfover .cfst.r{margin:0}\n#cflvl .cfst.s img,#cfover .cfst.s img{width:58px;height:58px;margin-top:32px}\n#cflvl .cfst.c img,#cfover .cfst.c img{width:86px;height:86px;margin-top:0}\n#cflvl .cfst.c,#cfover .cfst.c{transform:translateY(-8px)}\n#cflvl .cfst.r,#cfover .cfst.r{position:relative;left:-9px}\n#cflvl .cfst.s,#cfover .cfst.s{position:relative;left:9px}\n#cflvl .cfst.r img,#cfover .cfst.r img{width:66px;height:66px;margin-top:24px}\n#cflvl .cfsbar,#cfover .cfsbar{width:250px}\n#cflvl .cfsbar .in,#cfover .cfsbar .in{flex-direction:row;gap:10px;padding:8px 10px}\n#cflvl .cfsbar.ch .in,#cfover .cfsbar.ch .in{align-items:flex-start;padding:33px 10px 37px}\n#cflvl .cfsbar .in>*,#cfover .cfsbar .in>*{margin:0!important}\n#cflvl .cfsbar .in>canvas:first-child,#cfover .cfsbar .in>canvas:first-child{margin-top:5px!important}\n#cflvl .cfsr{margin-top:12px}\n#cfover .cfsbar.ch .in{padding:33px 10px 34px}\n#cfover .cfsr{margin-top:34px}\n.cfsbar{background:var(--sbo,#1C86B0)}\n.cfsbar .in{background:var(--sbi,#166A8C);box-shadow:inset 0 -3px 0 var(--sbs,#0F4C64),inset 0 3px 0 var(--sbh,#2386AC)}\n@media (min-width:901px){#cfleaves{display:none!important}}\n#cftit{box-shadow:0 26px 0 #04050c;position:absolute;left:0;right:0;top:0;height:390px;background:#04050c repeating-linear-gradient(0deg,rgba(255,255,255,.035) 0 1px,transparent 1px 3px);z-index:8;opacity:0;pointer-events:none;transition:opacity .3s;display:flex;align-items:center;justify-content:center}\n@keyframes cfblk{0%{opacity:1}50%{opacity:.15}}\n#cftit.on{opacity:1;pointer-events:auto}\n#cftit .cftc{display:flex;flex-direction:column;align-items:center;margin-top:-14px}\n#cflvl .cfsr{margin-top:74px}\n#cfover .cfsr{margin-top:66px}';
  document.head.appendChild(st);
  header.insertAdjacentHTML(
    "beforeend",
    '<div id="cfcream" aria-hidden="true"></div>\n<div id="cfbar" aria-label="Jogo do cofrinho">\n  <div id="cfhud"><div id="cfrow"><i id="cfhc"></i><b id="cfsc"></b></div><div id="cflives"><i></i><i></i><i></i></div><div id="cfstars"></div></div>\n  <div id="cflv"></div>\n  <div id="cftip">Arraste o porquinho para pegar as moedas</div>\n  <div id="cfpick"><b>Escolha seu porquinho</b><p>Toque em um para come\u00e7ar</p><div class="cfopts"><button type="button" data-p="azul"><span class="cfpg"><img src="img/porco-azul-vetor.svg?v=2" alt=""></span>Azul</button><button type="button" data-p="laranja"><span class="cfpg"><img src="img/porco-laranja-vetor.svg?v=2" alt=""></span>Laranja</button></div></div>\n  <div id="cfover" class="cfpan"></div><div id="cflvl" class="cfpan"></div><div id="cfintro"></div><div id="cfcoin" class="cfpan"></div><div id="cfrank" class="cfpan"></div>\n  <button id="cfx" type="button" aria-label="Fechar o jogo"></button>\n  <button id="cfpl" type="button" aria-label="Continuar"></button>\n  <div id="cfsh"></div>\n  <div id="cfpig"><img id="cfpimg" src="img/porco-azul.png?v=2" alt="" draggable="false"></div>\n  <div id="cfassets" style="display:none"><img data-k="azul" src="img/porco-azul.png?v=2" alt=""><img data-k="laranja" src="img/porco-laranja.png" alt=""><img data-k="laranja-pixel" src="img/porco-laranja-vetor.svg?v=2" alt=""><img data-k="azul-pixel" src="img/porco-azul-vetor.svg?v=2" alt=""><img data-k="estrela" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAADPUlEQVR42q2Uy2udVRTFf+d8r9zcJI1Jr6Y2NNQ8WxRU7EAQYjXaiagQndaJIDgoiDMLWipOKghC/gDFgVIfUCJYYinFFzYSoYmmTY1JMal5mtvc3Mf3OOdsB8XQaqjBumYbNou19l57wzZwsO9ueaLvLuH/wOPd7bL+/aBkF5/aFqH+twZfKuQffAVrizzdu1Num1CLj2dT0Jp8dJt2+7vbRWpnJa6ekOrEQ5L+dEj6ewrynxUmaXbdtorR4lDZCpFNbylCAQzs3y1ZkqE9iIIAnKJmhXMXPiDhHIGtYqa/RGmDDdoYHBwjSzWZUigrNAQ+Fk3FBvgDvW1y+szz6MIBRN8J1AMeEGNEsMtjqB19mEBI5wIaOhzDo0fQnsVZi2RFBIOjkef6P8PXJPx2+jy7H5mEvMWkMaFLMJIRdBwjLBxBqwgXfE1jh0VkDTN/CrEhWmlU6FOdr1K8EpCkCXpkqqiOD02zMRpT/mqZyBo0jlCEbOZtPL1KPPsqyVQNlEdpyuA5D08bxGSs/1iCxXreHLrCyKUlpf4a5kBPQVo9j3eOdlI4IJirJSQHek8LQbkILiReiMlKdTT1RSgXszqW8dJbi8QavphcUTdt+czlFaWbdkKaJ/3VYRMfLSEhGlwOgyV20LTPQ+mUpR98TKmZfK5hk2xzyzfi2f1t8t6xTuo6a3itAaXxMtpptPNpvC+PpQqiWftG8eKJWYYvrapb5jBLLQmOsGsfdgNCU4d2IcpqKhdqeCYCZbAkWGO3zuHmZdzTKieP99LycIpYRXXCoq3PyrTDiceubovBsuNeDyce678IL7++wEfjc2pLhYF2+Bo8VU+QBRAryCzTCyXmVks4F6DIITYHKHRs2Ejim5/JjYURh6qLqIwa8EIu/7yGrxp5d/h3AqV4I9eMr2t0hS24GgR1FZwyW1t+srddPh85iJud5PzIGhKHvHbyKiqM+HbmDwXw2N6C5MVy9IUebG2ZBx4tEOyKOHx4ig8nltTfFFbZGM8ozSiGPr1GrCO+my8rKG92nJ29Ho/k4zmxtTLv77mD3DVIaxv/VPjM/XtF4gpKKU5dXFLbeW+HupqlMdTghXwysagA/gQyW4bRFmgp5QAAAABJRU5ErkJggg==" alt=""><img data-k="estrela-off" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAB+klEQVR42pWUy27aUBCGv3NkkI3FRcqbsOAFSjZV2qBsKhKiVNlUeaioDxChKpDuUFLUHQteBDboGF8Ae7qI7GIuxZ3l0fifb/6ZMRSIZqstzVZbiuRaRcS63S9YlsV0MjopqItUbTQaJElCEcpCggBKqUJ5+lS7Dw/f2Gw2iAi93vVJSv0/dEmSFBvKsaopHYCIoJSi17sGOEqpmq223N9/pVwuo5TKeSUi+L5PqVQiCAKiKMJxHGzbRimFiOSoHx+/vxPO53Pq9Tpa61yC67pUKhUAwjDEtm1EhCAIMmKlFFEUEYbhu4fTyUgNBi8YY1gsFjl8z/MAMMYQBAEAvu9nvooInuexXq8ZDF6YTkbKAphORir15fLyE7VajSiK0FpnAo7jsFqtMqpU7Pl5yJbG3ymnD2l7IrK3fyKSWWCMyezZ/jZ3einp1VUH27axLAtjTM7TtJCIMBz+zIkd3UMRwXEc4jjOvaWe/nNndy+j0/lMtVoFYLlc5gZRqVQQEVzXBSAIAvr9HzlKfegqtncsXZPU121PD13O3u9La43neSilMMagtWY8/g3A+fmHLCdJErTWxwWbrbbc3d0ShiGz2QwR4e1tvDtFSYXjOObs7Iybmy6ApDk5Qt/38X2f19dfe+twSPji4mN26wdbfnrqHxTajV3h7fgDxRYnTycKJm4AAAAASUVORK5CYII=" alt=""><img data-k="brilho" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAADCAYAAABWKLW/AAAAMElEQVR4XgXBMREAIAwEwWdQQZMC/zUuooMMHj7HrhqrMoDWeGfTNTWWJWPdDBr0AdWLF1Hd2cxwAAAAAElFTkSuQmCC" alt=""><img data-k="saco" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABkAAAAaCAYAAABCfffNAAADkUlEQVR4XqVWv28TSRT+ZvF6Q0E24QgSkMTBcCdbiox00UlelERIRFRUdIhrUiBo0+SH7g44iYgzDeWFCokj8CdQITnrgC1EKFKQFCGc7S6G2E4RbOfkh97Mrn9knWjRfdJod2ffvu99772ZWUFE8AtD71LmAqjtVYTf7wKHGbJTwPEKgZ1XAMXuyBl+V/VJJA5ScjRg0JfPd3Fk9Z6Mox5TV231TyhioPuypmQ5zweSMknrCAYM4rFbnKfKUpB2i/eplgySPRuiypJOu8UH8p09O0h3J047drq8DwaC8tv9PjsS8Afs8Ov2PFWSuiJoXA1KzoUkuSI2KDU3JO0VkQqylchD8vvYT46hTk9u/iJHJRmgOxOn6OsSz41IhUoVKwpJ57pukBEw6I9R9X0rSVtNuJgLk8PQoOHjehmJdJargFLhN2ir9/D25Rm8ereHB8mCnJf1IAGIOqatsxBUl/eJdL6tPp7CM9GMNYRwpBub62VZ00Qm1yguYyYektdw1MRiKgfrhNkofyKT9TRAx+7q0rtoOh5CONrLfeVEzVeFzbUdhKPdeGbncLHPbMw/zPyLSq0qJGMLPOuElcxd+gGv82WkC2VpavWZMmqNgI31Ms5HTPxjZxE/2Yv0VqnhbmHyAoygd/10TNf4ORM3xgcxNnIcqZUiFm1Ol4K7NF38PRXD8koJGghP7TxSH0uHp4tVzFr9IBxBekupYCxMxZB6X8Lozz1YXtmW5JwR+31JpS7Sjed2DnFOnQASb7Ko/tfcdhpKZMHjIZyLmiAQNtZ2ZP8w3LR1wq/jg1hM5XF9bAAv7JxMLattbYC2mnDe1YYhcO3Kj1jNb8knnt9caypz0UrOShamhnH70QdYfcfa4pHBGnqQHk/GnC7qDO40JnOHi9GR4yBeHwD6o7bTjcCMFZJ+eV4pEW5i6oj1n5RTroommi3MOB89hnShiP5IEoAJq68XV2+h0dLqBFF+BW8BSgUQG1AEnUm84MWaKZQQP9EDIR02A3G78K9MFoHmkeWq8Y9wxIRoOGhX2roepWdV1HYjP9DIX2BtVt46HI6N9aKfWBBwZbEa7pzvIfJ7yMvFaOiG3HlBGgTqINSdzfFgcFCHkagF+QnVvZrYt+IHnC75/+Cucs98z6E1Ex9yfg4Ydd8pIWnJo+45Uzruwm5bTlvqcPKDhxk+RdUuvf+v5cBfIob67/KHaq3iOaxcfANdmQjUKdmFRwAAAABJRU5ErkJggg==" alt=""><img data-k="moedas" src="data:image/png;base64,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" alt=""></div>\n</div>',
  );
  var nav = header.querySelector("nav");
  if (nav)
    nav.insertAdjacentHTML(
      "beforeend",
      '<button id="cfplay" type="button" aria-label="Jogar"><img src="img/controle.svg" alt="" width="43" height="24.3" style="display:block;image-rendering:pixelated"></button>',
    );
})();
(function () {
  var mq = window.matchMedia && matchMedia("(max-width:900px)");
  var topo = document.getElementById("topo"),
    bar = document.getElementById("cfbar"),
    pv = document.querySelector(".pv");
  if (!topo || !bar || !pv) return;
  var pig = document.getElementById("cfpig"),
    pimg = document.getElementById("cfpimg"),
    sh = document.getElementById("cfsh");
  (function () {
    var im = pv.querySelector("img");
    if (!im) return;
    function asset(k) {
      return document.querySelector('#cfassets img[data-k="' + k + '"]');
    }
    var sv = null;
    try {
      sv = localStorage.getItem("cf_skin");
    } catch (_) {}
    if ((sv === "laranja" || sv === "azul") && pv.getAttribute("data-skin") !== sv) {
      var a = asset(sv);
      if (a) {
        im.src = a.src;
        pv.setAttribute("data-skin", sv);
      }
    }
    try {
      new MutationObserver(function () {
        var k = pv.getAttribute("data-skin");
        if (k === "laranja" || k === "azul") {
          try {
            localStorage.setItem("cf_skin", k);
          } catch (_) {}
        }
      }).observe(pv, { attributes: true, attributeFilter: ["data-skin"] });
    } catch (_) {}
  })();
  var sc = document.getElementById("cfsc"),
    lives = [].slice.call(document.querySelectorAll("#cflives i")),
    over = document.getElementById("cfover"),
    tip = document.getElementById("cftip"),
    pickEl = document.getElementById("cfpick");
  var A = {};
  [].forEach.call(document.querySelectorAll("#cfassets img"), function (i) {
    A[i.getAttribute("data-k")] = i;
  });
  function src(k) {
    return A[k === "laranja" || k === "azul" ? k + "-pixel" : k].src;
  }
  var FT = {
    A: ".###.|#...#|#...#|#####|#...#|#...#|#...#",
    B: "####.|#...#|#...#|####.|#...#|#...#|####.",
    C: ".####|#....|#....|#....|#....|#....|.####",
    D: "####.|#...#|#...#|#...#|#...#|#...#|####.",
    E: "#####|#....|#....|####.|#....|#....|#####",
    F: "#####|#....|#....|####.|#....|#....|#....",
    G: ".####|#....|#....|#.###|#...#|#...#|.###.",
    H: "#...#|#...#|#...#|#####|#...#|#...#|#...#",
    I: "#####|..#..|..#..|..#..|..#..|..#..|#####",
    J: "..###|...#.|...#.|...#.|...#.|#..#.|.##..",
    K: "#...#|#..#.|#.#..|##...|#.#..|#..#.|#...#",
    L: "#....|#....|#....|#....|#....|#....|#####",
    M: "#...#|##.##|#.#.#|#.#.#|#...#|#...#|#...#",
    N: "#...#|##..#|#.#.#|#..##|#...#|#...#|#...#",
    O: ".###.|#...#|#...#|#...#|#...#|#...#|.###.",
    P: "####.|#...#|#...#|####.|#....|#....|#....",
    Q: ".###.|#...#|#...#|#...#|#.#.#|#..#.|.##.#",
    R: "####.|#...#|#...#|####.|#.#..|#..#.|#...#",
    S: ".####|#....|#....|.###.|....#|....#|####.",
    T: "#####|..#..|..#..|..#..|..#..|..#..|..#..",
    U: "#...#|#...#|#...#|#...#|#...#|#...#|.###.",
    V: "#...#|#...#|#...#|#...#|#...#|.#.#.|..#..",
    W: "#...#|#...#|#...#|#.#.#|#.#.#|##.##|#...#",
    X: "#...#|#...#|.#.#.|..#..|.#.#.|#...#|#...#",
    Y: "#...#|#...#|.#.#.|..#..|..#..|..#..|..#..",
    Z: "#####|....#|...#.|..#..|.#...|#....|#####",
    0: ".###.|#...#|#..##|#.#.#|##..#|#...#|.###.",
    1: "..#..|.##..|..#..|..#..|..#..|..#..|.###.",
    2: ".###.|#...#|....#|...#.|..#..|.#...|#####",
    3: "####.|....#|....#|.###.|....#|....#|####.",
    4: "...#.|..##.|.#.#.|#..#.|#####|...#.|...#.",
    5: "#####|#....|####.|....#|....#|#...#|.###.",
    6: ".###.|#....|#....|####.|#...#|#...#|.###.",
    7: "#####|....#|...#.|..#..|.#...|.#...|.#...",
    8: ".###.|#...#|#...#|.###.|#...#|#...#|.###.",
    9: ".###.|#...#|#...#|.####|....#|....#|.###.",
    "+": ".....|..#..|..#..|#####|..#..|..#..|.....",
    "!": "..#..|..#..|..#..|..#..|..#..|.....|..#..",
    "-": ".....|.....|.....|#####|.....|.....|.....",
  };
  Object.keys(FT).forEach(function (k) {
    FT[k] = FT[k].split("|");
  });
  var FB = {},
    FTT = {};
  Object.keys(FT).forEach(function (k) {
    var g = FT[k],
      b = [],
      t = [],
      r,
      q,
      row;
    for (r = 0; r < 7; r++) {
      row = "";
      for (q = 0; q < 6; q++)
        row += g[r].charAt(q) === "#" || (q > 0 && g[r].charAt(q - 1) === "#") ? "#" : ".";
      b.push(row);
    }
    FB[k] = b;
    for (r = 0; r < 8; r++) {
      row = "";
      for (q = 0; q < 6; q++)
        row +=
          (b[r] && b[r].charAt(q) === "#") || (r > 0 && b[r - 1] && b[r - 1].charAt(q) === "#")
            ? "#"
            : ".";
      t.push(row);
    }
    FTT[k] = t;
  });
  function pxText(t, s, col, sh, gap) {
    t = String(t).toUpperCase();
    var adv = 7 + (gap || 0),
      cv = document.createElement("canvas"),
      o = sh ? s : 0,
      w = Math.max(1, (t.length - 1) * adv + 6) * s + o,
      h = 7 * s + o;
    cv.width = w;
    cv.height = h;
    var c = cv.getContext("2d");
    function dr(color, ox, oy) {
      c.fillStyle = color;
      for (var i = 0; i < t.length; i++) {
        var g = FB[t[i]];
        if (!g) continue;
        for (var r = 0; r < 7; r++)
          for (var q = 0; q < 6; q++)
            if (g[r].charAt(q) === "#") c.fillRect((i * adv + q) * s + ox, r * s + oy, s, s);
      }
    }
    if (sh) dr(sh, o, o);
    dr(col, 0, 0);
    cv.style.cssText =
      "display:block;image-rendering:pixelated;width:" + w + "px;height:" + h + "px";
    return cv;
  }
  var F3 = {
    G: [
      "..#####..",
      ".#######.",
      "###...###",
      "###......",
      "###..####",
      "###..####",
      "###...###",
      "###...###",
      ".#######.",
      "..#####..",
    ],
    A: [
      "..#####..",
      ".#######.",
      "###...###",
      "###...###",
      "###...###",
      "#########",
      "#########",
      "###...###",
      "###...###",
      "###...###",
    ],
    M: [
      "####.####",
      "#########",
      "#########",
      "###.#.###",
      "###.#.###",
      "###...###",
      "###...###",
      "###...###",
      "###...###",
      "###...###",
    ],
    E: [
      ".########",
      "#########",
      "###......",
      "###......",
      "#######..",
      "#######..",
      "###......",
      "###......",
      "#########",
      ".########",
    ],
    O: [
      "..#####..",
      ".#######.",
      "###...###",
      "###...###",
      "###...###",
      "###...###",
      "###...###",
      "###...###",
      ".#######.",
      "..#####..",
    ],
    V: [
      "###...###",
      "###...###",
      "###...###",
      "###...###",
      "###...###",
      "###...###",
      ".###.###.",
      ".#######.",
      "..#####..",
      "...###...",
    ],
    R: [
      "########.",
      "#########",
      "###...###",
      "###...###",
      "#########",
      "########.",
      "###.###..",
      "###..###.",
      "###...###",
      "###...###",
    ],
    L: [
      "###......",
      "###......",
      "###......",
      "###......",
      "###......",
      "###......",
      "###......",
      "###......",
      "#########",
      ".########",
    ],
    U: [
      "###...###",
      "###...###",
      "###...###",
      "###...###",
      "###...###",
      "###...###",
      "###...###",
      "###...###",
      ".#######.",
      "..#####..",
    ],
    P: [
      "########.",
      "#########",
      "###...###",
      "###...###",
      "#########",
      "########.",
      "###......",
      "###......",
      "###......",
      "###......",
    ],
  };
  function pxTitle3D(t, s) {
    t = String(t).toUpperCase();
    var n = t.length,
      adv = 10,
      W = n * adv + 5,
      H = 10 + 4,
      cv = document.createElement("canvas");
    cv.width = W * s;
    cv.height = H * s;
    var c = cv.getContext("2d");
    function cell(g, r, q) {
      return r >= 0 && r < 10 && q >= 0 && q < 9 && g[r].charAt(q) === "#";
    }
    function dr(fn, ox, oy) {
      for (var i = 0; i < n; i++) {
        var g = F3[t[i]];
        if (!g) continue;
        for (var r = 0; r < 10; r++)
          for (var q = 0; q < 9; q++)
            if (cell(g, r, q)) {
              var col = fn(g, r, q);
              if (col) {
                c.fillStyle = col;
                c.fillRect((i * adv + q + ox) * s, (r + oy) * s, s, s);
              }
            }
      }
    }
    [
      [0, 1],
      [0, 2],
      [1, 2],
      [2, 2],
      [2, 3],
      [3, 3],
      [1, 1],
      [1, 3],
    ].forEach(function (o) {
      dr(
        function () {
          return "#0037E0";
        },
        o[0] + 1,
        o[1],
      );
    });
    [
      [1, 0],
      [2, 0],
      [1, 1],
      [2, 1],
    ].forEach(function (o) {
      dr(
        function () {
          return "#F90423";
        },
        o[0],
        o[1],
      );
    });
    dr(
      function (g, r, q) {
        return !cell(g, r, q - 1) || !cell(g, r - 1, q) ? "#FFF68A" : "#FFE600";
      },
      0,
      0,
    );
    cv.style.cssText =
      "display:block;image-rendering:pixelated;width:" + W * s + "px;height:" + H * s + "px";
    return cv;
  }
  function pxTitle(t, s, rows, out, shd) {
    t = String(t).toUpperCase();
    var w = (t.length * 7 - 1) * s + 3 * s,
      h = 8 * s + 4 * s,
      cv = document.createElement("canvas");
    cv.width = w;
    cv.height = h;
    var c = cv.getContext("2d");
    function dr(color, ox, oy, only) {
      c.fillStyle = color;
      for (var i = 0; i < t.length; i++) {
        var g = FTT[t[i]];
        if (!g) continue;
        for (var r = 0; r < 8; r++) {
          if (only !== undefined && r !== only) continue;
          for (var q = 0; q < 6; q++)
            if (g[r].charAt(q) === "#") c.fillRect((i * 7 + q) * s + s + ox, r * s + s + oy, s, s);
        }
      }
    }
    [
      [0, s],
      [s, s],
      [0, 2 * s],
      [s, 2 * s],
      [-s, s],
    ].forEach(function (o) {
      dr(shd, o[0], o[1]);
    });
    for (var a = -1; a <= 1; a++) for (var b = -1; b <= 1; b++) if (a || b) dr(out, a * s, b * s);
    for (var r = 0; r < 8; r++) dr(rows[r], 0, 0, r);
    cv.style.cssText =
      "display:block;image-rendering:pixelated;width:" + w + "px;height:" + h + "px";
    return cv;
  }
  var GOLD = [
    "#FFF200",
    "#FFF200",
    "#FFF200",
    "#FFF200",
    "#FFF200",
    "#D9AA00",
    "#D9AA00",
    "#D9AA00",
  ];
  function el(tag, cls) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    return e;
  }
  var hudSt = document.getElementById("cfstars"),
    hudLv = document.getElementById("cflv"),
    lvlEl = document.getElementById("cflvl");
  var lvl = 1,
    lvScore = 0,
    stars = 0,
    pendingLevel = false,
    best = 0,
    bigT = 0,
    bigK = 1,
    specCd = 8,
    BIG = 2.87,
    SMALL = 0.5,
    sizeF = 2.87,
    BIGDUR = 8,
    /* punicao "controle invertido": ícone provisório (trocar depois pelo definitivo) */
    INV =
      "data:image/svg+xml;utf8,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%2016%2016%22%20width=%2264%22%20height=%2264%22%20shape-rendering=%22crispEdges%22%3E%3Cpath%20fill=%22%233B0F73%22%20d=%22M2%200h12v1h1v1h1v12h-1v1h-1v1H2v-1H1v-1H0V2h1V1h1z%22/%3E%3Cpath%20fill=%22%238A3FE0%22%20d=%22M2%201h12v1h1v12h-1v1H2v-1H1V2h1z%22/%3E%3Cpath%20fill=%22%23fff%22%20d=%22M3%205h7V3h1v1h1v1h1v1h-1v1h-1v1h-1V7H3zM13%2010H6v-2h-1v1H4v1H3v1h1v1h1v1h1v-2h7z%22/%3E%3C/svg%3E",
    INVDUR = 6,
    /* cereja dourada (rara): ao pegar, vem uma fileira reta de 15 moedas */
    CER = "img/cereja-dourada.svg?v=2",
    BIG_ANV = "img/bigorna.svg?v=1",
    CERN = 15,
    invT = 0,
    MACA =
      "data:image/svg+xml;utf8,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%2028%2031%22%20width=%22224%22%20height=%22248%22%20shape-rendering=%22crispEdges%22%3E%3Cpath%20fill=%22%233e9f01%22%20fill-rule=%22evenodd%22%20d=%22M7%208L7%209%205%209%205%2011%206%2011%206%2010%209%2010%209%2011%2010%2011%2010%2012%2011%2012%2011%2013%2010%2013%2010%2015%209%2015%209%2017%208%2017%208%2018%207%2018%207%2019%206%2019%206%2020%204%2020%204%2019%203%2019%203%2018%204%2018%204%2012%203%2012%203%2014%202%2014%202%2012%201%2012%201%2020%202%2020%202%2023%203%2023%203%2024%204%2024%204%2022%205%2022%205%2021%206%2021%206%2025%207%2025%207%2024%208%2024%208%2025%209%2025%209%2027%2010%2027%2010%2024%2011%2024%2011%2026%2012%2026%2012%2025%2013%2025%2013%2028%2014%2028%2014%2025%2015%2025%2015%2023%2016%2023%2016%2022%2017%2022%2017%2025%2018%2025%2018%2022%2019%2022%2019%2021%2020%2021%2020%2023%2021%2023%2021%2021%2022%2021%2022%2018%2023%2018%2023%2021%2025%2021%2025%2019%2026%2019%2026%2020%2027%2020%2027%2012%2026%2012%2026%2010%2025%2010%2025%209%2024%209%2024%208%2022%208%2022%207%2018%207%2018%208%2017%208%2017%209%2014%209%2014%208%2013%208%2013%207%2012%207%2012%206%207%206%207%207%208%207%208%208ZM8%2019L9%2019%209%2018%2010%2018%2010%2016%2012%2016%2012%2018%2013%2018%2013%2020%2014%2020%2014%2023%2011%2023%2011%2022%2010%2022%2010%2023%209%2023%209%2024%208%2024ZM17%2021L17%2020%2016%2020%2016%2019%2015%2019%2015%2018%2014%2018%2014%2017%2013%2017%2013%2014%2012%2014%2012%2013%2013%2013%2013%2012%2014%2012%2014%2011%2017%2011%2017%2012%2018%2012%2018%2013%2019%2013%2019%2015%2020%2015%2020%2018%2021%2018%2021%2019%2020%2019%2020%2020%2019%2020%2019%2021ZM9%208L9%209%208%209%208%208ZM23%2015L23%2016%2022%2016%2022%2015ZM25%2016L25%2017%2023%2017%2023%2016ZM25%2014L26%2014%2026%2016%2025%2016ZM21%2011L23%2011%2023%2012%2021%2012ZM20%2011L20%209%2021%209%2021%2011ZM23%2010L24%2010%2024%2011%2023%2011ZM7%207L5%207%205%208%207%208ZM5%208L4%208%204%209%205%209ZM4%209L3%209%203%2010%204%2010ZM3%2010L2%2010%202%2012%203%2012ZM5%2011L4%2011%204%2012%205%2012ZM10%2027L10%2028%2011%2028%2011%2027ZM16%2026L15%2026%2015%2027%2016%2027ZM15%2028L14%2028%2014%2029%2015%2029Z%22/%3E%3Cpath%20fill=%22%23ad1401%22%20fill-rule=%22evenodd%22%20d=%22M4%2014L4%2018%207%2018%207%2017%208%2017%208%2016%209%2016%209%2014%2010%2014%2010%2013%209%2013%209%2012%206%2012%206%2013%205%2013%205%2014ZM8%2023L9%2023%209%2022%2010%2022%2010%2021%2011%2021%2011%2022%2012%2022%2012%2023%2014%2023%2014%2022%2013%2022%2013%2020%2012%2020%2012%2018%2010%2018%2010%2020%209%2020%209%2021%208%2021ZM4%2024L4%2026%205%2026%205%2027%206%2027%206%2023%205%2023%205%2024ZM9%2029L9%2027%208%2027%208%2026%207%2026%207%2027%206%2027%206%2028%207%2028%207%2029ZM13%2017L14%2017%2014%2018%2015%2018%2015%2019%2016%2019%2016%2020%2017%2020%2017%2019%2019%2019%2019%2018%2020%2018%2020%2016%2019%2016%2019%2015%2018%2015%2018%2014%2017%2014%2017%2013%2014%2013%2014%2014%2013%2014ZM11%2027L11%2026%2010%2026%2010%2027ZM15%2028L15%2027%2014%2027%2014%2028ZM13%2027L12%2027%2012%2028%2011%2028%2011%2030%2012%2030%2012%2029%2013%2029ZM10%2030L10%2029%209%2029%209%2030ZM18%2026L17%2026%2017%2024%2016%2024%2016%2025%2015%2025%2015%2026%2016%2026%2016%2029%2017%2029%2017%2030%2019%2030%2019%2029%2021%2029%2021%2028%2022%2028%2022%2027%2023%2027%2023%2026%2024%2026%2024%2025%2025%2025%2025%2024%2026%2024%2026%2021%2025%2021%2025%2023%2023%2023%2023%2020%2022%2020%2022%2023%2021%2023%2021%2025%2020%2025%2020%2023%2019%2023%2019%2024%2018%2024Z%22/%3E%3Cpath%20fill=%22%23036817%22%20fill-rule=%22evenodd%22%20d=%22M12%206L12%205%207%205%207%206ZM7%207L7%206%205%206%205%207ZM4%207L4%208%205%208%205%207ZM4%209L4%208%203%208%203%209ZM3%2010L3%209%202%209%202%2010ZM9%2011L9%2010%206%2010%206%2011ZM2%2010L1%2010%201%2012%202%2012ZM6%2012L6%2011%205%2011%205%2012ZM1%2012L0%2012%200%2020%201%2020ZM5%2013L5%2012%204%2012%204%2013ZM4%2019L4%2018%203%2018%203%2019ZM4%2019L4%2020%206%2020%206%2019ZM2%2021L2%2020%201%2020%201%2021ZM6%2022L6%2021%205%2021%205%2022ZM5%2023L5%2022%204%2022%204%2023ZM3%2024L3%2023%202%2023%202%2024ZM8%2025L8%2024%207%2024%207%2025ZM4%2025L4%2024%203%2024%203%2025ZM6%2026L7%2026%207%2025%206%2025ZM12%207L13%207%2013%206%2012%206ZM14%207L13%207%2013%208%2014%208ZM10%2011L9%2011%209%2012%2010%2012ZM14%2013L14%2012%2013%2012%2013%2013ZM11%2013L11%2012%2010%2012%2010%2013ZM13%2014L13%2013%2012%2013%2012%2014ZM12%2017L12%2016%2010%2016%2010%2017ZM10%2019L10%2018%209%2018%209%2019ZM13%2019L13%2018%2012%2018%2012%2019ZM9%2020L9%2019%208%2019%208%2020ZM14%2021L14%2020%2013%2020%2013%2021ZM10%2022L11%2022%2011%2021%2010%2021ZM12%2022L11%2022%2011%2023%2012%2023ZM11%2025L11%2024%2010%2024%2010%2025ZM13%2026L13%2025%2012%2025%2012%2026ZM9%2026L9%2025%208%2025%208%2026ZM15%2026L15%2025%2014%2025%2014%2026ZM12%2027L12%2026%2011%2026%2011%2027ZM10%2028L10%2027%209%2027%209%2028ZM11%2028L10%2028%2010%2030%2011%2030ZM14%2029L14%2028%2013%2028%2013%2029ZM22%207L22%206%2018%206%2018%207ZM18%208L18%207%2017%207%2017%208ZM17%209L17%208%2014%208%2014%209ZM21%209L20%209%2020%2011%2021%2011ZM23%2012L23%2011%2021%2011%2021%2012ZM14%2012L17%2012%2017%2011%2014%2011ZM17%2012L17%2013%2018%2013%2018%2012ZM19%2014L19%2013%2018%2013%2018%2014ZM20%2016L20%2015%2019%2015%2019%2016ZM20%2018L20%2019%2021%2019%2021%2018ZM20%2020L20%2019%2019%2019%2019%2020ZM19%2021L19%2020%2017%2020%2017%2021ZM20%2021L19%2021%2019%2022%2020%2022ZM22%2022L22%2021%2021%2021%2021%2022ZM19%2023L19%2022%2018%2022%2018%2023ZM17%2023L17%2022%2016%2022%2016%2023ZM21%2024L21%2023%2020%2023%2020%2024ZM16%2024L16%2023%2015%2023%2015%2024ZM18%2026L18%2025%2017%2025%2017%2026ZM15%2028L16%2028%2016%2027%2015%2027ZM15%2030L15%2029%2014%2029%2014%2030ZM22%207L22%208%2024%208%2024%207ZM24%209L25%209%2025%208%2024%208ZM26%209L25%209%2025%2010%2026%2010ZM24%2010L23%2010%2023%2011%2024%2011ZM27%2012L27%2010%2026%2010%2026%2012ZM27%2020L28%2020%2028%2012%2027%2012ZM26%2014L25%2014%2025%2016%2026%2016ZM23%2016L23%2015%2022%2015%2022%2016ZM25%2017L25%2016%2023%2016%2023%2017ZM23%2019L23%2018%2022%2018%2022%2019ZM26%2020L26%2019%2025%2019%2025%2020ZM27%2021L27%2020%2026%2020%2026%2021ZM25%2022L25%2021%2023%2021%2023%2022Z%22/%3E%3Cpath%20fill=%22%23760131%22%20fill-rule=%22evenodd%22%20d=%22M6%2012L9%2012%209%2011%206%2011ZM10%2013L10%2012%209%2012%209%2013ZM6%2013L6%2012%205%2012%205%2013ZM4%2014L5%2014%205%2013%204%2013ZM8%2017L9%2017%209%2016%208%2016ZM7%2018L8%2018%208%2017%207%2017ZM4%2019L7%2019%207%2018%204%2018ZM8%2021L9%2021%209%2020%208%2020ZM2%2021L1%2021%201%2023%202%2023ZM6%2023L6%2022%205%2022%205%2023ZM8%2024L9%2024%209%2023%208%2023ZM4%2024L5%2024%205%2023%204%2023ZM2%2024L2%2025%203%2025%203%2024ZM8%2026L8%2025%207%2025%207%2026ZM4%2026L4%2025%203%2025%203%2026ZM6%2027L7%2027%207%2026%206%2026ZM8%2027L9%2027%209%2026%208%2026ZM4%2026L4%2027%205%2027%205%2026ZM5%2028L6%2028%206%2027%205%2027ZM7%2028L6%2028%206%2029%207%2029ZM7%2029L7%2030%209%2030%209%2029ZM14%2012L14%2013%2017%2013%2017%2012ZM13%2014L14%2014%2014%2013%2013%2013ZM9%2015L10%2015%2010%2014%209%2014ZM10%2017L10%2018%2012%2018%2012%2017ZM10%2020L10%2019%209%2019%209%2020ZM12%2020L13%2020%2013%2019%2012%2019ZM13%2022L14%2022%2014%2021%2013%2021ZM9%2023L10%2023%2010%2022%209%2022ZM16%2023L16%2024%2017%2024%2017%2023ZM16%2025L16%2024%2015%2024%2015%2025ZM10%2026L11%2026%2011%2025%2010%2025ZM14%2027L15%2027%2015%2026%2014%2026ZM13%2026L12%2026%2012%2027%2013%2027ZM12%2028L12%2027%2011%2027%2011%2028ZM15%2030L16%2030%2016%2031%2020%2031%2020%2030%2021%2030%2021%2029%2019%2029%2019%2030%2017%2030%2017%2029%2016%2029%2016%2028%2015%2028ZM9%2029L10%2029%2010%2028%209%2028ZM12%2029L12%2030%209%2030%209%2031%2013%2031%2013%2030%2014%2030%2014%2029ZM18%2014L18%2013%2017%2013%2017%2014ZM18%2015L19%2015%2019%2014%2018%2014ZM19%2019L20%2019%2020%2018%2019%2018ZM17%2019L17%2020%2019%2020%2019%2019ZM23%2020L23%2019%2022%2019%2022%2020ZM25%2020L25%2021%2026%2021%2026%2020ZM27%2023L27%2021%2026%2021%2026%2023ZM20%2023L20%2022%2019%2022%2019%2023ZM23%2023L25%2023%2025%2022%2023%2022ZM21%2023L22%2023%2022%2022%2021%2022ZM18%2024L19%2024%2019%2023%2018%2023ZM26%2025L26%2024%2025%2024%2025%2025ZM21%2025L21%2024%2020%2024%2020%2025ZM25%2025L24%2025%2024%2026%2025%2026ZM23%2027L24%2027%2024%2026%2023%2026ZM23%2027L22%2027%2022%2028%2023%2028ZM22%2029L22%2028%2021%2028%2021%2029Z%22/%3E%3Cpath%20fill=%22%2333170e%22%20fill-rule=%22evenodd%22%20d=%22M15%200L15%201%2014%201%2014%202%2015%202%2015%203%2016%203%2016%204%2015%204%2015%205%2014%205%2014%206%2013%206%2013%207%2014%207%2014%208%2017%208%2017%207%2018%207%2018%206%2019%206%2019%203%2018%203%2018%201%2017%201%2017%200Z%22/%3E%3Cpath%20fill=%22%23ebfdde%22%20fill-rule=%22evenodd%22%20d=%22M8%208L8%207%207%207%207%208ZM7%209L7%208%205%208%205%209ZM9%208L8%208%208%209%209%209ZM5%209L4%209%204%2010%203%2010%203%2012%204%2012%204%2011%205%2011ZM2%2014L3%2014%203%2012%202%2012Z%22/%3E%3C/svg%3E",
    LARANJA =
      "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA8AAAAQCAYAAADJViUEAAABwklEQVR4Xn1TTUtbURA9d64aRRJcmyhiEUkNWUoU+gO6rYobofQH6H+pG7XdFne6ddFVV+ouhsSFklDUxG1M/IjouyMz971ngiEHEu69M2dmzsw8YAC+/lvnQXbTz9jaSvPa6hfU91NqPk4cIfnz+oNvz8PjTpadvhCqfzswTJD7XPoJAXwRqe16zIkPzd/zPL44A8vAw+kNAAcTFm0qTQSGQAzUGsPIH/wPUwBo7y0oURAYYKyQiYkC83kCbJyeZydfUPo2p2FJjXiNjgrWZ0JiaRpsoKVbZ9UzqkZ5zV9ZHnLQyGOFGbBhdI6ve5zUsdwG55JApYVafVQl0JAjJJantDlPJ1cxcXh5Kh6EO29rUFTaml0g1Zj73ezAWUaQAMSsWSMQyg/990CzhKi0YH2/MJvudJFNoDrYkEaPsZD0xzDIa97fqw3JTChePnoB95sZDiiAdbIUzo9A1LEfHTEBMiomJUt/8oeXJvRjGGPBuZR3DH8yMr0LmFSvBCzWfIXxht1tZVgsNrC6RZG2amPEj03+2KJ08YyN8o3yenb7bOWTdr57ESKIRunL91Kf3e7Gn1yG35UDgX3Bj7PbD1/VGz/iu5Z5agPGAAAAAElFTkSuQmCC";
  try {
    best = +localStorage.getItem("cf_best") || 0;
  } catch (_) {}
  var STAR_DEF = { sx: 695, sy: -140, ex: -300, ey: 175, pass: 1, fade: 1.4, loop: 9, delay: 2.35, head: 1.2, dot: 2.5, n: 35 };
  try {
    if (/[?&]cfstar=1/.test(location.search)) {
      var sv = JSON.parse(localStorage.getItem("cf_star") || "null");
      if (sv) for (var kk in sv) STAR_DEF[kk] = sv[kk];
    }
  } catch (_) {}
  window.CF_STAR_DEF = STAR_DEF;
  var STAR_AT = [8, 18, 30];
  function need(i) {
    return Math.round(STAR_AT[i] * (1 + 0.2 * (lvl - 1)));
  }
  function setScore(n) {
    var hc = document.getElementById("cfhc");
    if (hc && !hc.style.backgroundImage) hc.style.backgroundImage = "url(" + src("moedas") + ")";
    sc.innerHTML = "";
    sc.appendChild(pxText(n, 18 / 7, "#102532"));
  }
  function hudLevel() {
    hudLv.innerHTML = "";
    hudLv.appendChild(pxText("NIVEL " + lvl, 2, "#102532"));
  }
  function hudStars(pulse) {
    hudSt.innerHTML = "";
    for (var i = 0; i < 3; i++) {
      var im = document.createElement("img");
      im.alt = "";
      im.draggable = false;
      im.src = A[i < 3 - miss ? "estrela" : "estrela-off"].src;
      hudSt.appendChild(im);
      if (pulse === true && i === 3 - miss)
        im.animate([{ transform: "scale(1.5)" }, { transform: "scale(1)" }], {
          duration: 380,
          easing: "ease-out",
        });
      if (pulse === "gain" && i === 2 - miss)
        im.animate([{ transform: "scale(2)" }, { transform: "scale(1)" }], {
          duration: 520,
          easing: "ease-out",
        });
    }
  }
  function sparkle(deg) {
    var e = el("i", "cfsp"),
      t = ((deg + (Math.random() * 16 - 8)) * Math.PI) / 180,
      rx = 56 + Math.random() * 8,
      ry = 56 + Math.random() * 8;
    e.style.left = "calc(" + (50 + Math.cos(t) * rx).toFixed(1) + "% - 6px)";
    e.style.top = "calc(" + (50 + Math.sin(t) * ry).toFixed(1) + "% - 6px)";
    e.style.backgroundImage = "url(" + A.brilho.src + ")";
    e.style.animationDuration = (0.9 + Math.random() * 0.9).toFixed(2) + "s";
    e.style.animationDelay = (Math.random() * 1.4).toFixed(2) + "s";
    return e;
  }
  var SPA = { s: [195, 155, 95], c: [-65, -115, 15], r: [-25, 25, 85] };
  function starsRow(n, small, anim) {
    var r = el("div", "cfsr" + (small ? " sm" : "")),
      ord = [0, 1, 2],
      pos = ["s", "c", "r"];
    for (var k = 0; k < 3; k++) {
      var i = ord[k],
        on = i < n,
        w = el("span", "cfst " + pos[k] + (on && anim ? " pop" : ""));
      if (on && anim) w.style.animationDelay = 0.3 + i * 0.28 + "s";
      var im = document.createElement("img");
      im.alt = "";
      im.draggable = false;
      im.src = A[on ? "estrela" : "estrela-off"].src;
      w.appendChild(im);
      if (on) {
        SPA[pos[k]].forEach(function (g) {
          w.appendChild(sparkle(g));
        });
      }
      r.appendChild(w);
    }
    return r;
  }
  function scoreRow(v) {
    if (v == null) v = score;
    var r = el("div", "cfsbar"),
      n = el("div", "in"),
      rw = el("div", "cfrow"),
      cn = el("div", "cfci"),
      nm = pxText(v, 3, "#FFF0EA");
    cn.style.backgroundImage = "url(" + A.moedas.src + ")";
    cn.style.flex = "0 0 25px";
    nm.className = "cfnum";
    var lb = pxText("SCORE", 2, "#FFFFFF");
    lb.style.margin = "0 auto";
    n.appendChild(lb);
    rw.appendChild(cn);
    rw.appendChild(nm);
    n.appendChild(rw);
    r.appendChild(n);
    return r;
  }
  function btn(txt, a, sec) {
    var b = el("button", "cfb" + (sec ? " s" : "")),
      n = el("span", "in");
    b.type = "button";
    b.setAttribute("data-a", a);
    n.appendChild(pxText(txt, 2, "#FFF0EA"));
    b.appendChild(n);
    return b;
  }
  var SBU = "https://ckhaolaprrtvwoadnnty.supabase.co/rest/v1/rpc/",
    SBK = "sb_publishable_IKeSK1S2R-oF-5NqMvHvgQ_FwX69N1A",
    nmT = 0;
  function jogId() {
    var id = "";
    try {
      id = localStorage.getItem("cf_id") || "";
      if (!/^[0-9a-f-]{36}$/.test(id)) {
        id =
          window.crypto && crypto.randomUUID
            ? crypto.randomUUID()
            : "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
                var r = (Math.random() * 16) | 0;
                return (c === "x" ? r : (r & 3) | 8).toString(16);
              });
        localStorage.setItem("cf_id", id);
      }
    } catch (_) {}
    return id;
  }
  function rpc(fn, body, ok, onjson) {
    try {
      fetch(SBU + fn, {
        method: "POST",
        headers: {
          apikey: SBK,
          Authorization: "Bearer " + SBK,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
        keepalive: true,
      })
        .then(function (r) {
          if (r.ok && ok) ok();
          if (r.ok && onjson)
            r.json().then(onjson).catch(function () {});
        })
        .catch(function () {});
    } catch (_) {}
  }
  function enviarPartida(pts, imp, ok, onpos) {
    var id = jogId(),
      nm = "";
    if (!id || pts < 0) return;
    try {
      nm = (localStorage.getItem("cf_name") || "").slice(0, 3);
    } catch (_) {}
    rpc(
      "registrar_partida",
      {
        p_jogador: id,
        p_nome: nm,
        p_pontos: Math.min(5000, Math.round(pts)),
        p_nivel: lvl,
        p_skin: pv.getAttribute("data-skin") === "laranja" ? "laranja" : "azul",
        p_importado: !!imp,
      },
      ok,
      onpos,
    );
  }
  function enviarNome(v) {
    clearTimeout(nmT);
    nmT = setTimeout(function () {
      var id = jogId();
      if (id) rpc("definir_nome_jogo", { p_jogador: id, p_nome: v });
    }, 900);
  }
  (function () {
    var sy = "";
    try {
      sy = localStorage.getItem("cf_sync") || "";
    } catch (_) {}
    if (!sy && best > 0)
      setTimeout(function () {
        enviarPartida(best, true, function () {
          try {
            localStorage.setItem("cf_sync", "1");
          } catch (_) {}
        });
      }, 2500);
  })();
  function saveBest() {
    var prev = best,
      nr = score > best && prev > 0;
    if (score > best) {
      best = score;
      try {
        localStorage.setItem("cf_best", best);
      } catch (_) {}
    }
    return nr;
  }

  var CHC = {
    O: "#2B1208",
    W: "#E8902A",
    w: "#FFB84A",
    b: "#C46A14",
    d: "#A0540E",
    G: "#FFD83A",
    g: "#FFF3A6",
    K: "#2B1208",
    r: "#8E1E1E",
  };
  var CH_CL = [
    "....OOOOOOOO....",
    "..OOwwwwwwwwOO..",
    ".OwwGGwwwwGGwwO.",
    "OwwwGGwwwwGGwwwO",
    "OwwwGGwwwwGGwwwO",
    "OOOOOOOggOOOOOOO",
    "ObbbGGbggbGGbbbO",
    "OWWWGGWKKWGGWWWO",
    "OWWWGGWggWGGWWWO",
    "OWWWGGWWWWGGWWWO",
    "OdddGGddddGGdddO",
    "OOOOOOOOOOOOOOOO",
  ];
  var CH_OP = [
    "...OOOOOOOOOO...",
    "..OrrrrrrrrrrO..",
    "..OrrrrrrrrrrO..",
    "..OOOOOOOOOOOO..",
    ".OggggggggggggO.",
    "OGGggggggggggGGO",
    "ObbbGGbggbGGbbbO",
    "OWWWGGWKKWGGWWWO",
    "OWWWGGWggWGGWWWO",
    "OWWWGGWWWWGGWWWO",
    "OdddGGddddGGdddO",
    "OOOOOOOOOOOOOOOO",
  ];
  function chestCv(g) {
    var cv = document.createElement("canvas");
    cv.width = 16;
    cv.height = 12;
    var c = cv.getContext("2d");
    for (var y = 0; y < 12; y++)
      for (var x = 0; x < 16; x++) {
        var ch = g[y].charAt(x);
        if (ch !== ".") {
          c.fillStyle = CHC[ch];
          c.fillRect(x, y, 1, 1);
        }
      }
    cv.style.cssText = "display:block;image-rendering:pixelated;width:112px;height:84px";
    return cv;
  }
  var lvTok = 0;
  function levelChest(p, cw, sr, rest) {
    var tok = ++lvTok,
      done = false,
      T = [],
      raf = 0;
    function ok() {
      return tok === lvTok && state === "levelup";
    }
    function at(ms, f) {
      T.push(
        setTimeout(function () {
          if (ok() && !done) f();
        }, ms),
      );
    }
    rest.forEach(function (e) {
      e.style.opacity = 0;
      e.style.pointerEvents = "none";
    });
    var FIN = "translateY(0px) scale(.9)";
    sr.style.opacity = 0;
    var ch = el("div"),
      cl = chestCv(CH_CL),
      op = chestCv(CH_OP),
      gl = el("div");
    ch.style.cssText =
      "position:absolute;left:50%;top:100%;width:112px;height:84px;margin:-38px 0 0 -56px;z-index:12;opacity:0;transform-origin:50% 100%";
    gl.style.cssText =
      "position:absolute;left:50%;top:80%;width:190px;height:190px;margin:-95px 0 0 -95px;z-index:11;opacity:0;pointer-events:none;background:radial-gradient(circle,#FFF3A6 0%,rgba(255,216,58,.65) 28%,rgba(255,216,58,0) 68%)";
    op.style.display = "none";
    ch.appendChild(cl);
    ch.appendChild(op);
    var pile = el("div");
    pile.style.cssText =
      "position:absolute;left:0;top:0;width:112px;height:42px;overflow:hidden;display:none;pointer-events:none";
    [
      [34, 3, 4],
      [54, 2, 2],
      [22, 13, 4],
      [42, 12, 3],
      [62, 13, 2],
      [12, 21, 2],
      [32, 20, 3],
      [52, 21, 4],
      [72, 20, 3],
    ].forEach(function (q) {
      var d = el("div");
      d.style.cssText =
        "position:absolute;left:" +
        q[0] +
        "px;top:" +
        q[1] +
        "px;width:28px;height:27px;background:url(" +
        A.moedas.src +
        ") no-repeat;background-size:196px 27px;background-position:-" +
        q[2] * 28 +
        "px 0;image-rendering:pixelated;filter:drop-shadow(0 1px 0 rgba(60,20,0,.6))";
      pile.appendChild(d);
    });
    ch.appendChild(pile);
    cw.appendChild(gl);
    cw.appendChild(ch);
    var nIn = sr.querySelector(".in");
    function setNum(v) {
      var o = nIn.querySelector(".cfnum"),
        n = pxText(v, 3, "#FFF0EA");
      n.className = "cfnum";
      o.parentNode.replaceChild(n, o);
    }
    function burst() {
      for (var i = 0; i < 14; i++) {
        (function (i) {
          var d = el("div", "cfci"),
            a = ((-90 + (Math.random() * 2 - 1) * 58) * Math.PI) / 180,
            dist = 70 + Math.random() * 60,
            dx = Math.cos(a) * dist,
            dy = Math.sin(a) * dist,
            du = 950 + Math.random() * 450;
          d.style.cssText +=
            ";position:absolute;left:50%;top:78%;margin:-12px 0 0 -12px;z-index:13;pointer-events:none";
          d.style.backgroundImage = "url(" + A.moedas.src + ")";
          cw.appendChild(d);
          d.animate(
            [
              { transform: "translate(0,0) scale(.4)", opacity: 1 },
              {
                transform: "translate(" + dx * 0.7 + "px," + dy + "px) scale(1)",
                opacity: 1,
                offset: 0.45,
                easing: "ease-in",
              },
              { transform: "translate(" + dx + "px," + (dy + 95) + "px) scale(.9)", opacity: 0 },
            ],
            { duration: du, easing: "ease-out", fill: "forwards" },
          );
          d.animate([{ backgroundPosition: "0 0" }, { backgroundPosition: "-175px 0" }], {
            duration: 420,
            iterations: Infinity,
            easing: "steps(7)",
          });
          setTimeout(function () {
            d.remove();
          }, du + 50);
        })(i);
      }
      for (var k = 0; k < 10; k++) {
        (function () {
          var e = el("i", "cfsp"),
            a = Math.random() * Math.PI * 2,
            r = 40 + Math.random() * 50;
          e.style.cssText +=
            ";left:50%;top:78%;z-index:14;pointer-events:none;width:9px;height:9px;background-size:9px 9px;background-image:url(" +
            A.brilho.src +
            ")";
          cw.appendChild(e);
          e.animate(
            [
              { transform: "translate(0,0) scale(.3)", opacity: 1 },
              {
                transform:
                  "translate(" +
                  Math.cos(a) * r +
                  "px," +
                  (Math.sin(a) * r - 14) +
                  "px) scale(1.2)",
                opacity: 1,
                offset: 0.5,
              },
              {
                transform:
                  "translate(" +
                  Math.cos(a) * r * 1.3 +
                  "px," +
                  (Math.sin(a) * r * 1.3 - 6) +
                  "px) scale(.4)",
                opacity: 0,
              },
            ],
            { duration: 800 + Math.random() * 400, easing: "ease-out", fill: "forwards" },
          );
          setTimeout(function () {
            e.remove();
          }, 1300);
        })();
      }
    }
    function reveal() {
      cl.style.display = "none";
      op.style.display = "block";
      pile.style.display = "block";
      ch.style.opacity = 1;
      ch.style.transform = FIN;
      gl.style.opacity = 0;
      sr.style.opacity = 1;
      rest.forEach(function (e) {
        e.style.transition = "opacity .4s";
        e.style.opacity = 1;
        e.style.pointerEvents = "";
      });
    }
    function count() {
      var t0 = performance.now(),
        D = Math.min(1100, 350 + score * 18);
      (function f(t) {
        if (!ok() || done) return;
        var k = Math.min(1, (t - t0) / D);
        setNum(Math.round(score * (1 - Math.pow(1 - k, 3))));
        if (k < 1) raf = requestAnimationFrame(f);
        else {
          sr.animate(
            [{ transform: "scale(1)" }, { transform: "scale(1.12)" }, { transform: "scale(1)" }],
            { duration: 260, easing: "ease-out" },
          );
          at(350, finish);
        }
      })(t0);
    }
    function finish() {
      if (done) return;
      done = true;
      T.forEach(clearTimeout);
      cancelAnimationFrame(raf);
      setNum(score);
      reveal();
      cw.removeEventListener("click", finish);
    }
    cw.addEventListener("click", finish);
    at(1500, function () {
      ch.style.opacity = 1;
      ch.animate(
        [
          { transform: "scale(.2)" },
          { transform: "scale(1.2)", offset: 0.6 },
          { transform: "scale(1)" },
        ],
        { duration: 380, easing: "ease-out" },
      );
    });
    at(2100, function () {
      ch.animate(
        [
          { transform: "rotate(0)" },
          { transform: "rotate(-9deg)" },
          { transform: "rotate(9deg)" },
          { transform: "rotate(-9deg)" },
          { transform: "rotate(9deg)" },
          { transform: "rotate(-5deg)" },
          { transform: "rotate(0)" },
        ],
        { duration: 700, easing: "steps(7)" },
      );
    });
    at(2900, function () {
      cl.style.display = "none";
      op.style.display = "block";
      pile.style.display = "block";
      ch.animate(
        [
          { transform: "scale(1,.85)" },
          { transform: "scale(1.15,1.15)", offset: 0.4 },
          { transform: "scale(1)" },
        ],
        { duration: 320, easing: "ease-out" },
      );
      gl.animate(
        [
          { opacity: 0, transform: "scale(.4)" },
          { opacity: 1, transform: "scale(1)", offset: 0.3 },
          { opacity: 0.35, transform: "scale(1.1)" },
        ],
        { duration: 1100, fill: "forwards" },
      );
      burst();
    });
    at(3700, function () {
      ch.animate([{ transform: "scale(1)" }, { transform: FIN }], {
        duration: 380,
        easing: "ease-out",
      });
      ch.style.transform = FIN;
      gl.animate([{ opacity: 0.35 }, { opacity: 0 }], { duration: 300, fill: "forwards" });
      sr.animate(
        [
          { opacity: 0, transform: "scale(.5)" },
          { opacity: 1, transform: "scale(1.08)", offset: 0.7 },
          { opacity: 1, transform: "scale(1)" },
        ],
        { duration: 380, easing: "ease-out" },
      );
      sr.style.opacity = 1;
      count();
    });
  }
  var RKS = {
      red: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADcAAAARCAYAAAB5LjRtAAAE2UlEQVR4AdyW63IbNRTH/9I6TuI0Tm2GknjXa/cjTdNyGWZo4sAMr8IMtE1aaEoZCm/QDoV+4DsPwqTN3XYSmjQJn5sLASYXJ0583V2Jv9YdMI9gZP/m6JwjHemspF1JvC5OOq0HU462UxntOJe1nTYyq23HpU6om7rt0G5fpo3S1ImddrUhlXG1wc6kdSpLMhltZ7Itm2v0tB6iHORYLZnVg9SHXJf2DNtlqNvaSWcZjzB2yna17WTpp9116HN0yk1pOz2kHZc2xnLYP5WxOVZKu05av04JYXImQN7uRTEbw1LWwlImikWylI0in+3BIuWSy3q6BwW3i362cSXypu5GkE93o5COomB3IZ/qwpJhMIo8WRrqpo3YPcgP9aIwaGQ3ipd6sUL/Kv3FQcZ4S2LxkkDhUg9+6o/gSb/E47iFHxNR/DDQje9jF/Eo1o9HF3pZ78fjvgQeX6Ck/qQviqexOJ72JPAkHoOdcsMEpcun/KvdDUsrJEavIJF7F8nx63hz7DqSYyO4mBtBwsjRa/SNUH8nJJl7HwO5a+Q69asYGBumHEFinIxeRTKMNYw3csNIkkTuCn1vw+oVEFIheeMKBsaHoaICMH8pETE/+j7o0xiNCeRiwIcxhbE+Hx/11zAWb2I8rpAb8PFxvIGxCx7r1OPAjYEGbsQ9dAc+fk5Gkcm6WiqtYX7JT96Db0mUZtZw9GwVh89f4Oj5GkrPyPOXKM2u4dgw84Jt6AvlOk5m1qkb/yblRov5LZQWfkNpfgNHc+vst0Hon91EUA8gtMBRcQOlhZfQTcXxmR0AJTUCIeFzP2mLBot2IWgDfQKssi1CAkE/0Zy/T8tWWWCzEiDKfkoxTqDA5yTZSYQB6tPrEFAdicdc29E8cdISGmb1FLeFoAEdWhRXsR2ThuSKQggBSYQQiHA/dCIwifwH5gRuQ5jCzPmHz5XsRDhtnmX8A2vgEebi8eQdThfgyQCdWgJItMOsmBzfNiZr6YOLqrlFOxOoCNpRPGJSMGP8D4ovFT8h/6J53KTkxjQrZ0HAII2xAxE8Ue2A31KpggjWSh7rGuBSKt4SOpGAK9eOVJJ7kumKSATrJ4IJgvu2M9G82bRjrnjcluC9EuErdO0wwEFV4K+awJ/1Fvs1wPAH5V5NYremQ7bOAqyeAstliWIZLU4lddGq01YoaxRPNVZOWiyzvkx78VRhlXKZ/hWDsRNjW6Vco/+XY4Xp4wDTpQCzJYX5ksacgbEW2Geu7GHxxMP8mR9iBU0uDC9imvBYgSspd7Z3xKfnTfCWCWFFsO8L/O5J7DUsbNclXrH+KqD0gV1PYdsToe2cbyclBB+KguSHXygBKRTAt69kcMmLuKUBXu4gzVOVpg5YQsMyrzHaBLp4EmTot6hLaBjA/hYnB8KLE8I7J/trocABOYSC1FEEnC+0BUtZCEQXtEBYvj6oYnd7lxGpbu/uiVvlAJ+de7hZbeDWeQ2T5ItKHVPnDUyd1XGv0sS9qoevKh4e0H6nWmebBiYqhiruVGuYYLu77D/JOJNsO1lrYrLaxG3a7lZ8TFDeNvLcx23Gn6hUMMH4txjDMMF+N+n/vKLwsBrg2yolbQ/Z/hu2e1D1w/GnOIcpjn//rMG5NfAl5zbFce6fNfFduYGdg/0wzb8BAAD//4dF7b8AAAAGSURBVAMAMcYNRzbBtCYAAAAASUVORK5CYII=",
      gold: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADcAAAARCAYAAAB5LjRtAAAFH0lEQVR4AdSWa29UVRSG373PmaFQWtqZodB27kCnRSiYGBChpWAT8QvKLeov0ISL4WcowUSgl2mtXMt3o2m4GOMHRBFo6UXiJ2hnANFYprVyK3P28t3TaibEPzAneWats9baZ5/37MtsjflrbbJGGhP1kozXyopYRFbGw7RhaYjXSSoZlhRzq+L10sh8Qywsq+KRAg20qUStNCbqZGUyIg2JmDSwztKUrJUU6xv5DIv1CySWyVybWlnLvhpjtdIQWy4r4jUSo58iq6L10hCtkxT7auL9mli9rGZtijRFIvSjpE6aomFZGwnLqxE+qz4szdFlMi8JBXHJSEh+PO7h5x4HY90+jPYo3EprDJOhbhdDncBgl8JQ2uAGY4O9wC3W2JytG2TNzbTCcJdgqMuwnRS40cW25GbaZXvS7adlrvM5BjvzuM749Z4nGOp9huHeWYz1vMCvvU/w/eGn+PbANC4f/BuX98/g4v4nGNj/GBcOzOASuXhomjHGDzzGpY9nMHB4Bl8feooLtAMfPUNjIlgQqOviURlJexAYLIy9Dze5D774PrixnfTfIbugY7vhrNgFJ8F4Yi/c+B440XeZ2wkV3wknznxsL5wkY7E9cGIfQEdZa+OJXfDzeb7ke3ASu6GdCjxHGXTNOsbbYXTZ/Ie231nBUxpVqzWWrvdjabMPoXW6wNL11oIxINSsEWg2CDYrBNcohF7RCBbqXIj7HN99CMQiUdE+ilJKoTx1ECJZeOMnkZ84Ccmch4z3w4yfhWTPQe72A+O09t6SmfMx0Q+ZYI3l7nmY7Bl4mZO0Z2EYM6yzz8tP9LHuNIVMwu/MApODMONfQclTxhQxBHBEFaz9VUqglCpgg4oTTVG8RWsHat4Ha6YHPeRu5uEzC1iVpxYDrURDAZQokPEBiFYliRFqKALKhS58KMVpqfk1KVKEIksQuByiIgy1aMCjYYKCjB1DYagE4etzKuI/FHVpY6NwwLlIkTQIQ0oQw3VXjBWjNYUprjgzMwY7T6efRVCK4KWLy49rjuPkcVaa368w7SFUNlSSKOooxs5BbZcZ92NYS42Qhe0lCV6+uG9opbiN2C2Tc9YO5V83vkEpwoGzg1WEgvbEh9zILIymSK69xY15lCL5vEYxoB6t8AKK20puiH8JysHcFOUYqhKDr1s8eoprTCsqtHG7+CaHZzE1apAb5VGG9tFIHv+Ss/4w74dfFGJTIxp/joAIHo0qPBojtJOjKNzn6E+NakyNOciN/Z/VyP2iYHPTzOfYfuq2gxkyfVshc8Ug+4PC+FX6V4Esbfaqxr2fDB5cA+6TB9cED695+OO6wBgDjygeVaywPACdufNQvXGsEsLR0+CRpUzDV+7Av9jFgnI/Fizyw7/IB5e+v8KFv9KPhRU+eCoPzW3WMQ4UreK08Pi3IsoHwxmgPIcdaqJg43nuWMrTYCt6Dms0PH5VD4DHiNFCa9HQ3AyUmbNzvsMzpwNXFBzjY3+a1oU2CprvzJeHvVz7HLI5XYXfMlmePBnNTNxXLR1BbDkRwqbPavD6kRA2fFKNDUcC2HA0gI1Hg9hEfyPjltc+DaKtczm29gTR2hNAS9oSxPauALZ1VGHriSpsSVejtZvx7hDaOgJos7Eu5jqq2U8FWo4zzz7beN9yohKtx4No/TyIzceqsYm5HeeDeKu/Cm+fXYId56rQfq4Sb54hp8jpxdh+qhrtp4No+zKAtr4qbP8igNa+JdjWV457E3cUZeEfAAAA///5lA8nAAAABklEQVQDAHJX+y2sMF9PAAAAAElFTkSuQmCC",
      blue: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADcAAAARCAYAAAB5LjRtAAADg0lEQVR4XtVXy45URww9dlV3SzwEClI2MDM8voANEqsICT4kX5BFfiLr7BH5kEQIZkNAICFWSCQwjTQsRiEjRZCZ6Vt2dOzq7nlss7ludd/b91a5fOwq+1jQZePmLTcAAoeIwhuvkm/dICrgBzCYAy4C53MHoAqHQ0UBd7goxC2euQtEjRMAE0AE06PUezg9ADDho5zHceZQr9QG/sXSHhXMBsGiOFLzAIECpYYNXE8hMGn48OcfsUDlz7WtG37ph58gKHwdk5wwY9FAnNdj4s5FaKskeAfUBU1zYInJgGnOVaFrHG1WUVoLsBebQ1XgRUDjubqL4cuTlxgOFxBVCN8JnaQw4RjEV9XRGh1GHQ6hE2nLVLBpv/j8w47I9a2rfvnHn4Ei2Pju2wASDkvTYE630MIS/lqi5V2LRSMYPcIZbbUBriVAq5SIaBPDxKfYebMH219g495NnFfHzq9zLKjEE6Q2oJVurNM5dLagDH0JXpQO5buIXUSdRhcz7G+/hBbF0fNHqKYM7QSb9y/DbIL59t7JEP3PQj8UVOw+nqdmemblHcAK/ctnuZO7+Wixx05L7h6O/fr0VaorDALgg6MyKtxKhoZ3z/YwO7X9xircxjV3RJ6yeuiwEoEencTJOSbuA8ExywFii0gC6/M2LvF+Jpdi3PwEzAythTlowZw6LlRdVE6GpXBbMtOwPrx99hWFtYxIRyjD4mRQRByVYNQd5V/WE4l6NEY5bTaJRo1UEpWW9eNMrR6NlHLqOImxziXlCurCbTnSyGU1X4u4oxoMfz9+jSv3bq/YwRilHZ6MHBlSLYX0aMBfv73ANw/uQK2NEdsZYR6pDJc0A/nu/pPfYYOgTAVtQcp2zBvH7ymtQWbnyJaDl+brTEZiye6zsiaxPlNlmbn7VmLHEcJhU+pytL3PKBOBkYN1Ahvj+tDaaRoJN5fSKcC4qLMjYXlrOfTq5pZP734Pcl3ViqY1W5+S7UBClGDwrZcKEhk7OIITXHPgiLaFVkhN1hMUUdhfSLRQSzAWOjRArICFE9IhPC/48jlYE8fSrrZk/dRlOW+VHzo9ZatWLhT8s/0Qn3Z219lj48amGxVHC7OMWP9Ps5fPVh1Aklq2KAl9vRh5HUEFWDfYAQkCUGatRzA6PXZs/S6FDhG2MNF4LUlzt4Xr9KYk/AmP1oeuW/cx2TJ9fD8PK/8DBJCg3i+UwSYAAAAASUVORK5CYII=",
      green:
        "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADcAAAARCAYAAAB5LjRtAAAE60lEQVR4AdSWW3NTVRTH/3uf06RJQ5HSlJbckzalw4xPIjg++qa0gG860Bk/jlCKvMlFaNFx8DL4oIKgMz6oCKMwInhhBEqhSSgtaVp12ibn7OV/n3Y08g2yO7+uy15r9azudS4a6yuVL0iCJPN5SRX6JZktSCrXv0Y2L2nuZfL9krH7ubwkaSdyOcYRq1s/82ydZGFAAklfIleQZMHGMIc1k6yZyA3IGilK+hmXZK1EIUM7LSn+vWS2X9JpS0EymQFJ54qsOSjZbFHS2QHG5CgLki4M8proZ808Y7K8lvWWEDSXzOSk980Iesei6DsYQ++hDmw50oGe8QjipId69+EoNh+OkA76yFgEcdrxI1HED7Wj51AU3QHtiB8MIT7WgZ6xGLbYGFvvcAx94zFsPdqO1HgUCeb1jXcheWQj6UTqaCcyb21GjkRGn0HotRjaDmxAaHQD3P3tASFKZzSCttEo2g90wh2NwX2dtmU/bfpCB2JIZzMCLp3NJCQxvhGu42JPMYuRoQyGB5PUU9hXTGPvQBIjxSR2ByQwXExQT2B4MIGRbVvxSrEXw0N9pBe7B3sot2Iv80e29WLPINmWxN6hNPYw5uWhFDY5Ckp5eGl7H/Y924+Q49AWGAXioeEIunY0EH/RoPsFg/jzPnp2KUoH3Ts0sbpC107KncI9oHsXsGmnj67nBD4chN/oRqY/K9poDWkDXt2ehmHhz6emcX7qYcBnVt4v4cJUCZcCyrg4VaZuqeDSvcf4amoukFb/cuox9VlcuF/BF/ceMY/cK+PC3Rmcv1PBxbsPsCgK4jr4+nYZn/72BxqqDtESNAguBQMaYK9EuKfAFCjlr8N9xiiLAJA1u3pdY/4ngXLoUszzhGOpNJQwkcEX795h9FpZoNUk/rdENLTIWqcO+/TFBZRpSZ4+ChHPNiecUg3HDr09U7TmEh5OM8Z2pdmLcCS1YzWw2xaFh6ObcOxYQgSK991Hv9+G4s1pENyqbLe1pMc+mlF8qGjFbhW7XLEjSYdSCkq1IJxA1YQRQCtoeJqDqfhggUXQij98i6EZKANteKtpvkgUm9Q8sVYFvJGaURxTbeis3NDQdizh8hbkuXFDWgxfHDQj2oF2HP7yDCo/CMDRVEbzRFsPPLXsC5xH5rMZJ5jP2asNlK4JHl33UbpuMHPN/48faTdz1aB0Eyj97KN0s4EZyy1KEvhuCP3klo1Zl1b/F43Sul7+BVhDo/Kroe7j4TcK5W+Bme/IuixdBkqXJWD2ssLj7x3MXgEqV3gwZgXGrLJF+7zngPJzTU/feaBWJ+YB7XM0XYRcfqWEHbghB6F2EtZoCyu0RRTCUQ23QwWEOxnDU3b4tHW8NrheB3S9HboRZakQFJ/Ayle0Acc4lBZrK8AjBhDug/lWCmuJD14gP3RNmDmM9Vxo4voulK+JA2VcgLbPeJ+5hrq1xQ9DS5ivbg9/nylhZvqh0uAqPZhW3mQVK2dqWD5dRf14DasnFrByfAmrJ/9C/eSfWD2+iOVjNdSPLQYsv72A+inaE0uoT9bQmJyDeXcB5swTeJOLMJNLlEv017AyUcXqJP0TC/Rxb6IG/1QVOL0Iwxq+5R3una7BP1GFOVmFd441P6F9bgENYoj/cRX+h8wj3gdPYM7Owz/7hMzDOzuHxvtzWH5vAZXpMv97wD8AAAD//3GUpCgAAAAGSURBVAMAkKYkRSGJ/6EAAAAASUVORK5CYII=",
      slate:
        "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADcAAAARCAYAAAB5LjRtAAAEmElEQVR4AdSW21PbRhTGv12TznQ6SYF0MsW2JF+DLXwhpC8QCH0phEz/3gYwSXhIwNA+pE2BtDMN+CLJlm0KT51JkLbfymRw8h9Y45/P2XOOdvXtri4S10fGyKkUMYllZpSVzEakDFpiJtPKMExlaXTezKqUmVOmkeF5rI9sXhnJnEqbedYNz/vkp1hvRfGcsnieHittsY7xaEyOYem2lVOmjlnZyFqRn6FvKD2+yfEN01KGaSrTMofQtyyLMWJl1LUkROJMM61ShSJSszZyhTnkZ0vIFkrIFWlJrlhE3p7D/WKVMVKwoeuyhQLyc2VkimXo2rRtI1+yYbGvLOszdgmpoo00/TT9LPM52jxj90lW91usIFeqIluaR55jzdoV3J66G/HN9NDenryHb6eTmJw2MHnXJAam7sYxyZiO35lO4M5UnLEEpr67h6RhRAJlOhVXs/Y85MQt/Px4AU9XH2B99SE2VqtYW6lifaWMjeV5PFlZwDrza48fME6Wy7QLePKINcsV+iWsLdqkzPoq1pbKzJGlCp4uV7Gx+JC5HzCBD4gJhaXFCn58VMat2FfDGeZ0CxnNNeJxE4kZA8b3BhIJC/GEiXg8iXgygZl4nD6ZSd74Op40orYKZSQyzVWVYRhjtyF+Wp7Df0phc/8ttvb/wFb9CLWDI2zXT7B5cBK1t/f/RG3/CLX6MWoH71BjzbCO7fpfeP7r39g5ZPzg+NqeoHZ4zD7I4e+MvUEw8TUCCnr12wl26+/wUVwB1KR1KQGEUkBJRUuflxaIEEoE0Jb/tNE/roRCgCEhr9ttO3AcD4qdKMQQ0OpuWCIhZAy7e2/AwFiiAoXP4JJJqAmaMEIKCUofS4QMuUA3KN513AQAdwP0wTZUjHrHEYrgTsQnQqhoBwKUKLhqinJjVDiOQOlddwNlgC1A0FMQkLyrqVdrHjvwxSHYltQUmZ3dt7QCQowpCCFGoBi9cgqgIHBrSkggZHsM0bfUKJSj1WB4qDCy+uE5jgjx+Y5TfLJIIWLwXBcQANuQgRhLFLfkKJQDGQbDFfMcl8uoQxjPQ1/6KHw4ygn1gWIUhBDwOg4qBRPztkE7pFxI0k+iVDRQsS1UizpvoVJKsb4Fp9OE0+3A8Ttodx20Ou3IOvRd34Pb0TiMeSM4cDhWhO/C6brMOaRFPHieh0bzPfkHjdYZmi36bUK/0TpF0yFtTWPos00RUFweFb0SqAcfIU8dTwx6DsUFOo+tl6/xy4s6NneHbO8eYItsv9jDs+ev8OzlHvN72Nx5zY8ZFZ0D/X2IK3Yd8qtOsC8F/X5R/PrTOSED5phnWBL9HpXcRlLnAZbyshjn4yyq0/V0ACmYvII+9OtKW4Ax8BaiFJqRX8jygK+zAOc9H61GW+j+4Dot0eMMD3wH/W6LNDHwG+h3Guh12PZPoeMDzrC2/W4Tfa5Yj6vjd9voe6wlvtdi/RkGHvNuAwO3iQFXsueyhvV9/z37ZV+6b7+JHsc675yh39UxWo41YH8+ay8HHWj+5YVenHcxxMXluYuLvofLPmN91pCLnvZ9XPR6uOx14LmNaAb+BwAA//88pap5AAAABklEQVQDAA8eTe1j1VrPAAAAAElFTkSuQmCC",
    },
    RKI = {};
  Object.keys(RKS).forEach(function (k) {
    var i = new Image();
    i.src = RKS[k];
    RKI[k] = i;
  });
  var COINSHEET =
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFQAAAAQCAYAAACIoli7AAABiUlEQVR4Xu2YMW7DMAxFqaLNATJ3KNBzuKfoMXOK5gCZOqbIUHTsHmdQQUmUKcsirUJeAj3AiGx8Ut+MbVAykGNnl8yCZg7FrNEid6vnBXA3aW1aT2OiZKlYSYyiJSzNEfRLeTm1+to/rDa/qH8Izp0Ij9uXSY7xDHA57LnJpDA8RtAmMTRHIW8G6beiIr+rk+T/kZtE4dPzALD78JfHN7h9H8X7iDEAqpZwcyCnz1U1inqQvfyX2vyaf6y6Hc9g7XVwY/zFc/cFCOPLYe/O2ROdxAha/nT6GP/Ou/Es75zEj6LlcK8SNfmnOgn+6ZXvNKIXtDG9oI3pBW1ML2hjFguqtUqdMv0J3Yipp7wO1MOVetDYV8beFfvX5X416yt5zMq+0vfHk681rO1DkZr8qv90pRRWRbiERPD85+SWnUX450HTElOMnDvXb0PtJ07yTwU1u1e/Cgrr68jL+y+N55sYWYygjTlwHpoj6LXNEfZHRS9NmR4ENb/qv7iDxFBv+J634woUtx//ADAdfx6pAH9rAAAAAElFTkSuQmCC";
  var GINS = {},
    GL = {
      I: "######|..##..|..##..|..##..|..##..|..##..|######",
      N: "##...##|###..##|####.##|#######|##.####|##..###|##...##",
      S: ".####..|##..##.|##.....|.#####.|.....##|##...##|.#####.",
      E: "#######|##.....|##.....|######.|##.....|##.....|#######",
      R: "######.|##...##|##...##|##..###|#####..|##.###.|##..###",
      T: "######|..##..|..##..|..##..|..##..|..##..|..##..",
      C: "..####.|.##..##|##.....|##.....|##.....|.##..##|..####.",
      O: ".#####.|##...##|##...##|##...##|##...##|##...##|.#####.",
    };
  Object.keys(GL).forEach(function (k) {
    GINS[k] = GL[k].split("|");
  });
  var RKIN = {
      red: [211, 48, 39],
      gold: [237, 147, 15],
      green: [35, 132, 53],
      slate: [60, 64, 76],
    },
    RKOUT = "rgb(27,28,30)",
    RKCREAM = "rgb(252,242,223)";
  var coinEl = document.getElementById("cfcoin"),
    rankEl = document.getElementById("cfrank");
  var FICHA = (
      (location.search.match(/[?&]ficha=([A-Za-z0-9]{4,12})/) || [])[1] || ""
    ).toUpperCase(),
    ranked = false;
  function fichaUsada(f) {
    try {
      return (localStorage.getItem("cf_ficha_used") || "").split(",").indexOf(f) > -1;
    } catch (_) {
      return false;
    }
  }
  function usarFicha(f) {
    try {
      var l = localStorage.getItem("cf_ficha_used") || "";
      localStorage.setItem("cf_ficha_used", l ? l + "," + f : f);
    } catch (_) {}
  }
  function fichaLivre() {
    return !!FICHA && !fichaUsada(FICHA);
  }
  function insTitle(sc) {
    var t = "INSERT COIN",
      cols = [];
    for (var i = 0; i < t.length; i++) cols.push(t[i] === " " ? null : GINS[t[i]]);
    var w = 0;
    cols.forEach(function (g, i) {
      w += (g ? g[0].length : 3) + (i ? 1 : 0);
    });
    var cv = document.createElement("canvas");
    cv.width = w;
    cv.height = 7;
    var c = cv.getContext("2d");
    c.fillStyle = "#000";
    var x = 0;
    cols.forEach(function (g, i) {
      if (i) x++;
      if (!g) {
        x += 3;
        return;
      }
      for (var r = 0; r < 7; r++)
        for (var q = 0; q < g[r].length; q++)
          if (g[r].charAt(q) === "#") c.fillRect(x + q, r, 1, 1);
      x += g[0].length;
    });
    cv.style.cssText =
      "display:block;image-rendering:pixelated;width:" + w * sc + "px;height:" + 7 * sc + "px";
    return cv;
  }
  function ecText(txt, col, sz) {
    var d = document.createElement("div");
    d.className = "cfec";
    d.textContent = txt;
    d.style.color = col;
    d.style.fontSize = sz + "px";
    return d;
  }

  /* ===== ABERTURA 8-BIT (GAME · logo · porquinhos · INSERT COIN → PRESS START) ===== */
  var introEl = document.getElementById("cfintro"),
    INT = {
      on: false,
      ph: 1,
      T0: 0,
      tIns: 0,
      cells: [],
      cm: {},
      grids: null,
      raf: 0,
      cv: null,
      x: null,
      S: 3,
    };
  var LOGOPNG =
    "data:image/png;base64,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";
  var GGL = {
    G: ".#####.|##...##|##.....|##..###|##...##|##...##|.#####.",
    A: "..###..|.##.##.|##...##|#######|##...##|##...##|##...##",
    M: "##...##|###.###|#######|##.#.##|##...##|##...##|##...##",
    E: "#######|##.....|##.....|######.|##.....|##.....|#######",
  };
  var IGL = ["#3dff6b", "#ff2d3d", "#ffffff", "#e23dff", "#19e3ff", "#ffd23d"];
  function gridOf(img, cols) {
    var w = img.naturalWidth || img.width,
      h = img.naturalHeight || img.height;
    if (!w) return null;
    var rows = Math.round((cols * h) / w),
      cv = document.createElement("canvas");
    cv.width = w;
    cv.height = h;
    var c = cv.getContext("2d");
    c.drawImage(img, 0, 0);
    var d = c.getImageData(0, 0, w, h).data,
      out = [];
    for (var j = 0; j < rows; j++) {
      var row = [];
      for (var i = 0; i < cols; i++) {
        var x0 = Math.floor((i * w) / cols),
          x1 = Math.max(x0 + 1, Math.floor(((i + 1) * w) / cols)),
          y0 = Math.floor((j * h) / rows),
          y1 = Math.max(y0 + 1, Math.floor(((j + 1) * h) / rows)),
          px = [],
          tot = 0;
        for (var y = y0; y < y1; y++)
          for (var xx = x0; xx < x1; xx++) {
            tot++;
            var k = (y * w + xx) * 4;
            if (d[k + 3] > 128)
              px.push([
                d[k],
                d[k + 1],
                d[k + 2],
                0.299 * d[k] + 0.587 * d[k + 1] + 0.114 * d[k + 2],
              ]);
          }
        if (px.length / tot < 0.5) {
          row.push(null);
          continue;
        }
        var dk = px.filter(function (p) {
          return p[3] < 80;
        });
        var use = dk.length / px.length >= 0.25 ? dk : px;
        var md = function (n) {
          var a = use
            .map(function (p) {
              return p[n];
            })
            .sort(function (a, b) {
              return a - b;
            });
          return a[a.length >> 1];
        };
        row.push([md(0), md(1), md(2)]);
      }
      out.push(row);
    }
    return out;
  }
  function ic(a, b, t) {
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  }
  function irgb(c, a) {
    return (
      "rgba(" + (c[0] | 0) + "," + (c[1] | 0) + "," + (c[2] | 0) + "," + (a == null ? 1 : a) + ")"
    );
  }
  function ihx(h) {
    return [
      parseInt(h.substr(1, 2), 16),
      parseInt(h.substr(3, 2), 16),
      parseInt(h.substr(5, 2), 16),
    ];
  }
  function introBuild() {
    var S = (INT.S = 3),
      seed = 5,
      R = function () {
        seed = (seed * 16807) % 2147483647;
        return seed / 2147483647;
      };
    INT.cells = [];
    INT.cm = {};
    function build(g, x0, ybase, delay, kind, sz) {
      sz = sz || S;
      var rows = g.length,
        cols = g[0].length,
        y0 = ybase - rows * sz;
      for (var r = 0; r < rows; r++)
        for (var q = 0; q < cols; q++) {
          var h = g[r][q];
          if (!h) continue;
          var edge = [
            [0, -1],
            [0, 1],
            [-1, 0],
            [1, 0],
          ].some(function (d) {
            var rr = r + d[1],
              qq = q + d[0];
            return rr < 0 || rr >= rows || qq < 0 || qq >= cols || !g[rr][qq];
          });
          var dx = (q - cols / 2) / cols,
            dy = (r - rows / 2) / rows,
            c = {
              kind: kind,
              s: sz,
              x: x0 + q * sz,
              y: y0 + r * sz,
              col: h,
              edge: edge,
              t0: delay + Math.sqrt(dx * dx + dy * dy) * 1.7 + R() * 0.35,
              gl: R() * 0.3 + 0.2,
            };
          INT.cells.push(c);
          INT.cm[c.x + "," + c.y] = c;
        }
    }
    var gg = [],
      W4 = "GAME";
    for (var k = 0; k < 4; k++) {
      gg.push(
        GGL[W4[k]].split("|").map(function (l) {
          return l.split("").map(function (ch) {
            return ch === "#" ? [255, 255, 255] : null;
          });
        }),
      );
    }
    for (var k = 0; k < 4; k++)
      build(
        gg[k],
        Math.round((390 - 31 * 2.5) / 2) + k * 20,
        30 + 7 * 2.5,
        0.45 + k * 0.14,
        "G",
        2.5,
      );
    build(INT.grids.L, Math.round((390 - INT.grids.L[0].length * S) / 2), 101, 0.2, "L");
  }
  function introGrids(cb) {
    if (INT.grids) return cb();
    var imgs = [A["azul-pixel"], A["laranja-pixel"]],
      lg = new Image(),
      n = 0;
    function ok() {
      if (++n < 2) return;
      var ga = gridOf(imgs[0], 48),
        gb = gridOf(imgs[1], 48),
        gl = gridOf(lg, 70);
      if (!ga || !gb || !gl) return;
      INT.grids = { A: ga, B: gb, L: gl };
      introBuild();
      cb();
    }
    lg.onload = ok;
    lg.src = LOGOPNG;
    var cs = new Image();
    cs.onload = ok;
    cs.src = COINSHEET;
    INT.coin = cs;
  }
  function showIntro() {
    state = "intro";
    lvlEl.classList.remove("on");
    over.classList.remove("on");
    rankEl.classList.remove("on");
    coinEl.classList.remove("on");
    hidePig(true);
    pig.style.opacity = 0;
    sh.style.display = "none";
    bar.classList.add("picking");
    bar.classList.remove("ended", "gover");
    coins.forEach(function (c) {
      c.el.remove();
    });
    coins = [];
    clearLeaves && clearLeaves();
    if (!INT.cv) {
      var cv = document.createElement("canvas");
      cv.style.cssText = "display:block;width:100%;height:400px";
      introEl.appendChild(cv);
      INT.cv = cv;
      INT.x = cv.getContext("2d");
      window.addEventListener("resize", introSize);
    }
    introSize();
    INT.ph = 1;
    introEl.classList.add("on");
    cityStart();
  }
  /* abertura: cena da cidade a noite; depois a camera sobe pelo ceu e desce a introducao */
  function introGo() {
    if (state !== "intro") return;
    INT.T0 = performance.now();
    introGrids(function () {
      if (state === "intro" && !INT.raf) INT.raf = requestAnimationFrame(introFrame);
    });
  }
  function cityStart() {
    clearTimeout(INT.cT1);
    clearTimeout(INT.cT2);
    clearTimeout(INT.cT3);
    var W = Math.max(300, Math.round(introEl.clientWidth || 390)),
      k = Math.max(Math.min(W / 520, 0.8), W / 736),
      cy = INT.city;
    if (!document.getElementById("cf-cityc")) {
      var sc = document.createElement("style");
      sc.id = "cf-cityc";
      sc.textContent =
        "@keyframes cfcs{0%,100%{opacity:.25}50%{opacity:1}}@keyframes cfnv{from{transform:translateX(var(--a))}to{transform:translateX(var(--b))}}@media (prefers-reduced-motion:reduce){.cfnv{animation:none!important}}";
      document.head.appendChild(sc);
    }
    if (!cy) {
      cy = INT.city = document.createElement("div");
      cy.style.cssText =
        "position:absolute;left:0;top:0;right:0;height:400px;background:#0B0F1C;z-index:3;overflow:hidden";
      introEl.appendChild(cy);
    }
    cy.style.transition = "none";
    cy.style.opacity = "1";
    cy.style.display = "block";
    cy.innerHTML = "";
    var Hs = Math.round(417 * k),
      Hb = Math.max(Hs, 400);
    INT.Hb = Hb;
    var stk = document.createElement("div");
    stk.style.cssText =
      "position:absolute;left:0;right:0;top:0;height:" +
      (400 + Hb) +
      "px;will-change:transform;transform:translateY(-" +
      Hb +
      "px)";
    cy.appendChild(stk);
    INT.stk = stk;
    var sky = document.createElement("div");
    sky.style.cssText =
      "position:absolute;left:0;right:0;top:0;height:400px;background:linear-gradient(#05050f,#0B0F1C)";
    stk.appendChild(sky);
    var sd = 7;
    function R() {
      sd = (sd * 16807) % 2147483647;
      return sd / 2147483647;
    }
    for (var i = 0; i < 150; i++) {
      var d = document.createElement("div"),
        rz = R(),
        sz = rz < 0.68 ? 1 : rz < 0.92 ? 2 : 3;
      d.style.cssText =
        "position:absolute;background:#e8ebff;width:" +
        sz +
        "px;height:" +
        sz +
        "px;left:" +
        Math.round(R() * (W - 4)) +
        "px;top:" +
        Math.round(R() * 400) +
        "px;animation:cfcs " +
        (2.4 + R() * 3.5).toFixed(1) +
        "s ease-in-out " +
        (-R() * 5).toFixed(1) +
        "s infinite";
      sky.appendChild(d);
    }
    var ct = document.createElement("div");
    ct.style.cssText =
      "position:absolute;left:0;right:0;top:398px;height:" +
      (Hb + 2) +
      "px;background:#0B0F1C;overflow:hidden";
    stk.appendChild(ct);
    var strip = Hb - Hs;
    if (strip > 4) {
      var sd2 = 1234;
      var R2 = function () {
        sd2 = (sd2 * 16807) % 2147483647;
        return sd2 / 2147483647;
      };
      for (var i2 = 0, n2 = Math.max(6, Math.round(strip * 0.38)); i2 < n2; i2++) {
        var d2 = document.createElement("div"),
          rz2 = R2(),
          sz2 = rz2 < 0.68 ? 1 : rz2 < 0.92 ? 2 : 3;
        d2.style.cssText =
          "position:absolute;background:#e8ebff;width:" +
          sz2 +
          "px;height:" +
          sz2 +
          "px;left:" +
          Math.round(R2() * (W - 4)) +
          "px;top:" +
          Math.round(R2() * (strip - 6)) +
          "px;animation:cfcs " +
          (2.4 + R2() * 3.5).toFixed(1) +
          "s ease-in-out " +
          (-R2() * 5).toFixed(1) +
          "s infinite";
        ct.appendChild(d2);
      }
    }
    var im = new Image();
    im.alt = "";
    im.draggable = false;
    im.src = "img/cidade-noite.svg?v=14";
    var lf = Math.round(Math.min(0, Math.max(W - 736 * k, W / 2 - 322 * k)));
    im.style.cssText =
      "position:absolute;bottom:0;left:" +
      lf +
      "px;width:" +
      Math.round(736 * k) +
      "px;height:auto;display:block;image-rendering:pixelated;pointer-events:none";
    
    ct.appendChild(im);
    /* gato na muretinha, só silhueta, olhando a cidade (rabo balança) */
    var gt = new Image();
    gt.alt = "";
    gt.draggable = false;
    gt.src = "img/gato.svg?v=6";
    gt.style.cssText =
      "position:absolute;left:" +
      Math.round(Math.max(lf + 56 * k + 10, 54)) +
      "px;top:" +
      Math.round(Hb + 2 - Hs + (321 - 62.7) * k + 3) +
      "px;width:" +
      Math.round(70.3 * k) +
      "px;height:" +
      Math.round(62.7 * k) +
      "px;pointer-events:none";
    ct.appendChild(gt);
    /* lua: mesma posição relativa no celular e no navegador, sempre com o brilho inteiro na tela.
       V0 = topo da área visível (em coordenadas do ct); hzn = linha do horizonte */
    var cell = (37.5 * k) / 13.2,
      iT = Hb + 2 - Hs,
      V0 = Hb - 398,
      hzn = iT + 0.47 * Hs,
      skyV = hzn - V0,
      mw = Math.round(Math.min(70 * cell, (skyV - 14) / 0.68)),
      mx = Math.round(Math.max(mw / 2 + 4, Math.min(W - mw / 2 - 4, lf + 0.344 * 736 * k))),
      my = Math.round(Math.max(V0 + 4 + mw / 2, iT + 0.13 * Hs)),
      hz = Math.round(Hb + 2 - Hs + Hs * 0.46),
      mc = document.createElement("div");
    mc.style.cssText =
      "position:absolute;left:0;right:0;top:0;height:" +
      hz +
      "px;overflow:hidden;pointer-events:none";
    var ml = new Image();
    ml.alt = "";
    ml.draggable = false;
    ml.src = "img/lua-noite.svg";
    ml.style.cssText =
      "position:absolute;width:" +
      mw +
      "px;height:" +
      mw +
      "px;left:" +
      Math.round(mx - mw / 2) +
      "px;top:" +
      Math.round(my - mw / 2) +
      "px;image-rendering:pixelated;pointer-events:none";
    mc.appendChild(ml);
    /* nuvens soltas, na frente da lua, andando devagar para a direita (dão a volta na tela).
       [arquivo, largura, altura (unidades da cidade), x inicial, y, velocidade px/s] */
    var cs = (736 * k) / 1472,
      bw = 310 * cs,
      CN = [
        ["img/nuvem-pixel-1.svg?v=1", 310, 75, mx - bw * 0.9, my + mw * 0.02 - 37 * cs, 10],
        ["img/nuvem-pixel-4.svg?v=1", 96, 53, W * 0.6, V0 + skyV * 0.1, 5],
        ["img/nuvem-pixel-2.svg?v=1", 190, 88, W * 0.66, V0 + skyV * 0.42, 6],
        ["img/nuvem-pixel-3.svg?v=1", 188, 88, W * 0.04, V0 + skyV * 0.66, 4],
      ];
    CN.forEach(function (c) {
      var cw = Math.round(c[1] * cs),
        ch = Math.round(c[2] * cs),
        x0 = Math.round(c[3]),
        y0 = Math.round(Math.min(c[4], hz - ch - 4)),
        dur = (W + cw) / c[5],
        dl = -((x0 + cw) / c[5]),
        nv = new Image();
      nv.alt = "";
      nv.draggable = false;
      nv.src = c[0];
      nv.className = "cfnv";
      nv.style.cssText =
        "position:absolute;left:0;top:" +
        y0 +
        "px;width:" +
        cw +
        "px;height:" +
        ch +
        "px;image-rendering:pixelated;pointer-events:none;will-change:transform;--a:" +
        -cw +
        "px;--b:" +
        W +
        "px;transform:translateX(" +
        x0 +
        "px);animation:cfnv " +
        dur.toFixed(1) +
        "s linear " +
        dl.toFixed(1) +
        "s infinite";
      mc.appendChild(nv);
    });
    ct.appendChild(mc);
    /* estrela cadente em SVG próprio, desenhada por último (na frente da lua e das nuvens, nada a esconde) */
    var sti = new Image();
    sti.alt = "";
    sti.draggable = false;
    /* estrela cadente: desenhada por código a partir de STAR (unidades relativas ao centro da lua; 1 unidade = 0,5*k px).
       ?cfstar=1 abre o painel de ajuste (ver cfStarPanel no fim do arquivo) */
    function starSvg(c) {
      var pad = 30,
        x0 = Math.min(c.sx, c.ex) - pad,
        x1 = Math.max(c.sx, c.ex) + pad,
        y0 = Math.min(c.sy, c.ey) - pad,
        y1 = Math.max(c.sy, c.ey) + pad,
        L = c.loop,
        pc = function (t) {
          return Math.min(100, (t / L) * 100).toFixed(3);
        },
        p0 = c.delay,
        p1 = c.delay + c.pass,
        dx = c.ex - c.sx,
        dy = c.ey - c.sy,
        css =
          "@keyframes h{0%," +
          pc(p0 - 0.05) +
          "%{opacity:0;transform:translate(0px,0px)}" +
          pc(p0) +
          "%{opacity:1;transform:translate(0px,0px)}" +
          pc(p1) +
          "%{opacity:1;transform:translate(" +
          dx +
          "px," +
          dy +
          "px)}" +
          pc(p1 + c.fade * 0.5) +
          "%,100%{opacity:0;transform:translate(" +
          dx +
          "px," +
          dy +
          "px)}}.h{animation:h " +
          L +
          "s linear infinite;opacity:0}.t{opacity:0}",
        dots = "";
      for (var i = 0; i < c.n; i++) {
        var u = (i + 1) / (c.n + 1),
          ts = p0 + c.pass * u,
          sz = c.dot * (i % 3 === 2 ? 1.5 : 1);
        css +=
          "@keyframes d" +
          i +
          "{0%," +
          pc(ts - 0.001) +
          "%{opacity:0}" +
          pc(ts) +
          "%{opacity:.95}" +
          pc(ts + c.fade) +
          "%,100%{opacity:0}}.t" +
          i +
          "{animation:d" +
          i +
          " " +
          L +
          "s linear infinite}";
        dots +=
          '<rect class="t t' +
          i +
          '" x="' +
          (c.sx + dx * u - sz / 2).toFixed(1) +
          '" y="' +
          (c.sy + dy * u - sz / 2).toFixed(1) +
          '" width="' +
          sz.toFixed(1) +
          '" height="' +
          sz.toFixed(1) +
          '" fill="#fff"/>';
      }
      var head =
        '<g transform="translate(' +
        c.sx +
        " " +
        c.sy +
        ') scale(' +
        c.head +
        ')"><g class="h"><circle r="20" fill="url(#g)"/><rect x="-3" y="-3" width="6" height="6" fill="#fff"/><rect x="-1" y="-10" width="2" height="7" fill="#fff"/><rect x="-1" y="3" width="2" height="7" fill="#fff"/><rect x="-10" y="-1" width="7" height="2" fill="#fff"/><rect x="3" y="-1" width="7" height="2" fill="#fff"/><rect x="-6" y="-6" width="2" height="2" fill="#fff" opacity=".8"/><rect x="4" y="-6" width="2" height="2" fill="#fff" opacity=".8"/><rect x="-6" y="4" width="2" height="2" fill="#fff" opacity=".8"/><rect x="4" y="4" width="2" height="2" fill="#fff" opacity=".8"/></g></g>';
      return {
        x0: x0,
        y0: y0,
        w: x1 - x0,
        h: y1 - y0,
        svg:
          '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' +
          [x0, y0, x1 - x0, y1 - y0].join(" ") +
          '" shape-rendering="crispEdges"><defs><radialGradient id="g"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset=".35" stop-color="#DFE4FF" stop-opacity=".35"/><stop offset="1" stop-color="#9AA6FF" stop-opacity="0"/></radialGradient></defs><style>' +
          css +
          "</style>" +
          dots +
          head +
          "</svg>",
      };
    }
    function starApply(c) {
      var o = starSvg(c);
      sti.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(o.svg);
      sti.style.cssText =
        "position:absolute;pointer-events:none;image-rendering:pixelated;left:" +
        Math.round(mx + o.x0 * 0.5 * k) +
        "px;top:" +
        Math.round(my + o.y0 * 0.5 * k) +
        "px;width:" +
        Math.round(o.w * 0.5 * k) +
        "px;height:" +
        Math.round(o.h * 0.5 * k) +
        "px";
    }
    window.__cfStarApply = starApply;
    starApply(window.CF_STAR || STAR_DEF);
    ct.appendChild(sti);
    INT.cityOn = true;
    INT.cT1 = setTimeout(cityPan, 5000);
  }
  function cityPan() {
    if (!INT.cityOn) return;
    INT.cityOn = false;
    clearTimeout(INT.cT1);
    var cy = INT.city,
      stk = INT.stk;
    stk.style.transition = "transform 1.7s cubic-bezier(.45,0,.3,1)";
    void stk.offsetWidth;
    stk.style.transform = "translateY(0)";
    INT.cT2 = setTimeout(introGo, 1150);
    INT.cT3 = setTimeout(function () {
      cy.style.transition = "opacity .6s ease";
      cy.style.opacity = "0";
      INT.cT3 = setTimeout(function () {
        if (!INT.cityOn) {
          cy.style.display = "none";
          cy.innerHTML = "";
        }
      }, 650);
    }, 1400);
  }
  setTimeout(function () {
    var p = new Image();
    p.src = "img/cidade-noite.svg?v=14";
    var p2 = new Image();
    p2.src = "img/lua-noite.svg";
    ["2", "1", "3", "4"].forEach(function (n) {
      new Image().src = "img/nuvem-noite-" + n + ".png";
    });
  }, 2500);
  function introSize() {
    if (!INT.cv) return;
    var dpr = Math.min(3, window.devicePixelRatio || 1),
      W = Math.max(300, Math.round(introEl.clientWidth || 390));
    INT.W = W;
    INT.ox = Math.round((W - 390) / 2);
    INT.cv.width = W * dpr;
    INT.cv.height = 400 * dpr;
    INT.x.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function introClip(now) {
    if (now - (INT.cq || 0) < 110) return;
    INT.cq = now;
    leafClip(introEl);
  }
  function introPig(k) {
    var im = A[k + "-pixel"];
    if (!im || !im.naturalWidth) return null;
    INT.pc = INT.pc || {};
    var dpr = Math.min(3, window.devicePixelRatio || 1),
      w = 133,
      h = Math.round((w * im.naturalHeight) / im.naturalWidth),
      P = 14,
      c = INT.pc[k];
    if (c && c.dpr === dpr) return c;
    var pd = P * dpr,
      iw = Math.round(w * dpr),
      ih = Math.round(h * dpr),
      cv = document.createElement("canvas");
    cv.width = iw + 2 * pd;
    cv.height = ih + 2 * pd;
    var x = cv.getContext("2d");
    x.imageSmoothingQuality = "high";
    x.drawImage(im, pd, pd, iw, ih);
    x.globalCompositeOperation = "destination-out";
    x.fillStyle = "rgba(0,0,0,.42)";
    var st = 3 * dpr,
      lw = Math.max(1, Math.round(dpr * 0.9)),
      off = Math.round(st / 2);
    for (var i = pd + off; i < pd + iw - lw; i += st) x.fillRect(i, pd, lw, ih);
    for (var j = pd + off; j < pd + ih - lw; j += st) x.fillRect(pd, j, iw, lw);
    var e = Math.max(2, Math.round(3 * dpr)),
      er = document.createElement("canvas");
    er.width = cv.width;
    er.height = cv.height;
    var ex = er.getContext("2d");
    ex.drawImage(im, pd, pd, iw, ih);
    [
      [e, 0],
      [-e, 0],
      [0, e],
      [0, -e],
      [e, e],
      [-e, -e],
      [e, -e],
      [-e, e],
    ].forEach(function (d) {
      ex.globalCompositeOperation = "destination-in";
      var t2 = document.createElement("canvas");
      t2.width = cv.width;
      t2.height = cv.height;
      t2.getContext("2d").drawImage(im, pd + d[0], pd + d[1], iw, ih);
      ex.drawImage(t2, 0, 0);
    });
    var W2 = w + 2 * P,
      H2 = h + 2 * P,
      tc = document.createElement("canvas");
    tc.width = W2;
    tc.height = H2;
    var tx = tc.getContext("2d");
    tx.drawImage(im, P, P, w, h);
    var id = tx.getImageData(0, 0, W2, H2).data,
      CS = 3,
      o0 = P - 1.5,
      nx = Math.ceil(W2 / CS) + 1,
      ny = Math.ceil(H2 / CS) + 1,
      al = [],
      co = [];
    for (var cy = 0; cy < ny; cy++)
      for (var cx = 0; cx < nx; cx++) {
        var X0 = Math.round(o0 + cx * CS - CS),
          Y0 = Math.round(o0 + cy * CS - CS),
          sa = 0,
          sr = 0,
          sg = 0,
          sb = 0,
          n = 0;
        for (var yy = 0; yy < CS; yy++)
          for (var xx = 0; xx < CS; xx++) {
            var px = X0 + xx,
              py = Y0 + yy;
            n++;
            if (px < 0 || py < 0 || px >= W2 || py >= H2) continue;
            var q = (py * W2 + px) * 4,
              a2 = id[q + 3];
            sa += a2;
            sr += id[q] * a2;
            sg += id[q + 1] * a2;
            sb += id[q + 2] * a2;
          }
        al[cy * nx + cx] = sa / n / 255;
        co[cy * nx + cx] = sa ? [sr / sa, sg / sa, sb / sa] : [0, 0, 0];
      }
    var ed = [];
    for (var cy2 = 0; cy2 < ny; cy2++)
      for (var cx2 = 0; cx2 < nx; cx2++) {
        var i2 = cy2 * nx + cx2;
        if (al[i2] < 0.5) continue;
        var nb = function (a3, b3) {
          return cx2 + a3 < 0 || cy2 + b3 < 0 || cx2 + a3 >= nx || cy2 + b3 >= ny
            ? 0
            : al[(cy2 + b3) * nx + cx2 + a3];
        };
        var em = nb(-1, 0) < 0.3 || nb(1, 0) < 0.3 || nb(0, -1) < 0.3 || nb(0, 1) < 0.3;
        if (em)
          ed.push({
            x: Math.round(o0 + cx2 * CS - CS),
            y: Math.round(o0 + cy2 * CS - CS),
            c: co[i2],
            bot: nb(0, 1) < 0.3,
          });
      }
    return (INT.pc[k] = { cv: cv, ed: ed, w: w, h: h, P: P, dpr: dpr });
  }
  function introPigs(t) {
    var x = INT.x,
      L = [
        ["azul", 48, 0.9, 0],
        ["laranja", 209, 1.3, 1.6],
      ],
      sw = ((t * 150) % 620) - 100;
    L.forEach(function (d) {
      var c = introPig(d[0]);
      if (!c) return;
      var st = t - d[2];
      if (st < 0) return;
      var p = Math.min(1, st / 0.9),
        by = 252,
        b = 0,
        P = c.P;
      if (t > 3.4) {
        b = Math.sin(t * 5 + d[3]) > 0.55 ? -3 : 0;
      }
      var y = by - c.h + b,
        X = d[1] - P,
        Y = y - P,
        W = c.w + 2 * P,
        H = c.h + 2 * P;
      x.save();
      x.beginPath();
      x.rect(X - 6, Y - 6, W + 12, Math.max(1, (H + 12) * p));
      x.clip();
      if (p < 1) {
        x.globalAlpha = 0.55 + 0.45 * p;
        var jit = ((Math.floor(t * 30) % 3) - 1) * (1 - p) * 4;
        x.drawImage(c.cv, X + jit, Y, W, H);
      } else {
        x.drawImage(c.cv, X, Y, W, H);
        var ed = c.ed;
        x.save();
        x.fillStyle = "rgba(0,0,0,.35)";
        for (var u = 0; u < ed.length; u++) {
          if (ed[u].bot) x.fillRect(X + ed[u].x + 1, Y + ed[u].y + 3, 3, 3);
        }
        x.restore();
        for (var u2 = 0; u2 < ed.length; u2++) {
          var e = ed[u2],
            bo = Math.max(0, 1 - Math.abs(X + e.x + (Y + e.y) * 0.5 - sw) / 55),
            wm = 0.12 + bo * 0.55,
            cc = e.c,
            r = Math.round(cc[0] + (255 - cc[0]) * wm),
            g = Math.round(cc[1] + (255 - cc[1]) * wm),
            bl = Math.round(cc[2] + (255 - cc[2]) * wm),
            ex = X + e.x,
            ey = Y + e.y;
          x.save();
          x.shadowColor =
            "rgba(" +
            Math.round(cc[0]) +
            "," +
            Math.round(cc[1]) +
            "," +
            Math.round(cc[2]) +
            ",.85)";
          x.shadowBlur = 6 + bo * 8;
          x.fillStyle = "rgb(" + r + "," + g + "," + bl + ")";
          x.fillRect(ex, ey, 3, 3);
          x.restore();
          x.fillStyle = "rgba(255,255,255," + (0.14 + bo * 0.5) + ")";
          x.fillRect(ex, ey, 3, 1);
          x.fillRect(ex, ey, 1, 3);
          x.fillStyle = "rgba(0,0,0,.2)";
          x.fillRect(ex, ey + 2, 3, 1);
          x.fillRect(ex + 2, ey, 1, 3);
        }
      }
      x.restore();
      if (p < 1) {
        var ly = Y + (H + 12) * p - 6;
        x.fillStyle = "rgba(120,220,255,.8)";
        x.fillRect(X - 6, ly, W + 12, 2);
      }
    });
  }
  function introStop() {
    clearTimeout(INT.cT1);
    clearTimeout(INT.cT2);
    clearTimeout(INT.cT3);
    INT.cityOn = false;
    if (INT.city) {
      INT.city.style.display = "none";
      INT.city.innerHTML = "";
    }
    introEl.classList.remove("on");
    cancelAnimationFrame(INT.raf);
    INT.raf = 0;
  }
  function introTail(t, now) {
    var x = INT.x,
      blink = Math.floor(t * 2.4) % 2 === 0,
      cs = INT.coin,
      YT = 309;
    if (INT.ph === 1 && t > 3.6) {
      var tx = pxText("INSERT COIN", 1.6, "#ffd54a"),
        w = tx.width,
        cx = Math.round((390 - w) / 2) - 22;
      x.imageSmoothingEnabled = false;
      x.drawImage(cs, (Math.floor(t * 10) % 7) * 12, 0, 12, 16, cx, YT, 15, 20);
      if (blink) {
        x.save();
        x.shadowColor = "#ffd54a";
        x.shadowBlur = 7;
        x.drawImage(tx, cx + 22, YT + 5);
        x.restore();
      }
    } else if (INT.ph === 1.5) {
      var p = Math.min(1, (now - INT.tIns) / 700),
        sc = 1 - p * 0.35,
        yc = YT - 72 + p * 80;
      x.imageSmoothingEnabled = false;
      x.drawImage(
        cs,
        (Math.floor(t * 14) % 7) * 12,
        0,
        12,
        16,
        195 - 18 * sc,
        yc - 24 * sc,
        36 * sc,
        48 * sc,
      );
    } else if (INT.ph === 2 && blink) {
      var tp = pxText("PRESS START", 2, "#3dffb0");
      x.save();
      x.shadowColor = "#3dffb0";
      x.shadowBlur = 8;
      x.drawImage(tp, Math.round((390 - tp.width) / 2), YT + 3);
      x.restore();
    }
  }
  function introGame(t) {
    var x = INT.x,
      gs = 4,
      pos = Math.round((390 - 31 * gs) / 2),
      W = "GAME";
    for (var k = 0; k < 4; k++) {
      var ct = 0.5 + k * 0.14;
      if (t > ct) {
        var g = (t > ct + 0.24 ? GGL[W[k]] : GGL["GAME"[(Math.floor(t * 26) + k * 3) % 4]]).split(
          "|",
        );
        if (t > ct + 0.24) {
          x.shadowColor = "rgba(255,255,255,.5)";
          x.shadowBlur = 7;
        }
        x.fillStyle = t > ct + 0.24 ? "#fff" : "#e23dff";
        for (var r = 0; r < 7; r++)
          for (var q = 0; q < 7; q++)
            if (g[r][q] === "#") x.fillRect(pos + q * gs, 12 + r * gs, gs, gs);
        x.shadowBlur = 0;
      }
      pos += 8 * gs;
    }
  }
  function introFrame(now) {
    INT.raf = 0;
    if (state !== "intro") return;
    var x = INT.x,
      S = INT.S,
      t = (now - INT.T0) / 1000;
    if (INT.ph === 1.5 && now - INT.tIns > 700) INT.ph = 2;
    var W = INT.W || 390,
      ox = INT.ox || 0;
    x.clearRect(0, 0, W, 400);
    x.fillStyle = "#05050f";
    x.fillRect(0, 0, W, 400);
    var g = x.createRadialGradient(W / 2, 143, 10, W / 2, 143, Math.max(300, W * 0.7));
    g.addColorStop(0, "rgba(22,52,125,.6)");
    g.addColorStop(1, "rgba(2,2,12,0)");
    x.fillStyle = g;
    x.fillRect(0, 0, W, 400);
    x.strokeStyle = "rgba(60,120,220,.12)";
    x.lineWidth = 1;
    x.beginPath();
    for (var i = ox % (S * 2); i < W; i += S * 2) {
      x.moveTo(i + 0.5, 0);
      x.lineTo(i + 0.5, 400);
    }
    for (var j = 0; j < 400; j += S * 2) {
      x.moveTo(0, j + 0.5);
      x.lineTo(W, j + 0.5);
    }
    x.stroke();
    x.save();
    x.translate(ox, 0);
    introClip(now);
    var sweep = ((t * 150) % 620) - 100,
      cm = INT.cm;
    function bob(c) {
      if (t < 3.4 || c.kind === "G") return 0;
      if (c.kind === "L") return Math.sin(t * 4 - c.x * 0.045) > 0.8 ? -S : 0;
      var s = Math.sin(t * 5 + (c.kind === "A" ? 0 : 1.6));
      return s > 0.55 ? -S : 0;
    }
    introPigs(t);
    INT.cells.forEach(function (c) {
      if (t - c.t0 < 0) return;
      if (!cm[c.x + "," + (c.y + c.s)]) {
        x.fillStyle = "rgba(2,3,10,.85)";
        x.fillRect(c.x, c.y + c.s + bob(c), c.s, c.s);
      }
    });
    INT.cells.forEach(function (c) {
      var st = t - c.t0,
        yb = bob(c);
      if (st < -0.5) return;
      if (st < 0) {
        x.strokeStyle = irgb(ic(c.col, [90, 140, 255], 0.5), 0.28);
        x.strokeRect(c.x + 0.5, c.y + 0.5 + yb, c.s - 1, c.s - 1);
        return;
      }
      var fin = st > c.gl,
        col = fin ? c.col : ihx(IGL[Math.floor(t * 14 + c.x + c.y) % 6]),
        boost = 0;
      if (fin && c.edge) {
        var d = Math.abs(c.x + c.y * 0.5 - sweep);
        boost = Math.max(0, 1 - d / 55);
        col = ic(col, [255, 255, 255], 0.12 + boost * 0.55);
      }
      x.save();
      if (fin && c.edge) {
        x.shadowColor = irgb(col, 0.85);
        x.shadowBlur = 6 + boost * 8;
      }
      x.fillStyle = irgb(col, 1);
      x.fillRect(c.x, c.y + yb, c.s, c.s);
      x.restore();
      x.fillStyle = "rgba(255,255,255," + (0.14 + boost * 0.5) + ")";
      x.fillRect(c.x, c.y + yb, c.s, 1);
      x.fillRect(c.x, c.y + yb, 1, c.s);
      x.fillStyle = "rgba(0,0,0,.2)";
      x.fillRect(c.x, c.y + yb + c.s - 1, c.s, 1);
      x.fillRect(c.x + c.s - 1, c.y + yb, 1, c.s);
    });
    introTail(t, now);
    x.restore();
    INT.raf = requestAnimationFrame(introFrame);
  }
  introEl.addEventListener("pointerdown", function (e) {
    e.stopPropagation();
  });
  introEl.addEventListener("click", function (e) {
    e.stopPropagation();
    if (INT.cityOn) {
      cityPan();
      return;
    }
    if (state !== "intro" || !INT.grids) return;
    var t = (performance.now() - INT.T0) / 1000;
    if (INT.ph === 1 && t < 3.6) {
      INT.T0 = performance.now() - 3700;
    } else if (INT.ph === 1) {
      INT.ph = 1.5;
      INT.tIns = performance.now();
    } else if (INT.ph === 2) {
      introStop();
      showPick();
    }
  });

  function showCoin() {
    state = "coin";
    lvlEl.classList.remove("on");
    over.classList.remove("on");
    rankEl.classList.remove("on");
    hidePig(true);
    pig.style.opacity = 0;
    sh.style.display = "none";
    bar.classList.add("picking");
    bar.classList.remove("ended", "gover");
    coins.forEach(function (c) {
      c.el.remove();
    });
    coins = [];
    coinEl.innerHTML = "";
    var w = el("div", "cfcnw"),
      cc = el("div", "cfcnc"),
      cn0 = 0;
    w.style.cssText =
      "display:flex;align-items:center;justify-content:center;gap:12px;margin-top:92px;width:100%";
    ((cc.style.cssText = "position:relative;width:24px;height:32px;flex:0 0 24px"),
      (cn = el("div", "cfcn")));
    cn.style.backgroundImage = "url(" + COINSHEET + ")";
    cc.appendChild(cn);
    w.appendChild(cc);
    w.appendChild(insTitle(3));
    w.lastChild.style.margin = "0";
    coinEl.appendChild(w);
    var f = pxText("FICHA " + FICHA, 2, "#102532");
    f.style.margin = "26px auto 0";
    coinEl.appendChild(f);
    var t = pxText("TOQUE PARA INSERIR", 2, "#E02222");
    t.style.margin = "16px auto 0";
    t.className = "cfbl";
    coinEl.appendChild(t);
    coinEl._cc = cc;
    coinEl._t = t;
    coinEl._busy = false;
    setTimeout(function () {
      if (state === "coin") coinEl.classList.add("on");
    }, 350);
  }
  function insertCoin() {
    if (state !== "coin" || coinEl._busy) return;
    coinEl._busy = true;
    usarFicha(FICHA);
    ranked = true;
    var cc = coinEl._cc;
    cc.animate(
      [
        { transform: "translateY(0) scale(1)", opacity: 1 },
        { transform: "translateY(-22px) scale(1.25)", opacity: 1, offset: 0.4 },
        { transform: "translateY(60px) scale(.8)", opacity: 0 },
      ],
      { duration: 650, easing: "ease-in", fill: "forwards" },
    );
    var t = pxText("FICHA INSERIDA!", 2, "#1E8A2E");
    t.style.margin = "16px auto 0";
    coinEl.replaceChild(t, coinEl._t);
    setTimeout(function () {
      if (state !== "coin") return;
      coinEl.classList.remove("on");
      showPick();
    }, 900);
  }
  coinEl.addEventListener("pointerdown", function (e) {
    e.stopPropagation();
  });
  coinEl.addEventListener("click", function (e) {
    e.stopPropagation();
    insertCoin();
  });
  var RIVAIS = [
    ["PAULO", 482],
    ["MARTA", 455],
    ["RUI", 431],
    ["LUCIA", 398],
    ["DUDA", 366],
    ["BETO", 301],
    ["SOL", 254],
    ["TICO", 203],
    ["NINA", 167],
    ["LEO", 120],
    ["CAIO", 112],
    ["JOY", 104],
    ["BIA", 97],
    ["ZE", 88],
    ["LIA", 81],
    ["TON", 74],
    ["MEL", 66],
    ["GIL", 58],
    ["ANA", 49],
    ["DEDE", 41],
    ["PIPO", 33],
    ["TOM", 25],
  ];
  function showRankOld() {
    state = "over";
    hidePig(true);
    lvlEl.classList.remove("on");
    over.classList.remove("on");
    bar.classList.add("ended");
    bar.classList.add("gover");
    var all = RIVAIS.map(function (r) {
      return { n: r[0], s: r[1] };
    });
    all.push({ n: "VOCE", s: score, me: true });
    all.sort(function (a, b) {
      return b.s - a.s || (a.me ? 1 : -1);
    });
    var mr = 0;
    all.forEach(function (r, i) {
      r.p = i + 1;
      if (r.me) mr = i + 1;
    });
    var rows = mr <= 5 ? all.slice(0, 5) : all.slice(0, 4).concat([all[mr - 1]]);
    var cv = document.createElement("canvas");
    cv.className = "cfrk";
    cv.width = 180;
    cv.height = 159;
    var c = cv.getContext("2d");
    c.imageSmoothingEnabled = false;
    function rect(x, y, w, h, col) {
      c.fillStyle = col;
      c.fillRect(x, y, w, h);
    }
    function glyph(t, x, y, col) {
      t = String(t).toUpperCase();
      c.fillStyle = col;
      for (var k = 0; k < t.length; k++) {
        var g = FB[t[k]];
        if (!g) continue;
        for (var r = 0; r < 7; r++)
          for (var q = 0; q < 6; q++)
            if (g[r].charAt(q) === "#") c.fillRect(x + k * 7 + q, y + r, 1, 1);
      }
    }
    function tw(t) {
      return String(t).length * 7 - 1;
    }
    function nine(src, x, y, w, h, cL, cR, cT, cB) {
      var sw = 55,
        sh = 17,
        xs = [0, cL, sw - cR, sw],
        xd = [x, x + cL, x + w - cR, x + w],
        ys = [0, cT, sh - cB, sh],
        yd = [y, y + cT, y + h - cB, y + h];
      for (var j = 0; j < 3; j++)
        for (var i = 0; i < 3; i++) {
          var dw = xd[i + 1] - xd[i],
            dh = yd[j + 1] - yd[j];
          if (dw <= 0 || dh <= 0) continue;
          c.drawImage(
            src,
            xs[i],
            ys[j],
            xs[i + 1] - xs[i],
            ys[j + 1] - ys[j],
            xd[i],
            yd[j],
            dw,
            dh,
          );
        }
    }
    function circ(x, y, w, fill) {
      var S = [
          [3, w - 4],
          [2, 2, w - 3, w - 3],
          [1, 1, w - 2, w - 2],
        ],
        o = RKOUT;
      for (var j = 0; j < 11; j++) {
        var s = j < 3 ? S[j] : j > 7 ? S[10 - j] : [0, 0, w - 1, w - 1];
        if (s.length === 2) rect(x + s[0], y + j, s[1] - s[0] + 1, 1, o);
        else {
          rect(x + s[0], y + j, 1, 1, o);
          rect(x + s[2], y + j, 1, 1, o);
          rect(x + s[0] + 1, y + j, s[2] - s[0] - 1, 1, fill);
        }
      }
      rect(x + 3, y + 2, 3, 1, "rgba(255,255,255,.7)");
      rect(x + 2, y + 3, 1, 2, "rgba(255,255,255,.7)");
    }
    function oct(x, y, w, h, fill) {
      rect(x + 1, y, w - 2, 1, RKOUT);
      rect(x + 1, y + h - 1, w - 2, 1, RKOUT);
      rect(x, y + 1, 1, h - 2, RKOUT);
      rect(x + w - 1, y + 1, 1, h - 2, RKOUT);
      rect(x + 1, y + 1, w - 2, h - 2, fill);
      rect(x + 1, y + 1, 1, 1, RKOUT);
      rect(x + w - 2, y + 1, 1, 1, RKOUT);
      rect(x + 1, y + h - 2, 1, 1, RKOUT);
      rect(x + w - 2, y + h - 2, 1, 1, RKOUT);
    }
    var PX = 7,
      PY = 31,
      PW = 166,
      PH = 120,
      SH = "rgb(167,150,132)";
    rect(PX + 2, PY + 3, PW, PH, SH);
    rect(PX + 3, PY + 2, PW - 2, PH + 1, SH);
    nine(RKI.red, PX, PY, PW, PH, 10, 22, 10, 5);
    glyph("TOP DA SEMANA", PX + 11, PY + 8, RKCREAM);
    var RW = 150,
      RX = PX + 8,
      RY = PY + 19,
      MED = { 1: [255, 198, 36], 2: [200, 206, 218], 3: [217, 138, 74] };
    rows.forEach(function (r, i) {
      var y = RY + i * 19,
        kind = r.me ? "green" : r.p === 1 ? "gold" : "slate",
        m = MED[r.p] || [236, 208, 194];
      nine(RKI[kind], RX, y, RW, 17, 10, 22, 6, 5);
      var ps = String(r.p),
        cw = ps.length > 1 ? 15 : 11;
      circ(RX + 5, y + 3, cw, "rgb(" + m.join(",") + ")");
      glyph(ps, RX + 5 + ((cw - tw(ps)) >> 1), y + 5, RKOUT);
      glyph(r.n, RX + 5 + cw + 5, y + 5, RKCREAM);
      var sc = String(r.s),
        bw = Math.max(24, tw(sc) + 10),
        inn = RKIN[kind];
      oct(RX + RW - bw - 6, y + 4, bw, 9, "rgb(" + inn.join(",") + ")");
      glyph(sc, RX + RW - 6 - bw + ((bw - tw(sc)) >> 1), y + 5, RKCREAM);
    });
    rankEl.innerHTML = "";
    var t = pxTitle("RANKING", 3, GOLD, "#000000", "#000000");
    t.style.cssText =
      "position:absolute;left:50%;top:16px;margin-left:-" +
      Math.round(parseInt(t.style.width) / 2 + 6) +
      "px;image-rendering:pixelated;width:" +
      t.style.width +
      ";height:" +
      t.style.height;
    rankEl.appendChild(cv);
    rankEl.appendChild(t);
    ranked = false;
    rankEl.classList.add("on");
  }
  /* ===== tela de HIGH SCORE (estilo arcade, dentro do quadro vermelho) ===== */
  var HSTOK = 0,
    hsFromPick = false;
  function pigIcon(k, w) {
    var im = A[k + "-pixel"];
    if (!im || !im.naturalWidth) return null;
    var h = Math.round((w * im.naturalHeight) / im.naturalWidth),
      cv = document.createElement("canvas");
    cv.width = w * 3;
    cv.height = h * 3;
    var x = cv.getContext("2d");
    x.imageSmoothingQuality = "high";
    x.drawImage(im, 0, 0, cv.width, cv.height);
    cv.cssW = w;
    cv.cssH = h;
    return cv;
  }
  function ordn(n) {
    var m = n % 100,
      u = n % 10;
    return (
      n + (m >= 11 && m <= 13 ? "TH" : u === 1 ? "ST" : u === 2 ? "ND" : u === 3 ? "RD" : "TH")
    );
  }
  function showRank(fromPick) {
    hsFromPick = fromPick === true;
    state = "over";
    hidePig(true);
    lvlEl.classList.remove("on");
    over.classList.remove("on");
    pickEl.classList.remove("on");
    bar.classList.add("ended");
    bar.classList.add("gover");
    bar.classList.remove("picking");
    var tok = ++HSTOK;
    var skin = pv.getAttribute("data-skin") === "laranja" ? "laranja" : "azul",
      myName = "";
    try {
      myName = (localStorage.getItem("cf_name") || "").slice(0, 3);
    } catch (_) {}
    var mys = hsFromPick ? best : score,
      all = RIVAIS.map(function (r) {
        return { n: r[0].slice(0, 3), s: r[1] };
      });
    all.push({ n: myName, s: mys, me: true });
    all.sort(function (a, b) {
      return b.s - a.s || (a.me ? 1 : -1);
    });
    if (
      hsFromPick ||
      all.findIndex(function (r) {
        return r.me;
      }) > 4 ||
      mys <= 0
    )
      all = all.filter(function (r) {
        return !r.me;
      });
    var mr = 0;
    all.forEach(function (r, i) {
      r.p = i + 1;
      if (r.me) mr = i + 1;
    });
    var SCR = hsFromPick,
      rows = SCR ? all : all.slice(0, 5);
    var PK = { 1: "laranja", 2: "azul", 3: "azul", 4: "laranja", 5: "azul" };
    rankEl.innerHTML = "";
    rankEl.style.cssText =
      "height:390px;box-shadow:0 26px 0 #04050c;background:#04050c repeating-linear-gradient(0deg,rgba(255,255,255,.035) 0 1px,transparent 1px 3px)";
    var rcol = el("div");
    rcol.style.cssText =
      "position:absolute;left:50%;top:0;width:390px;height:100%;margin-left:-195px";
    rankEl.appendChild(rcol);
    /* INSERT COIN igual ao da abertura (moeda girando + texto amarelo) */
    var ins = pxText("INSERT COIN", 1.6, "#ffd54a"),
      ww = ins.width + 22,
      wrap = el("div");
    wrap.style.cssText =
      "position:absolute;left:50%;top:22px;width:" +
      ww +
      "px;margin-left:-" +
      Math.round(ww / 2) +
      "px;height:24px";
    var coinC = document.createElement("canvas");
    coinC.width = 15 * 3;
    coinC.height = 20 * 3;
    coinC.style.cssText = "position:absolute;left:0;top:2px;width:15px;height:20px";
    ins.style.cssText +=
      ";position:absolute;left:22px;top:6px;filter:drop-shadow(0 0 5px rgba(255,213,74,.55))";
    ins.className = "cfbl";
    wrap.appendChild(coinC);
    wrap.appendChild(ins);
    rcol.appendChild(wrap);
    var cx2 = coinC.getContext("2d"),
      csI = new Image();
    csI.src = COINSHEET;
    /* quadro: painel vermelho + barras + tabela */
    var CW = 390,
      PX = 58,
      PY = 56,
      PW = 290,
      BX = 14,
      BW = 262,
      BH = 23,
      ST = 25,
      RY = 34,
      PH = RY + 5 * ST + 8,
      U = 4,
      D = 3;
    var pc = document.createElement("canvas");
    pc.width = CW * D;
    pc.height = (PY + PH + 6) * D;
    pc.style.cssText =
      "position:absolute;left:0;top:0;width:" +
      CW +
      "px;height:" +
      (PY + PH + 6) +
      "px;pointer-events:none";
    var c = pc.getContext("2d");
    c.imageSmoothingEnabled = false;
    function nine(src, x, y, w, h, cL, cR, cT, cB, k) {
      var sw = 55,
        sh = 17,
        xs = [0, cL, sw - cR, sw],
        ys = [0, cT, sh - cB, sh],
        xd = [x, x + cL * k, x + w - cR * k, x + w],
        yd = [y, y + cT * k, y + h - cB * k, y + h];
      for (var j = 0; j < 3; j++)
        for (var i = 0; i < 3; i++) {
          var dw = xd[i + 1] - xd[i],
            dh = yd[j + 1] - yd[j];
          if (dw <= 0 || dh <= 0) continue;
          c.drawImage(
            src,
            xs[i],
            ys[j],
            xs[i + 1] - xs[i],
            ys[j + 1] - ys[j],
            xd[i],
            yd[j],
            dw,
            dh,
          );
        }
    }
    var OFY = 0,
      tcache = {};
    function txt(t, xCss, yCss, col) {
      var k = t + "|" + col,
        g = tcache[k] || (tcache[k] = pxArc(t, U, col));
      c.drawImage(g, Math.round(xCss * D), Math.round((yCss - OFY) * D - 8));
    } /* glifo ocupa linhas 2..8 */
    var COLX = { pig: -22, rank: 27, score: 96, name: 196 };
    var hy = PY + 17;
    txt("RANK", PX + BX + COLX.rank, hy, "#FF5FA8");
    txt("SCORE", PX + BX + COLX.score, hy, "#FF5FA8");
    txt("NAME", PX + BX + COLX.name, hy, "#FF5FA8");
    var mine = null,
      pigs = {},
      LT = PY + RY - 3,
      VH = 5 * ST + 5,
      N = rows.length,
      pcx = c;
    var lc = document.createElement("canvas");
    lc.width = CW * D;
    lc.height = VH * D;
    lc.style.cssText =
      "position:absolute;left:0;top:" +
      LT +
      "px;width:" +
      CW +
      "px;height:" +
      VH +
      "px;pointer-events:none";
    var lcx = lc.getContext("2d");
    lcx.imageSmoothingEnabled = false;
    var RED = "#FF4B4B";
    rows.forEach(function (r, i) {
      if (r.me) {
        var y = PY + RY + i * ST;
        mine = { y: y + (BH - 9.33) / 2, x: PX + BX + COLX.name, r: r, bx: PX + BX, by: y };
      }
    });
    function drawRows(sc, hl) {
      c = lcx;
      OFY = LT;
      c.clearRect(0, 0, CW * D, VH * D);
      var k0 = Math.max(0, Math.min(N - 1, Math.round(hl))),
        HK = SCR ? (k0 === N - 1 ? "red" : ["gold", "green", "blue"][k0 % 3]) : "gold",
        HTX = HK === "gold" ? RKOUT : RKCREAM;
      nine(
        RKI[HK],
        (PX + BX + COLX.score - 10) * D,
        (PY + RY + hl * ST - sc - 2 - LT) * D,
        (COLX.name + 46 - COLX.score + 10) * D,
        (BH + 4) * D,
        10,
        22,
        6,
        5,
        4,
      );
      rows.forEach(function (r, i) {
        var y = PY + RY + i * ST - sc,
          ty = y + (BH - 9.33) / 2;
        if (y > LT + VH || y + BH < LT) return;
        var dk = Math.abs(i - hl) < 0.5,
          last = SCR && i === N - 1,
          pk = r.me ? skin : PK[i + 1] || (i % 2 ? "azul" : "laranja");
        var pi = pigs[pk] || (pigs[pk] = pigIcon(pk, 22));
        if (pi)
          c.drawImage(
            pi,
            (PX + BX + COLX.pig) * D,
            (y + BH / 2 - pi.cssH / 2 - OFY) * D,
            pi.cssW * D,
            pi.cssH * D,
          );
        var base = last ? RED : r.me ? "#FFE600" : r.p <= 3 ? "#35E0FF" : "#FFFFFF",
          tc = dk ? HTX : base;
        txt(ordn(r.p), PX + BX + COLX.rank, ty, r.p === 1 ? "#FFC624" : base);
        var sc2 = String(r.s);
        while (sc2.length < 6) sc2 = "0" + sc2;
        txt(sc2, PX + BX + COLX.score, ty, tc);
        if (!r.me) txt(r.n, PX + BX + COLX.name, ty, tc);
      });
      if (SCR && N > 5) {
        var bx = PX + PW - 12,
          th = VH - 4,
          tb = Math.max(18, Math.round((th * 5) / N)),
          ty2 = 2 + Math.round((th - tb) * (sc / ((N - 5) * ST)));
        c.fillStyle = "#2a3a7a";
        c.fillRect(bx * D, 2 * D, 6 * D, th * D);
        c.fillStyle = "#0b1030";
        c.fillRect((bx + 1) * D, 3 * D, 4 * D, (th - 2) * D);
        c.fillStyle = "#FF5FA8";
        c.fillRect((bx + 1) * D, ty2 * D + D, 4 * D, (tb - 2) * D);
        c.fillStyle = "#FFFFFF";
        c.fillRect((bx + 1) * D, ty2 * D + D, 4 * D, D);
      }
      c = pcx;
      OFY = 0;
    }
    drawRows(0, 0);
    var HS = { a: 0, b: 0, t0: 0, dur: 0, mv: false, wait: 0 },
      hlv = 0;
    function stepHL(now) {
      if (!HS.wait) HS.wait = now + 1100;
      if (!HS.mv && now >= HS.wait) {
        HS.a = HS.b;
        HS.b = HS.b + 1 >= N ? 0 : HS.b + 1;
        HS.dur = HS.b === 0 ? 1100 : 380;
        HS.t0 = now;
        HS.mv = true;
      }
      if (HS.mv) {
        var u = Math.min(1, (now - HS.t0) / HS.dur);
        hlv = HS.a + (HS.b - HS.a) * u * u * (3 - 2 * u);
        if (u >= 1) {
          HS.mv = false;
          hlv = HS.b;
          HS.wait = now + (HS.b === 0 ? 1600 : 1000);
        }
      }
      drawRows(Math.max(0, Math.min(N - 5, hlv - 2)) * ST, hlv);
    }
    rcol.appendChild(pc);
    rcol.appendChild(lc);
    function nameCv(nm) {
      var cv = document.createElement("canvas");
      cv.width = (3 * 8 - 1) * U;
      cv.height = 9 * U;
      var x = cv.getContext("2d");
      if (nm) x.drawImage(pxArc(nm, U, "#FFFFFF"), 0, 0);
      x.fillStyle = "#FFFFFF";
      for (var i = nm.length; i < 3; i++) x.fillRect(i * 8 * U, 8 + 7 * U - U, 6 * U, U);
      cv.style.cssText =
        "position:absolute;left:" +
        mine.x +
        "px;top:" +
        (mine.y - 8 / D) +
        "px;width:" +
        cv.width / D +
        "px;height:" +
        cv.height / D +
        "px;animation:cfblk 1s steps(2,jump-none) infinite";
      return cv;
    }
    /* rodape pequeno */
    var fy = PY + PH + 44;
    function foot(t, css, col, u) {
      var g = pxArc(t, u, col);
      g.style.cssText +=
        ";position:absolute;top:" +
        (fy + 79) +
        "px;" +
        css +
        ";width:" +
        g.width / D +
        "px;height:" +
        g.height / D +
        "px";
      rcol.appendChild(g);
      return g;
    }
    var fA = foot("COMPARA", "left:50px", "#FFFFFF", D),
      fB = foot("CREDIT 0", "right:50px", "#FFFFFF", D),
      MIDX = Math.round((52 + fA.width / D + 390 - 52 - fB.width / D) / 2);
    var hintTxt = hsFromPick ? "VOLTAR" : "NOVO RECORDE! ESCREVA SEU NOME",
      hint = pxArc(hintTxt, D, hsFromPick ? "#FFE600" : "#8FA3C8");
    hint.style.cssText +=
      ";position:absolute;left:" +
      (hsFromPick ? MIDX : 195) +
      "px;top:" +
      (fy + 40) +
      "px;transform:translateX(-50%);width:" +
      hint.width / D +
      "px;height:" +
      hint.height / D +
      "px;opacity:.9";
    if (hsFromPick || mine) rcol.appendChild(hint);
    if (hsFromPick) {
      var bk = el("div");
      bk.style.cssText =
        "position:absolute;left:" +
        MIDX +
        "px;top:" +
        (fy + 30) +
        "px;width:140px;height:34px;margin-left:-70px;cursor:pointer;z-index:4";
      bk.addEventListener("pointerdown", function (e) {
        e.stopPropagation();
      });
      bk.addEventListener("click", function (e) {
        e.stopPropagation();
        HSTOK++;
        rankEl.classList.remove("on");
        state = "pick";
        bar.classList.add("picking");
        bar.classList.remove("ended", "gover");
        showPick();
      });
      rcol.appendChild(bk);
    }
    var inp = null;
    if (mine) {
      var nc = nameCv(mine.r.n);
      rcol.appendChild(nc);
      mine.cv = nc;
      inp = document.createElement("input");
      inp.type = "text";
      inp.maxLength = 3;
      inp.autocapitalize = "characters";
      inp.setAttribute("autocomplete", "off");
      inp.setAttribute("spellcheck", "false");
      inp.value = mine.r.n;
      inp.style.cssText =
        "position:absolute;left:" +
        mine.bx +
        "px;top:" +
        mine.by +
        "px;width:" +
        BW +
        "px;height:" +
        BH +
        "px;opacity:0;font-size:16px;border:0;padding:0;z-index:3";
      rcol.appendChild(inp);
      inp.addEventListener("input", function () {
        var v = inp.value
          .toUpperCase()
          .replace(/[^A-Z0-9]/g, "")
          .slice(0, 3);
        inp.value = v;
        try {
          localStorage.setItem("cf_name", v);
        } catch (_) {}
        enviarNome(v);
        var n2 = nameCv(v);
        rcol.replaceChild(n2, mine.cv);
        mine.cv = n2;
      });
      inp.addEventListener("keydown", function (e) {
        if (e.key === "Enter") inp.blur();
      });
      inp.addEventListener("pointerdown", function (e) {
        e.stopPropagation();
      });
      inp.addEventListener("click", function (e) {
        e.stopPropagation();
      });
    }
    /* porquinhos pulando um por cima do outro */
    var LW = Math.max(390, rankEl.clientWidth || 390),
      LH = 110,
      GY = 100,
      lane = document.createElement("canvas");
    lane.width = LW * 3;
    lane.height = LH * 3;
    lane.style.cssText =
      "position:absolute;left:0;top:" +
      (PY + PH - 19 - 28 + 10) +
      "px;width:" +
      LW +
      "px;height:" +
      LH +
      "px;pointer-events:none";
    rankEl.insertBefore(lane, rcol);
    var lx = lane.getContext("2d"),
      PA = pigIcon("azul", 44),
      PO = pigIcon("laranja", 44),
      T0 = performance.now(),
      G = 54,
      JD = 0.7,
      SPAN = LW + 120;
    function ez(f) {
      return f * f * (3 - 2 * f);
    }
    (function frame(now) {
      if (tok !== HSTOK || state !== "over" || (!rankEl.classList.contains("on") && now - T0 > 600))
        return;
      if (csI.complete && csI.naturalWidth) {
        cx2.setTransform(3, 0, 0, 3, 0, 0);
        cx2.clearRect(0, 0, 15, 20);
        cx2.imageSmoothingEnabled = false;
        cx2.drawImage(
          csI,
          (Math.floor(((now - T0) / 1000) * 10) % 7) * 12,
          0,
          12,
          16,
          0,
          0,
          15,
          20,
        );
      }
      if (SCR) stepHL(now);
      var TN = 1.5,
        Tt = (now - T0) / 1000 / TN,
        k = Math.floor(Tt),
        tt = (Tt - k) * TN,
        cA = Math.ceil(k / 2),
        cB = Math.floor(k / 2),
        xA = 2 * G * cA,
        xB = G + 2 * G * cB,
        mx = 0,
        my = 0,
        msx = 1,
        msy = 1,
        mr = 0;
      function sm(u) {
        u = Math.max(0, Math.min(1, u));
        return u * u * (3 - 2 * u);
      }
      /* turno: agacha, pulinho pra frente, agacha mais fundo, pulao por cima do outro, aterrissa */
      if (tt < 0.16) {
        var e = sm(tt / 0.16);
        msx = 1 + 0.12 * e;
        msy = 1 - 0.2 * e;
      } else if (tt < 0.46) {
        var u = (tt - 0.16) / 0.3,
          sn = Math.sin(Math.PI * u);
        mx = 8 * sm(u);
        my = 9 * sn;
        msy = 1 + 0.09 * sn;
        msx = 1 - 0.05 * sn;
      } else if (tt < 0.6) {
        var e = 1 - (tt - 0.46) / 0.14;
        mx = 8;
        msx = 1 + 0.14 * e;
        msy = 1 - 0.16 * e;
      } else if (tt < 0.78) {
        var e = sm((tt - 0.6) / 0.18);
        mx = 8;
        msx = 1 + 0.17 * e;
        msy = 1 - 0.27 * e;
      } else if (tt < 1.32) {
        var u = (tt - 0.78) / 0.54,
          sn = Math.sin(Math.PI * u);
        mx = 8 + (2 * G - 8) * u;
        my = 52 * 4 * u * (1 - u);
        msy = 1 + 0.13 * sn;
        msx = 1 - 0.07 * sn;
        mr = -0.2 * Math.sin(2 * Math.PI * u);
      } else {
        var e = 1 - (tt - 1.32) / 0.18;
        mx = 2 * G;
        msx = 1 + 0.22 * e * Math.cos((1 - e) * 2);
        msy = 1 - 0.26 * e * Math.cos((1 - e) * 2);
      }
      lx.setTransform(3, 0, 0, 3, 0, 0);
      lx.clearRect(0, 0, LW, LH);
      function drw(p, x, y, sx, sy, rot) {
        var px = ((((x + 30) % SPAN) + SPAN) % SPAN) - 45;
        lx.fillStyle = "rgba(255,255,255,.12)";
        var sf = Math.max(0.35, 1 - y / 70);
        lx.beginPath();
        lx.ellipse(px + p.cssW / 2, GY + 1, p.cssW * 0.42 * sf, 2.5 * sf, 0, 0, 7);
        lx.fill();
        lx.save();
        lx.translate(px + p.cssW / 2, GY - y);
        lx.rotate(rot);
        lx.scale(sx, sy);
        lx.drawImage(p, -p.cssW / 2, -p.cssH, p.cssW, p.cssH);
        lx.restore();
      }
      if (!PA || !PO) return;
      if (k % 2 === 0) {
        drw(PO, xB, 0, 1, 1, 0);
        drw(PA, xA + mx, my, msx, msy, mr);
      } else {
        drw(PA, xA, 0, 1, 1, 0);
        drw(PO, xB + mx, my, msx, msy, mr);
      }
      requestAnimationFrame(frame);
    })(T0);
    ranked = false;
    rankEl.classList.add("on");
    setTimeout(function () {
      if (inp && tok === HSTOK && state === "over" && !hsFromPick && !mine.r.n) {
        try {
          inp.focus();
        } catch (_) {}
      }
    }, 400);
  }

  function fillPanel(p, o) {
    p.innerHTML = "";
    var rs = o.over ? 2 : 1.6,
      rc;
    if (o.nr) rc = pxText("NOVO RECORDE!", rs, o.over ? "#FFE600" : "#E02222");
    else {
      /* recorde: só a coroa + o número (sem a palavra RECORDE) */
      var cr = document.createElement("img");
      cr.src = "img/coroa.svg?v=1";
      cr.alt = "";
      cr.draggable = false;
      cr.style.cssText =
        "display:block;flex:none;height:" +
        (o.over ? Math.round(rs * 14) : 25) +
        "px;width:auto;image-rendering:pixelated";
      rc = el("div");
      rc.style.cssText =
        "display:flex;align-items:center;justify-content:center;gap:8px;height:" + 7 * rs + "px";
      rc.appendChild(cr);
      var nb = o.over ? pxText(best, rs, "#BFD2FF") : pxText(best, 14.5 / 7, "#102532", 0, 1);
      nb.style.margin = "0";
      if (!o.over) nb.style.cssText += ";position:relative;top:-1px";
      rc.appendChild(nb);
    }
    if (o.over) {
    } else {
      if (o.nr) {
        rc.style.margin = "0 auto 6px";
        rc.style.position = "relative";
        rc.style.top = "10px";
      } else {
        /* coroa + recorde no canto superior esquerdo (onde ficava o botão de play) */
        rc.style.cssText +=
          ";position:absolute;left:14px;top:2px;margin:0;justify-content:flex-start;align-items:flex-end;height:auto;z-index:9";
      }
      p.appendChild(rc);
    }
    p.appendChild(starsRow(o.n, o.small, o.anim));
    var sr = scoreRow(o.chest ? 0 : null),
      cw = null;
    if (o.chest || o.over) {
      cw = el("div");
      cw.style.cssText = "position:relative;width:250px;margin:-27px auto 40px";
      sr.style.margin = "0";
      sr.classList.add("ch");
      sr.style.position = "relative";
      sr.style.zIndex = 1;
      cw.appendChild(sr);
      p.appendChild(cw);
    } else p.appendChild(scoreRow());
    var go = null;
    if (o.over) {
      rc.style.cssText +=
        ";position:absolute;left:50%;top:67px;transform:translateX(-50%);z-index:3";
      sr.appendChild(rc);
      cw.style.marginBottom = "0";
    }
    var row = el("div");
    o.b.forEach(function (x) {
      row.appendChild(btn(x[0], x[1], x[2]));
    });
    p.appendChild(row);
    if (cw && o.chest) levelChest(p, cw, sr, [rc, row]);
  }
  var AF = {
    A: ["..###..", ".##.##.", "##...##", "##...##", "#######", "##...##", "##...##"],
    B: ["######.", "##...##", "##...##", "######.", "##...##", "##...##", "######."],
    C: ["..####.", ".##..##", "##.....", "##.....", "##.....", ".##..##", "..####."],
    D: ["#####..", "##..##.", "##...##", "##...##", "##...##", "##..##.", "#####.."],
    E: ["#######", "##.....", "##.....", "######.", "##.....", "##.....", "#######"],
    F: ["#######", "##.....", "##.....", "######.", "##.....", "##.....", "##....."],
    G: ["..#####", ".##....", "##.....", "##..###", "##...##", ".##..##", "..#####"],
    H: ["##...##", "##...##", "##...##", "#######", "##...##", "##...##", "##...##"],
    I: ["#######", "..###..", "..###..", "..###..", "..###..", "..###..", "#######"],
    J: [".....##", ".....##", ".....##", ".....##", "##...##", "##...##", ".#####."],
    K: ["##...##", "##..##.", "##.##..", "####...", "#####..", "##.###.", "##..###"],
    L: ["##.....", "##.....", "##.....", "##.....", "##.....", "##.....", "#######"],
    M: ["##...##", "###.###", "#######", "#######", "##.#.##", "##...##", "##...##"],
    N: ["##...##", "###..##", "####.##", "#######", "##.####", "##..###", "##...##"],
    O: [".#####.", "##...##", "##...##", "##...##", "##...##", "##...##", ".#####."],
    P: ["######.", "##...##", "##...##", "##...##", "######.", "##.....", "##....."],
    Q: [".#####.", "##...##", "##...##", "##...##", "##.####", "##..##.", ".####.#"],
    R: ["######.", "##...##", "##...##", "##..###", "#####..", "##.###.", "##..###"],
    S: [".####..", "##..##.", "##.....", ".#####.", ".....##", "##...##", ".#####."],
    T: ["#######", "..###..", "..###..", "..###..", "..###..", "..###..", "..###.."],
    U: ["##...##", "##...##", "##...##", "##...##", "##...##", "##...##", ".#####."],
    V: ["##...##", "##...##", "##...##", "###.###", ".#####.", "..###..", "...#..."],
    W: ["##...##", "##...##", "##...##", "##.#.##", "#######", "###.###", "##...##"],
    X: ["##...##", "###.###", ".#####.", "..###..", ".#####.", "###.###", "##...##"],
    Y: ["##...##", "##...##", "##...##", ".#####.", "..###..", "..###..", "..###.."],
    Z: ["#######", "....###", "...###.", "..###..", ".###...", "###....", "#######"],
    "?": [".#####.", "##...##", ".....##", "...###.", "..##...", ".......", "..##..."],
    "!": ["..###..", "..###..", "..###..", "..###..", "..###..", ".......", "..###.."],
    ">": ["#......", "###....", "#####..", "#######", "#####..", "###....", "#......"],
    0: [".#####.", "##..###", "##.####", "###.###", "####.##", "###..##", ".#####."],
    1: ["..###..", ".####..", "..###..", "..###..", "..###..", "..###..", "#######"],
    2: [".#####.", "##...##", ".....##", "...###.", "..###..", ".###...", "#######"],
    3: ["######.", ".....##", ".....##", "..####.", ".....##", ".....##", "######."],
    4: ["##...##", "##...##", "##...##", "#######", ".....##", ".....##", ".....##"],
    5: ["#######", "##.....", "######.", ".....##", ".....##", "##...##", ".#####."],
    6: [".#####.", "##.....", "######.", "##...##", "##...##", "##...##", ".#####."],
    7: ["#######", ".....##", "....##.", "...##..", "..##...", "..##...", "..##..."],
    8: [".#####.", "##...##", "##...##", ".#####.", "##...##", "##...##", ".#####."],
    9: [".#####.", "##...##", "##...##", ".######", ".....##", ".....##", ".#####."],
  };
  function pxArc(t, s, col) {
    t = String(t).toUpperCase();
    var n = t.length,
      cv = document.createElement("canvas");
    cv.width = (n * 8 - 1) * s;
    cv.height = 9 * s;
    var c = cv.getContext("2d");
    c.fillStyle = col;
    for (var i = 0; i < n; i++) {
      var ch = t[i],
        tl = false;
      if (ch === "Ã") {
        ch = "A";
        tl = true;
      }
      var g = AF[ch];
      if (tl) {
        [
          [1, 0],
          [2, 0],
          [4, 0],
          [0, 1],
          [3, 1],
          [4, 1],
        ].forEach(function (q) {
          c.fillRect((i * 8 + 1 + q[0]) * s, q[1] * s, s, s);
        });
      }
      if (!g) continue;
      for (var r = 0; r < 7; r++)
        for (var q = 0; q < 7; q++)
          if (g[r].charAt(q) === "#") c.fillRect((i * 8 + q) * s, (r + 2) * s, s, s);
    }
    cv.style.cssText =
      "display:block;image-rendering:pixelated;width:" + cv.width + "px;height:" + cv.height + "px";
    return cv;
  }

  /* botao RANKING (pequeno) na escolha dos porquinhos */
  (function () {
    var b = el("div");
    b.id = "cfrkbtn";
    var t = pxArc("RANKING", 1, "#FFE600"),
      cw = t.width + 20,
      ch = t.height + 9,
      g = document.createElement("canvas");
    g.width = cw * 3;
    g.height = ch * 3;
    g.style.cssText = "display:block;width:" + cw + "px;height:" + ch + "px";
    var x = g.getContext("2d");
    x.imageSmoothingEnabled = false;
    x.fillStyle = "#FFE600";
    x.fillRect(3, g.height - 3, g.width - 6, 3);
    x.drawImage(
      t,
      Math.round((g.width - t.width * 3) / 2),
      Math.round((g.height - t.height * 3) / 2) - 3,
      t.width * 3,
      t.height * 3,
    );
    b.appendChild(g);
    b.style.cssText =
      "position:absolute;left:50%;top:-20px;margin-left:-" +
      Math.round(cw / 2) +
      "px;cursor:pointer;z-index:2";
    b.addEventListener("pointerdown", function (e) {
      e.stopPropagation();
    });
    b.addEventListener("click", function (e) {
      e.stopPropagation();
      pickEl.classList.remove("on");
      showRank(true);
    });
    pickEl.appendChild(b);
  })();
  var titEl = document.createElement("div");
  titEl.id = "cftit";
  introEl.parentNode.appendChild(titEl);
  var titTok = 0;
  /* assinatura da abertura: (c) 2026 COMPARA */
  (function () {
    var UY = 3,
      UC = 3,
      GAPC = 4,
      PAD = 6,
      CP = [
        "..#####..",
        ".#.....#.",
        "#..###..#",
        "#.#.....#",
        "#.#.....#",
        "#.#.....#",
        "#..###..#",
        ".#.....#.",
        "..#####..",
      ];
    function glyphs(c, t, x0, cw, ch, ex, y0, gap) {
      var x = x0;
      for (var i = 0; i < t.length; i++) {
        var g = AF[t[i]];
        if (g)
          for (var r = 0; r < 7; r++)
            for (var k = 0; k < 7; k++)
              if (g[r][k] === "#") c.fillRect(x + k * cw, y0 + r * ch, cw + ex, ch);
        x += 8 * cw + (gap || 0);
      }
      return x;
    }
    var Ht = 9 * UY + 2,
      Wt = 9 * UY + UY * 3 + 4 * 8 * UY + UY * 9 + 7 * (8 * 4 + GAPC),
      WtO = 330 /* tamanho antigo: a escala não muda */,
      OWo = WtO + PAD * 2,
      OHo = 7 * UC + 2 + PAD * 2,
      T = document.createElement("canvas");
    T.width = Wt + PAD * 2;
    T.height = Ht + PAD * 2;
    var c = T.getContext("2d");
    c.fillStyle = "#fff";
    var cy = PAD + Ht / 2;
    for (var r = 0; r < 9; r++)
      for (var k = 0; k < 9; k++)
        if (CP[r][k] === "#") c.fillRect(PAD + k * UY, Math.round(cy - 4.5 * UY) + r * UY, UY, UY);
    var x = PAD + 9 * UY + UY * 3;
    x = glyphs(c, "2026", x, UY, UY, 0, Math.round(cy - 3.5 * UY));
    x += UY * 9;
    glyphs(c, "COMPARA", x, 4, UC, 1, Math.round(cy - 3.5 * UC), GAPC);
    var D = document.createElement("canvas");
    D.width = T.width;
    D.height = T.height;
    var d = D.getContext("2d");
    d.drawImage(T, 0, 0);
    d.globalCompositeOperation = "source-in";
    d.fillStyle = "#020a24";
    d.fillRect(0, 0, D.width, D.height);
    var O = document.createElement("canvas");
    O.width = T.width;
    O.height = T.height;
    var o = O.getContext("2d");
    for (var a = -3; a <= 3; a += 3)
      for (var b = -3; b <= 3; b += 3) if (a || b) o.drawImage(D, a, b);
    o.drawImage(D, 0, 3);
    o.drawImage(T, 0, 0);
    var tw0 = pxText("INSERT COIN", 1.6, "#ffd54a").width,
      sc0 = tw0 / (WtO / 3),
      tl = Math.round((390 - tw0) / 2),
      W0 = (OWo / 3) * sc0,
      cen = tl - 2 * sc0 + W0 / 2,
      sc = (sc0 * (W0 - 6)) / W0,
      TOP = 339 + 18 + (OHo / 2 / 3) * sc - (O.height / 2 / 3) * sc,
      W2 = (O.width / 3) * sc;
    O.id = "cfsign";
    O.style.cssText =
      "position:absolute;left:50%;margin-left:" +
      (cen - W2 / 2 - 195) +
      "px;top:" +
      TOP +
      "px;width:" +
      W2 +
      "px;height:" +
      (O.height / 3) * sc +
      "px;pointer-events:none;image-rendering:pixelated;opacity:.95;z-index:2";
    introEl.appendChild(O);
  })();

  function titHide() {
    titTok++;
    titEl.classList.remove("on");
  }
  /* TELA DO NOME: bateu o top 10 -> escolhe 3 letras com as setas (estilo arcade) */
  function pedirNome(pos, done) {
    var k = ++titTok,
      L = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789",
      n0 = "";
    try {
      n0 = (localStorage.getItem("cf_name") || "")
        .toUpperCase()
        .replace(/[^A-Z0-9]/g, "")
        .slice(0, 3);
    } catch (_) {}
    while (n0.length < 3) n0 += "A";
    var ix = n0.split("").map(function (c) {
        return Math.max(0, L.indexOf(c));
      }),
      cols = [],
      fim = false;
    titEl.innerHTML = "";
    function ab(e, x, y) {
      e.style.cssText += ";position:absolute;left:" + x + "px;top:" + y + "px;transform:translate(-50%,-50%);margin:0";
      titEl.appendChild(e);
      return e;
    }
    function seta(up) {
      var rows = ["...#...", "..###..", ".#####.", "#######"],
        S = 5,
        cv = document.createElement("canvas");
      cv.width = 7 * S;
      cv.height = 4 * S;
      var c = cv.getContext("2d");
      c.fillStyle = "#FFE600";
      for (var r = 0; r < 4; r++)
        for (var q = 0; q < 7; q++)
          if (rows[up ? r : 3 - r].charAt(q) === "#") c.fillRect(q * S, r * S, S, S);
      cv.style.cssText = "display:block;image-rendering:pixelated;width:" + 7 * S + "px;height:" + 4 * S + "px";
      return cv;
    }
    function tapa(e) {
      e.addEventListener("pointerdown", function (ev) {
        ev.stopPropagation();
      });
    }
    ab(pxArc("NOVO RECORDE!", 2, "#FFE600"), 195, 46).style.filter = "drop-shadow(0 0 5px rgba(255,225,0,.5))";
    ab(pxArc("VOCE ENTROU NO TOP 10", 2, "#FFFFFF"), 195, 80).style.opacity = ".9";
    ab(pxArc("POSICAO " + pos, 2, "#FFE600"), 195, 110);
    ab(pxArc("ESCREVA SEU NOME", 2, "#8FA3C8"), 195, 144);
    [0, 1, 2].forEach(function (i) {
      var x = 195 + (i - 1) * 64,
        cell = document.createElement("div");
      function pinta() {
        var nv = pxArc(L.charAt(ix[i]), 6, "#FFFFFF");
        nv.style.filter = "drop-shadow(0 0 6px rgba(255,255,255,.35))";
        if (cell.firstChild) cell.replaceChild(nv, cell.firstChild);
        else cell.appendChild(nv);
      }
      function botao(up, y) {
        var b = document.createElement("div");
        b.style.cssText = "width:60px;height:44px;display:flex;align-items:center;justify-content:center;cursor:pointer;touch-action:manipulation";
        b.appendChild(seta(up));
        tapa(b);
        b.addEventListener("click", function (ev) {
          ev.stopPropagation();
          ix[i] = (ix[i] + (up ? 1 : L.length - 1)) % L.length;
          pinta();
        });
        ab(b, x, y);
      }
      botao(true, 188);
      cell.style.cssText = "width:50px;height:60px;display:flex;align-items:center;justify-content:center";
      pinta();
      ab(cell, x, 238);
      botao(false, 288);
      cols.push(cell);
    });
    var ok = document.createElement("div");
    ok.style.cssText = "padding:8px 22px;cursor:pointer;touch-action:manipulation";
    var okt = pxArc("OK", 4, "#FFE600");
    okt.className = "cfbl";
    ok.appendChild(okt);
    tapa(ok);
    ab(ok, 195, 334);
    var pul = document.createElement("div");
    pul.style.cssText = "padding:6px 14px;cursor:pointer;touch-action:manipulation";
    pul.appendChild(pxArc("PULAR", 2, "#8FA3C8"));
    tapa(pul);
    ab(pul, 195, 368);
    function sair(salva) {
      if (fim || k !== titTok) return;
      fim = true;
      if (salva) {
        var v = ix
          .map(function (j) {
            return L.charAt(j);
          })
          .join("");
        try {
          localStorage.setItem("cf_name", v);
        } catch (_) {}
        var id = jogId();
        if (id) rpc("definir_nome_jogo", { p_jogador: id, p_nome: v });
      }
      titEl.classList.remove("on");
      setTimeout(function () {
        if (k !== titTok) return;
        done();
      }, 320);
    }
    ok.addEventListener("click", function (ev) {
      ev.stopPropagation();
      sair(true);
    });
    pul.addEventListener("click", function (ev) {
      ev.stopPropagation();
      sair(false);
    });
    leafClip(titEl);
    titEl.classList.add("on");
  }
  function hsShow(nr, done) {
    if (!nr) {
      done();
      return;
    }
    var k = ++titTok,
      W0 = window.innerWidth || 390,
      tw = Math.round(Math.min(260, W0 * 0.72));
    titEl.innerHTML = "";
    var im = document.createElement("img");
    im.src = "img/high-score.svg?v=1";
    im.alt = "";
    im.draggable = false;
    im.style.cssText =
      "position:absolute;left:50%;top:195px;width:" +
      tw +
      "px;height:auto;margin:0;transform:translate(-50%,-50%);image-rendering:pixelated;filter:drop-shadow(0 0 8px rgba(255,225,0,.5))";
    titEl.appendChild(im);
    leafClip(titEl);
    titEl.classList.add("on");
    try {
      im.animate(
        [
          { opacity: 0, transform: "translate(-50%,-50%) scale(.55)" },
          { opacity: 1, transform: "translate(-50%,-50%) scale(1.12)", offset: 0.45 },
          { opacity: 1, transform: "translate(-50%,-50%) scale(1)" },
        ],
        { duration: 520, easing: "steps(6)" },
      );
    } catch (_) {}
    setTimeout(function () {
      if (k !== titTok) return;
      titEl.classList.remove("on");
      setTimeout(function () {
        if (k !== titTok) return;
        done();
      }, 320);
    }, 2600);
  }
  function titleSeq(t, hold, done, opt) {
    var k = ++titTok,
      tw =
        Math.round(Math.min(262, (window.innerWidth || 390) * 0.67)) - (t === "LEVEL UP" ? 20 : 0);
    titEl.innerHTML = "";
    var box = titEl;
    function ab(e, y) {
      e.style.cssText +=
        ";position:absolute;left:50%;top:" + y + "px;transform:translate(-50%,-50%);margin:0";
      return e;
    }
    var cv = pxTitle3D(t, 8);
    cv.style.width = tw + "px";
    cv.style.height = "auto";
    cv.style.imageRendering = "auto";
    cv.style.filter = "drop-shadow(0 0 7px rgba(255,225,0,.45))";
    ab(cv, 195);
    cv.style.marginLeft = "3px";
    box.appendChild(cv);
    if (opt && opt.over) {
      var sc2 = pxArc("SCORE " + opt.score, 2, "#FFFFFF");
      sc2.style.opacity = ".85";
      ab(sc2, 49);
      box.appendChild(sc2);
      var q = pxArc("JOGAR DE NOVO?", 2, "#FFE600");
      q.style.filter = "drop-shadow(0 0 5px rgba(255,225,0,.5))";
      q.style.width = Math.round(q.width * 0.8) + "px";
      q.style.height = "auto";
      ab(q, 288);
      box.appendChild(q);
      var row = el("div", "cfopt");
      row.style.cssText = "display:flex;gap:30px;align-items:center";
      ab(row, 325);
      var sim = el("div");
      sim.style.cssText =
        "position:relative;display:flex;align-items:center;cursor:pointer;padding:6px 4px";
      var ar = pxArc(">", 2, "#FFE600");
      ar.className = "cfbl";
      ar.style.position = "absolute";
      ar.style.right = "100%";
      ar.style.marginRight = "2px";
      ar.style.top = "50%";
      ar.style.transform = "translateY(-50%)";
      ar.style.width = Math.round(ar.width * 0.8) + "px";
      ar.style.height = "auto";
      sim.appendChild(ar);
      var st = pxArc("SIM", 2, "#FFE600");
      st.style.width = Math.round(st.width * 0.8) + "px";
      st.style.height = "auto";
      sim.appendChild(st);
      var nao = el("div");
      nao.style.cssText = "cursor:pointer;padding:6px 4px";
      var nt = pxArc("NÃO", 2, "#FFFFFF");
      nt.style.width = Math.round(nt.width * 0.8) + "px";
      nt.style.height = "auto";
      nao.appendChild(nt);
      sim.addEventListener("click", function (e) {
        e.stopPropagation();
        titHide();
        document.getElementById("cfpl").click();
      });
      nao.addEventListener("click", function (e) {
        e.stopPropagation();
        titHide();
        document.getElementById("cfx").click();
      });
      row.appendChild(sim);
      row.appendChild(nao);
      box.appendChild(row);
      var rb = el("div"),
        rt = pxArc("RANKING", 1, "#FFE600"),
        rw = rt.width + 20,
        rh = rt.height + 9,
        rg = document.createElement("canvas");
      rg.width = rw * 3;
      rg.height = rh * 3;
      rg.style.cssText = "display:block;width:" + rw + "px;height:" + rh + "px";
      var rx = rg.getContext("2d");
      rx.imageSmoothingEnabled = false;
      rx.fillStyle = "#FFE600";
      rx.fillRect(3, rg.height - 3, rg.width - 6, 3);
      rx.drawImage(
        rt,
        Math.round((rg.width - rt.width * 3) / 2),
        Math.round((rg.height - rt.height * 3) / 2) - 3,
        rt.width * 3,
        rt.height * 3,
      );
      rb.appendChild(rg);
      rb.style.cssText = "cursor:pointer;z-index:2";
      ab(rb, 79);
      rb.addEventListener("pointerdown", function (e) {
        e.stopPropagation();
      });
      rb.addEventListener("click", function (e) {
        e.stopPropagation();
        titHide();
        showRank(true);
      });
      box.appendChild(rb);
    }
    leafClip(titEl);
    titEl.classList.add("on");
    cv.animate(
      [
        { opacity: 0 },
        { opacity: 1, offset: 0.1 },
        { opacity: 0.15, offset: 0.18 },
        { opacity: 1, offset: 0.26 },
        { opacity: 0.5, offset: 0.32 },
        { opacity: 1, offset: 0.38 },
        { opacity: 1 },
      ],
      { duration: 800, easing: "steps(1)" },
    );
    if (hold > 0)
      setTimeout(function () {
        if (k !== titTok) return;
        titEl.classList.remove("on");
        setTimeout(function () {
          if (k !== titTok) return;
          done();
        }, 320);
      }, hold);
  }
  function hidePig(h) {
    if (h) endFlyNow();
    pig.style.opacity = h ? 0 : 1;
    sh.style.display = h ? "none" : "block";
  }
  function fadeCoins() {
    coins.forEach(function (c) {
      c.el.style.transition = "opacity .3s";
      c.el.style.opacity = 0;
      (function (e) {
        setTimeout(function () {
          e.remove();
        }, 320);
      })(c.el);
    });
    coins = [];
  }
  function toast(t) {
    var e = el("div");
    e.id = "cftoast";
    e.style.cssText = "position:absolute;left:0;right:0;top:120px;pointer-events:none;z-index:9";
    var c = pxText(t, 4, "#F6B003", "#102532");
    c.style.margin = "0 auto";
    e.appendChild(c);
    bar.appendChild(e);
    e.animate(
      [
        { opacity: 0, transform: "translateY(10px)" },
        { opacity: 1, transform: "none", offset: 0.2 },
        { opacity: 1, offset: 0.75 },
        { opacity: 0 },
      ],
      { duration: 1500 },
    );
    setTimeout(function () {
      e.remove();
    }, 1500);
  }
  function addPoints(n, px, py) {
    score += n;
    lvScore += n;
    setScore(score);
    squash = 1;
    popup(px, py, "+" + n);
    sc.animate(
      [{ transform: "scale(1)" }, { transform: "scale(1.18)" }, { transform: "scale(1)" }],
      { duration: 200, easing: "ease-out" },
    );
    while (stars < 3 && lvScore >= need(stars)) {
      stars++;
    }
    if (stars >= 3) pendingLevel = true;
  }
  function showLevelUp() {
    tip.classList.remove("on");
    state = "levelup";
    dragging = false;
    var nr = saveBest();
    enviarPartida(score, false);
    fadeCoins();
    bar.classList.add("ended");
    hidePig(true);
    titleSeq("LEVEL UP", 1800, function () {
      if (state !== "levelup") return;
      hsShow(nr, function () {
        if (state !== "levelup") return;
        fillPanel(lvlEl, {
          t: "LEVEL UP",
          ts: 3,
          tc: "#F6B003",
          n: 3,
          small: false,
          anim: true,
          chest: true,
          nr: nr,
          b: [],
        });
        lvlEl.classList.add("on");
      });
    });
  }
  function nextLevel() {
    bigT = 0;
    bigK = 1;
    lvl++;
    if (lvl >= BGFROM - 1) bgPre();
    bgTo(lvl);
    lvScore = 0;
    stars = 0;
    miss = 0;
    lives.forEach(function (l) {
      l.classList.remove("off");
    });
    coins.forEach(function (c) {
      c.el.remove();
    });
    coins = [];
    spawnIn = 1.2;
    titHide();
    lvlEl.classList.remove("on");
    over.classList.remove("on");
    bar.classList.remove("ended", "gover");
    hidePig(false);
    squash = 1;
    hudLevel();
    hudStars(false);
    state = "play";
    toast("NIVEL " + lvl);
  }
  function gameOver() {
    tip.classList.remove("on");
    state = "over";
    dragging = false;
    var nr = saveBest(),
      posQ = 0,
      posOk = false;
    enviarPartida(score, false, null, function (p) {
      posQ = +p || 0;
      posOk = true;
    });
    fadeCoins();
    bar.classList.add("ended");
    bar.classList.add("gover");
    hidePig(true);
    /* entrou no top 10 do ranking de todo mundo? pede o nome (qualquer partida, com ou sem ficha) */
    function pedeNomeSeTop10(next) {
      var t0 = Date.now();
      (function espera() {
        if (state !== "over") return;
        if (!posOk && Date.now() - t0 < 2500) {
          setTimeout(espera, 120);
          return;
        }
        if (posOk && posQ >= 1 && posQ <= 10 && score > 0 && score >= best) pedirNome(posQ, next);
        else next();
      })();
    }
    hsShow(nr, function () {
      if (state !== "over") return;
      pedeNomeSeTop10(function () {
        if (state !== "over") return;
        if (ranked) {
          titleSeq("GAME OVER", 2200, function () {
            if (state !== "over") return;
            showRank();
          });
          return;
        }
        titleSeq("GAME OVER", 0, null, { over: true, score: score });
      });
    });
  }
  var CLICKS = 7,
    clicks = 0,
    clickT = 0,
    open = false,
    running = false;
  var PW = 63,
    PH = 52,
    SCALE_OPEN = 1.18,
    OPEN_H = 378,
    CLOSED_H = 108;
  var BW = 0,
    state = "closed",
    closeTimer = 0;
  var x = 0,
    tx = 0,
    vx = 0,
    hist = [],
    GHOSTS = 9,
    ghosts = [];
  for (var i = 0; i < GHOSTS; i++) {
    var g = document.createElement("div");
    g.className = "cfghost";
    g.innerHTML = '<img alt="" draggable="false">';
    bar.appendChild(g);
    ghosts.push(g);
  }
  var coins = [],
    score = 0,
    miss = 0,
    spawnIn = 0,
    last = 0,
    squash = 0,
    dragging = false;
  function measure() {
    BW = bar.clientWidth;
  }
  addEventListener("resize", measure);
  function baseX() {
    var r = pv.getBoundingClientRect(),
      b = bar.getBoundingClientRect();
    return r.left - b.left + (r.width - PW) / 2;
  }
  var SKINC = {
    azul: ["#1C86B0", "#166A8C", "#0F4C64", "#2386AC"],
    laranja: ["#F58A2A", "#D4590A", "#A24106", "#E8761C"],
  };
  function setSkin(k) {
    var cc = SKINC[k];
    if (cc) {
      bar.style.setProperty("--sbo", cc[0]);
      bar.style.setProperty("--sbi", cc[1]);
      bar.style.setProperty("--sbs", cc[2]);
      bar.style.setProperty("--sbh", cc[3]);
    }
    var px = k === "laranja" || k === "azul";
    pimg.src = src(k);
    pimg.classList.toggle("px", px);
    ghosts.forEach(function (g) {
      g.firstChild.src = src(k);
      g.firstChild.classList.toggle("px", px);
    });
  }
  function pickHead() {
    var old = pickEl.querySelector(".cfpt");
    if (old) old.remove();
    pickEl._cc = null;
    var p = pickEl.querySelector("p");
    p.textContent = fichaLivre()
      ? "Ficha " + FICHA + " \u00b7 toque em um para inserir"
      : "Toque em um para come\u00e7ar";
  }
  function showPick() {
    state = "pick";
    /* volta ao fundo creme: sem isso o ceu do nivel 4+ (rosa) e as folhas ficavam atras da tela de escolha */
    bgTo(1, true);
    endFlyNow();
    clearLeaves();
    pickHead();
    lvlEl.classList.remove("on");
    hidePig(true);
    pig.style.opacity = 0;
    sh.style.display = "none";
    bar.classList.add("picking");
    bar.classList.remove("ended", "gover");
    over.classList.remove("on");
    coins.forEach(function (c) {
      c.el.remove();
    });
    coins = [];
    setTimeout(function () {
      if (state === "pick") pickEl.classList.add("on");
    }, 550);
  }
  var CFT = (location.search.match(/cfteste=(\w+)/) || [])[1];
  function choose(k) {
    if (!ranked && fichaLivre()) {
      usarFicha(FICHA);
      ranked = true;
    }
    setSkin(k);
    pickEl.classList.remove("on");
    bar.classList.remove("picking");
    pig.style.opacity = 1;
    sh.style.display = "block";
    squash = 1;
    reset();
    tip.classList.add("on");
    setTimeout(function () {
      tip.classList.remove("on");
    }, 3200);
    if (ranked)
      setTimeout(function () {
        toast("RANKING!");
      }, 500);
    if (CFT === "levelup")
      setTimeout(function () {
        addPoints(45, x, 100);
      }, 900);
    if (CFT === "fim")
      setTimeout(function () {
        addPoints(14, x, 100);
        gameOver();
      }, 900);
  }
  [].forEach.call(pickEl.querySelectorAll("button"), function (b) {
    b.addEventListener("click", function (e) {
      e.stopPropagation();
      choose(b.getAttribute("data-p"));
    });
  });
  pickEl.addEventListener("pointerdown", function (e) {
    e.stopPropagation();
  });
  function clipBurst() {
    var t0 = performance.now();
    (function f(n) {
      var LL = document.getElementById("cfleaves");
      leafClip(rankEl);
      leafClip(bar);
      if (LL) leafClip(LL);
      leafClip(introEl);
      leafClip(titEl);
      if (n - t0 < 1500) requestAnimationFrame(f);
    })(t0);
  }
  function openBar() {
    if (open) return;
    clipBurst();
    clearTimeout(closeTimer);
    open = true;
    measure();
    x = tx = baseX();
    hist = [];
    pv.style.visibility = "hidden";
    pig.style.display = "block";
    setSkin(pv.getAttribute("data-skin") || "azul");
    topo.classList.add("gopen", "gz");
    bar.classList.add("open");
    showIntro();
    if (!running) {
      running = true;
      last = performance.now();
      requestAnimationFrame(frame);
    }
  }
  /* volta do jogo: o porquinho pixelado "se reconstroi" no porquinho normal, celula a celula, com varredura e brilho digital */
  var digTok = 0;
  function digitalIn() {
    var tok = ++digTok,
      im = pv.querySelector("img"),
      k = pv.getAttribute("data-skin") === "laranja" ? "laranja" : "azul",
      px = A[k + "-pixel"];
    if (!im || !im.complete || !im.naturalWidth || !px || !px.naturalWidth) return;
    var w = Math.round(im.offsetWidth),
      h = Math.round(im.offsetHeight);
    if (!w || !h) return;
    var dpr = Math.min(2, window.devicePixelRatio || 1),
      W = Math.round(w * dpr),
      H = Math.round(h * dpr);
    function mk() {
      var c = document.createElement("canvas");
      c.width = W;
      c.height = H;
      return c;
    }
    var N = mk(),
      P = mk();
    N.getContext("2d").drawImage(im, 0, 0, W, H);
    var pw = Math.round(W * (60 / 63)),
      ph = Math.round((pw * px.naturalHeight) / px.naturalWidth),
      pc = P.getContext("2d");
    pc.imageSmoothingEnabled = false;
    pc.drawImage(px, Math.round((W - pw) / 2), H - ph, pw, ph);
    var cv = mk(),
      x = cv.getContext("2d");
    cv.style.cssText =
      "position:absolute;left:" +
      im.offsetLeft +
      "px;top:" +
      im.offsetTop +
      "px;width:" +
      w +
      "px;height:" +
      h +
      "px;pointer-events:none;z-index:3;image-rendering:pixelated";
    pv.appendChild(cv);
    im.style.opacity = "0";
    var cs = Math.max(2, Math.round(2 * dpr)),
      cols = Math.ceil(W / cs),
      rows = Math.ceil(H / cs),
      thr = [];
    for (var r = 0; r < rows; r++)
      for (var c2 = 0; c2 < cols; c2++) thr.push(Math.random() * 0.7 + (r / rows) * 0.3);
    var T0 = performance.now(),
      DUR = 520,
      last = -1;
    function done() {
      if (cv.parentNode) cv.parentNode.removeChild(cv);
      im.style.opacity = "";
    }
    (function step(now) {
      if (tok !== digTok || open) return done();
      var t = Math.min(1, (now - T0) / DUR),
        q = Math.floor(t * 14);
      if (q !== last) {
        last = q;
        var tt = q / 13;
        x.clearRect(0, 0, W, H);
        var sy = Math.round((tt * (rows + 6) - 3) * cs);
        for (var r2 = 0; r2 < rows; r2++) {
          var jit = Math.random() < 0.06 && tt < 1 ? (Math.random() < 0.5 ? -cs : cs) : 0;
          for (var c3 = 0; c3 < cols; c3++) {
            var th = thr[r2 * cols + c3],
              sx = c3 * cs,
              syy = r2 * cs,
              d = tt - th;
            if (d >= 0) {
              x.drawImage(N, sx, syy, cs, cs, sx + jit, syy, cs, cs);
              if (d < 0.14) {
                x.fillStyle = "rgba(190,255,245," + (0.55 * (1 - d / 0.14)).toFixed(2) + ")";
                x.fillRect(sx + jit, syy, cs, cs);
              }
            } else {
              x.drawImage(P, sx, syy, cs, cs, sx, syy, cs, cs);
            }
          }
        }
        if (tt < 1) {
          x.fillStyle = "rgba(120,240,255,.8)";
          x.fillRect(0, Math.min(H - cs, Math.max(0, sy)), W, Math.max(1, Math.round(dpr)));
        }
      }
      if (t < 1) requestAnimationFrame(step);
      else done();
    })(T0);
  }
  function closeBar() {
    bgTo(1);
    endFlyNow();
    clipBurst();
    open = false;
    introStop();
    coinEl.classList.remove("on");
    rankEl.classList.remove("on");
    ranked = false;
    /* o painel escuro do GAME OVER some rápido (antes levava 0,3s e ficava um retângulo bege sobre o creme enquanto o chanfrado subia) */
    titEl.style.transition = "opacity .1s linear";
    setTimeout(function () {
      titEl.style.transition = "";
    }, 700);
    titHide();
    lvlEl.classList.remove("on");
    pickEl.classList.remove("on");
    bar.classList.remove("picking");
    pig.style.opacity = 1;
    sh.style.display = "block";
    setSkin(pv.getAttribute("data-skin") || "azul");
    topo.classList.remove("gopen");
    bar.classList.remove("open");
    state = "closed";
    clicks = 0;
    over.classList.remove("on");
    bar.classList.remove("ended", "gover");
    dragging = false;
    coins.forEach(function (c) {
      c.el.remove();
    });
    coins = [];
    clearLeaves();
    setTimeout(function () {
      if (!open) topo.classList.remove("gz");
    }, 1200);
    closeTimer = setTimeout(function () {
      if (open) return;
      pv.style.visibility = "";
      digitalIn();
      pig.style.display = "none";
      sh.style.display = "none";
      running = false;
    }, 760);
  }
  function reset() {
    bgTo(1, true);
    endFlyNow();
    rankEl.classList.remove("on");
    coins.forEach(function (c) {
      c.el.remove();
    });
    coins = [];
    clearLeaves();
    score = 0;
    miss = 0;
    lvl = 1;
    lvScore = 0;
    stars = 0;
    pendingLevel = false;
    bigT = 0;
    bigK = 1;
    invT = 0;
    specCd = 8;
    setScore(0);
    hudLevel();
    hudStars(false);
    lives.forEach(function (l) {
      l.classList.remove("off");
    });
    spawnIn = 1.1;
    over.classList.remove("on");
    lvlEl.classList.remove("on");
    bar.classList.remove("ended", "gover");
    hidePig(false);
    state = "play";
  }
  // 7 toques no porquinho do topo abrem o jogo (só no celular)
  document.getElementById("cfplay").addEventListener("click", function (e) {
    e.preventDefault();
    secreto();
  });
  function px(e) {
    var r = bar.getBoundingClientRect();
    return e.clientX - r.left;
  }
  /* posição do dedo; com o controle invertido o espelho é feito em torno do centro da barra */
  function ctlX(e) {
    var v = px(e);
    return invT > 0 ? BW - v : v;
  }
  bar.addEventListener("pointerdown", function (e) {
    if (!open || state !== "play") return;
    dragging = true;
    tx = ctlX(e) - PW / 2;
    if (fly === 1) liftPtr(e);
    try {
      bar.setPointerCapture(e.pointerId);
    } catch (_) {}
  });
  bar.addEventListener("pointermove", function (e) {
    if (dragging && open && state === "play") {
      tx = ctlX(e) - PW / 2;
      if (fly === 1) liftPtr(e);
    }
  });
  ["pointerup", "pointercancel"].forEach(function (n) {
    bar.addEventListener(n, function () {
      dragging = false;
    });
  });
  addEventListener("keydown", function (e) {
    if (!open || state !== "play") return;
    var kd = invT > 0 ? -1 : 1;
    if (e.key === "ArrowLeft") tx -= 70 * kd;
    if (e.key === "ArrowRight") tx += 70 * kd;
    if (fly === 1) {
      if (e.key === "ArrowUp") ltgt = Math.min(LMAX(), ltgt + 50);
      if (e.key === "ArrowDown") ltgt = Math.max(LMIN, ltgt - 50);
    }
  });
  [over, lvlEl].forEach(function (p) {
    p.addEventListener("pointerdown", function (e) {
      e.stopPropagation();
    });
    p.addEventListener("click", function (e) {
      e.stopPropagation();
      var b = e.target.closest && e.target.closest("[data-a]");
      if (!b) return;
      var a = b.getAttribute("data-a");
      if (a === "again") reset();
      else if (a === "swap") {
        showPick();
        pickEl.classList.add("on");
      } else if (a === "close") closeBar();
      else if (a === "next") nextLevel();
    });
  });
  var cfx = document.getElementById("cfx");
  cfx.addEventListener("pointerdown", function (e) {
    e.stopPropagation();
  });
  cfx.addEventListener("click", function (e) {
    e.stopPropagation();
    closeBar();
  });
  var cfpl = document.getElementById("cfpl");
  cfpl.addEventListener("pointerdown", function (e) {
    e.stopPropagation();
  });
  cfpl.addEventListener("click", function (e) {
    e.stopPropagation();
    if (state === "levelup") nextLevel();
    else if (state === "over") reset();
  });
  addEventListener("keydown", function (e) {
    if (open && e.key === "Escape") closeBar();
  });
  var LEAVES = [
      "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAAMCAYAAACA0IaCAAABzElEQVR42qWQ30qUURTFf/t8Z2a6qiQpMvWmP3RdOuNkkU74FhWB8xjRSA8yRK+R6Rho4+j4EH0jZVKBJTbzfeesLkaxCIJwwb7Z7PVj7UXj4R1J4qyztjgr7wecWYOXVZUkfPD/6Vy/rfBmlKT2BdwRcWWMQgDIcY13XXs+V9a/AbfE2g3RmhT5d5I8gg7R8mXcgwOstgcmHIBXJF+6r3Z96i9o1pgX+U9gAOaAAizswttxbO4ruAMgAuCypVkt3CzhY075apGN+swpcOO6ChwBAhzIA5HQGoFH++D7w/0QhYUXVRlGp3fE9IQnp8BOOmDm2TewAeQlWB2B+T0oiLh8BZcVURKw6JADWaDzIcEbga3UIStiAo8oT3jar0aZebIHlkHtE3FlDDBc7TOQYwAII2DLkxj9YcZgxtSEp9PL2E4jm2mOLNB+ffG4D4cBbv4jEP4stXWe7m6fSrNrJon1+rTuXUsAx2ZPVMYTgkUgspNmBJdTffyD2LqAqYgA0zDbVgrl5nsDMGnYd2xU5YhEHJ2eUR7n+BUQCdvpIeIclaf7w93qJTppRqXZPTk7hZ1oc/GugpVIotAxziwiDJFjRJBwFCk32/a79xdkxAR4XTPf4QAAAABJRU5ErkJggg==",
    ],
    leaves = [],
    leafIn = 2;
  function spawnLeaf() {
    var e = document.createElement("img");
    e.className = "cfleaf";
    e.src = LEAVES[0];
    /* parte das folhas cai na frente da grama (camada dentro do jogo, acima da grama) e some atras do chanfrado amarelo, que ja recorta o jogo todo */
    var fr = Math.random() < 0.45,
      LL = fr ? leafFront() : leafLayer();
    if (!fr) leafClip(LL);
    LL.appendChild(e);
    var m = Math.floor(Math.random() * 3),
      d = Math.random() < 0.5 ? -1 : 1,
      SZ = [34, 31, 28][Math.floor(Math.random() * 3)];
    e.style.width = SZ + "px";
    e.style.height = Math.round((SZ * 12) / 19) + "px";
    leaves.push({
      el: e,
      fr: fr,
      m: m,
      d: d,
      x: 20 + Math.random() * (BW - 70),
      y: -30,
      ph: Math.random() * 6.28,
      vy:
        m == 1
          ? 48 + Math.random() * 30
          : m == 2
            ? 38 + Math.random() * 24
            : 55 + Math.random() * 35,
      sw:
        m == 0 ? 20 + Math.random() * 14 : m == 2 ? 26 + Math.random() * 16 : 6 + Math.random() * 8,
      rot: Math.random() * 360,
      vr: m == 1 ? d * (150 + Math.random() * 130) : 0,
    });
  }
  function leafFront() {
    var F = document.getElementById("cfleavesf");
    if (!F) {
      F = document.createElement("div");
      F.id = "cfleavesf";
      F.style.cssText = "position:absolute;left:0;top:0;right:0;bottom:0;pointer-events:none;z-index:4";
      bar.appendChild(F);
    }
    return F;
  }
  function leafLayer() {
    var L = document.getElementById("cfleaves");
    if (!L) {
      L = document.createElement("div");
      L.id = "cfleaves";
      L.style.cssText =
        "position:absolute;left:0;top:0;width:100%;height:360px;overflow:hidden;pointer-events:none;z-index:-1";
      var hd = topo.querySelector("header"),
        cr = document.getElementById("cfcream");
      hd.insertBefore(L, cr ? cr.nextSibling : hd.firstChild);
    }
    leafClip(L);
    return L;
  }
  function leafClip(L) {
    /* só mostra o que está acima do chanfrado: some "atrás" do amarelo, seguindo os dentes */
    var sv = topo.querySelector(".hero-grid>svg.torn") || topo.querySelector("svg.torn"),
      p = sv && sv.querySelector("path");
    if (!p) return;
    var d = p.getAttribute("d") || "",
      vb = (sv.getAttribute("viewBox") || "0 0 1440 46").split(/\s+/).map(Number);
    var m = d.match(/[ML]\s*[\d.]+[\s,]+[\d.]+/g);
    if (!m) return;
    var r = sv.getBoundingClientRect(),
      lr = L.getBoundingClientRect();
    if (!r.width) return;
    var sx = r.width / vb[2],
      sy = r.height / vb[3],
      rot = /rotate\(180/.test(sv.style.transform || ""),
      pts = [];
    m.forEach(function (t) {
      var n = t
          .replace(/[ML]/, "")
          .trim()
          .split(/[\s,]+/),
        x = +n[0],
        y = +n[1];
      if (y >= vb[3] - 0.5 || (y <= 0.5 && !rot && x === 0)) return;
      var X = rot ? r.left + r.width - x * sx : r.left + x * sx,
        Y = rot ? r.top + r.height - y * sy : r.top + y * sy;
      pts.push([X - lr.left, Y - lr.top]);
    });
    if (rot)
      pts.sort(function (a, b) {
        return b[0] - a[0];
      });
    if (pts.length < 3) return;
    L.style.clipPath =
      "polygon(0px 0px,100% 0px," +
      pts
        .map(function (q) {
          return Math.round(q[0]) + "px " + Math.round(q[1]) + "px";
        })
        .join(",") +
      ")";
  }
  function clearLeaves() {
    leaves.forEach(function (l) {
      l.el.remove();
    });
    leaves = [];
  }
  var barClipT = 0;
  function stepLeaves(dt, H) {
    var nw = performance.now();
    if (nw - barClipT > 110) {
      barClipT = nw;
      leafClip(bar);
      var LL = document.getElementById("cfleaves");
      if (LL) leafClip(LL);
    }
    leafIn -= dt;
    if (leafIn <= 0 && leaves.length < 6) {
      spawnLeaf();
      leafIn = 1.2 + Math.random() * 2.2;
    }
    for (var i = leaves.length - 1; i >= 0; i--) {
      var l = leaves[i],
        px,
        rt;
      l.y += l.vy * dt;
      if (l.m == 0) {
        l.ph += dt * 2.2;
        px = l.x + Math.sin(l.ph) * l.sw;
        rt = Math.cos(l.ph) * l.d * 35;
      } else if (l.m == 1) {
        l.ph += dt * 1.4;
        l.rot += l.vr * dt;
        px = l.x + Math.sin(l.ph) * l.sw;
        rt = l.rot;
      } else {
        l.ph += dt * 1.7;
        px = l.x + Math.sin(l.ph) * l.sw;
        rt = Math.sin(l.ph) * l.d * 70;
        l.y += Math.max(0, Math.cos(l.ph)) * dt * 14;
      }
      l.el.style.transform =
        "translate(" +
        Math.round(px) +
        "px," +
        Math.round(l.y) +
        "px) rotate(" +
        Math.round(rt) +
        "deg)";
      if (l.y > (l.fr ? 480 : 400)) {
        l.el.remove();
        leaves.splice(i, 1);
      }
    }
  }
  function spawn(bag, sp, fx, fy) {
    var el2 = document.createElement("div"),
      w = bag ? 38 : 25,
      h = bag ? 39 : 24;
    if (sp === "laranja") {
      w = 34;
      h = 36;
    } else if (sp === "maca") {
      w = 36;
      h = 40;
    } else if (sp === "estrela") {
      w = 28;
      h = 28;
    } else if (sp === "tomate") {
      w = 36;
      h = 36;
    } else if (sp === "coracao") {
      w = 56;
      h = 31;
    } else if (sp === "inverter") {
      w = 30;
      h = 30;
    } else if (sp === "cereja") {
      w = 35;
      h = 43;
    } else if (sp === "bigorna") {
      w = 71;
      h = 41;
    }
    el2.className = "cfcoin" + (bag ? " cfbag" : "");
    el2.style.backgroundImage =
      "url(" +
      (sp === "laranja"
        ? LARANJA
        : sp === "maca"
          ? MACA
          : sp === "tomate"
            ? "img/tomate.svg?v=1"
            : sp === "coracao"
              ? "img/coracao-asas.svg?v=1"
              : sp === "inverter"
                ? INV
                : sp === "bigorna"
                  ? BIG_ANV
                : sp === "cereja"
                  ? CER
                : sp === "estrela"
                  ? A.estrela.src
                  : src(bag ? "saco" : "moedas")) +
      ")";
    if (sp) {
      el2.style.width = w + "px";
      el2.style.height = h + "px";
      el2.style.backgroundSize = w + "px " + h + "px";
      el2.style.backgroundPosition = "0 0";
    }
    bar.appendChild(el2);
    var half = (PW * SCALE_OPEN) / 2 + 22,
      cx = fx != null ? fx : half + Math.random() * (BW - 2 * half) - w / 2;
    coins.push({
      el: el2,
      x: cx,
      y: fy != null ? fy : -h,
      free: fy != null,
      bag: !!bag,
      sp: sp || null,
      w: w,
      h: h,
      fr: Math.random() * 6,
      caught: false,
      ct: 0,
    });
  }

  // ===== Modo voo: coração dourado com asas -> porquinho voa sobre nuvens coletando moedas =====
  (function () {
    var gs = document.createElement("style");
    gs.textContent =
      "#cfgrama{position:absolute;left:0;right:0;bottom:-63px;height:86px;background:url(img/grama.png?v=2) top left/100% auto no-repeat;pointer-events:none;z-index:3}#cfgrama{opacity:0;transition:opacity .4s}#cfbar.gplay #cfgrama{opacity:1}#cfbar:not(.open) #cfgrama,#cfbar.fly #cfgrama{display:none}#cfbar #cfpig{z-index:2}#cfbar #cfsh{z-index:1;display:none!important}";
    document.head.appendChild(gs);
    var g = document.createElement("div");
    g.id = "cfgrama";
    bar.insertBefore(g, bar.firstChild);
  })();
  /* ===== Fundo de céu a partir do nível 4 (troca suave) ===== */
  var BGF = [
      "img/bg_game_landing_page_1.gif?v=1",
      "img/bg_game_landing_page_3.gif?v=1",
      "img/bg_game_landing_page_4.gif?v=1",
      "img/bg_game_landing_page_5.gif?v=1",
      "img/bg_game_landing_page_6.gif?v=1",
    ],
    BGL = [],
    bgCur = -1,
    bgLay = 0,
    bgTm = 0,
    BGFROM = 4,
    BGPRE = false;
  (function () {
    var cr = document.getElementById("cfcream");
    if (!cr) return;
    var gs = document.createElement("style");
    gs.textContent =
      ".cfbgl{position:absolute;left:0;right:0;top:0;bottom:18px;background-repeat:no-repeat;opacity:0;transition:opacity 1.8s ease-in-out;pointer-events:none}";
    document.head.appendChild(gs);
    for (var i = 0; i < 2; i++) {
      var d = document.createElement("div");
      d.className = "cfbgl";
      cr.appendChild(d);
      BGL.push(d);
    }
  })();
  function bgPos() {
    var W = bar.clientWidth || 390,
      sc = W / 640;
    BGL.forEach(function (e) {
      e.style.backgroundSize = W + "px auto";
      e.style.backgroundPosition = "0 " + Math.round(370 - 677 * sc) + "px";
    });
  }
  addEventListener("resize", bgPos);
  function bgPre() {
    if (BGPRE) return;
    BGPRE = true;
    BGF.forEach(function (u) {
      var im = new Image();
      im.src = u;
    });
  }
  function bgTo(l, fast) {
    if (!BGL.length) return;
    var want = l >= BGFROM ? (l - BGFROM) % BGF.length : -1;
    if (want === bgCur) return;
    clearTimeout(bgTm);
    if (want < 0) {
      BGL.forEach(function (e) {
        e.style.transition = fast ? "none" : "opacity .25s ease-out"; /* fundo da fase some rápido ao fechar */
        e.style.opacity = 0;
      });
      bgCur = -1;
      return;
    }
    bgPos();
    var nx = BGL[1 - bgLay],
      old = BGL[bgLay];
    nx.style.transition = "none";
    nx.style.opacity = 0;
    nx.style.backgroundImage = "url(" + BGF[want] + ")";
    nx.style.zIndex = 2;
    old.style.zIndex = 1;
    void nx.offsetWidth;
    nx.style.transition = "";
    nx.style.opacity = 1;
    bgTm = setTimeout(function () {
      old.style.transition = "none";
      old.style.opacity = 0;
    }, 2000);
    bgLay = 1 - bgLay;
    bgCur = want;
  }
  var skyEl = null,
    fly = 0,
    flyT = 0,
    lift = 0,
    ltgt = 0,
    fcoins = [],
    rowAcc = 0,
    endT = 0,
    fq = [],
    fblk = 0,
    wfT = 0,
    wfI = -1,
    wR = null,
    wL = null,
    flEl = null,
    flAn = null,
    FSP = 88,
    FG = 30,
    FCOLS = 11,
    LMIN = 64,
    WS = 46;
  var WSRC = ["img/asa-1.svg?v=1", "img/asa-2.svg?v=1", "img/asa-3.svg?v=1", "img/asa-4.svg?v=1"],
    CLD = [
      ["img/nuvem-1.svg?v=1", 24, 8],
      ["img/nuvem-2.svg?v=1", 15, 6],
      ["img/nuvem-3.svg?v=1", 26, 7],
      ["img/nuvem-4.svg?v=1", 18, 6],
    ];
  function LMAX() {
    var H = bar.clientHeight || 378;
    return H - 20 - PH * SCALE_OPEN - 58;
  }
  function liftPtr(e) {
    var r = bar.getBoundingClientRect(),
      H = r.height || 378,
      ph = PH * SCALE_OPEN,
      topY = e.clientY - r.top - ph / 2 - 34;
    ltgt = Math.max(LMIN, Math.min(LMAX(), H - 20 - ph - topY));
  }
  (function () {
    var s = document.createElement("style");
    s.textContent =
      ".cfwing{position:absolute;left:0;top:0;width:" +
      WS +
      "px;height:" +
      WS +
      "px;image-rendering:pixelated;pointer-events:none;z-index:5;will-change:transform}#cfsky{position:absolute;left:0;right:0;top:0;bottom:0;background:#00B0EB;opacity:0;transition:opacity .7s;pointer-events:none;z-index:0}#cfsky.on{opacity:1}#cffloor{position:absolute;left:0;right:0;bottom:30px;height:52px;overflow:hidden;pointer-events:none;z-index:1;transform:translateY(120px);transition:transform .6s cubic-bezier(.3,1.2,.5,1)}#cffloor.on{transform:none}#cffloor .cffill{position:absolute;left:0;right:0;top:26px;bottom:0;background:#D7EDFB}#cffloor .cfrow{position:absolute;left:0;top:0;height:40px;will-change:transform}#cffloor img{position:absolute;top:0;image-rendering:pixelated;transform:scaleY(-1);transform-origin:50% 50%}";
    document.head.appendChild(s);
    WSRC.concat(
      CLD.map(function (c) {
        return c[0];
      }),
    ).forEach(function (u) {
      var i = new Image();
      i.src = u;
    });
  })();
  function buildFloor() {
    flEl = document.createElement("div");
    flEl.id = "cffloor";
    var fill = document.createElement("div");
    fill.className = "cffill";
    flEl.appendChild(fill);
    var row = document.createElement("div");
    row.className = "cfrow";
    flEl.appendChild(row);
    var BWi = bar.clientWidth || 390,
      seq = [],
      tot = 0,
      prev = -1,
      K = 5,
      OV = 10;
    while (tot < BWi + 90) {
      var n;
      do {
        n = Math.floor(Math.random() * CLD.length);
      } while (n === prev);
      prev = n;
      seq.push(n);
      tot += CLD[n][1] * K - OV;
    }
    var xx = 0;
    for (var r = 0; r < 2; r++) {
      seq.forEach(function (n) {
        var im = document.createElement("img"),
          c = CLD[n];
        im.src = c[0];
        im.style.width = c[1] * K + "px";
        im.style.height = c[2] * K + "px";
        im.style.left = xx + "px";
        row.appendChild(im);
        xx += c[1] * K - OV;
      });
    }
    row.style.width = xx + "px";
    bar.appendChild(flEl);
    skyEl = document.createElement("div");
    skyEl.id = "cfsky";
    bar.insertBefore(skyEl, bar.firstChild);
    void skyEl.offsetWidth;
    skyEl.classList.add("on");
    var S = tot;
    try {
      flAn = row.animate(
        [{ transform: "translateX(0)" }, { transform: "translateX(-" + S + "px)" }],
        { duration: (S / 34) * 1000, iterations: Infinity },
      );
    } catch (_) {}
    void flEl.offsetWidth;
    flEl.classList.add("on");
  }
  function mkWing(flip) {
    var e = document.createElement("img");
    e.className = "cfwing";
    e.src = WSRC[0];
    e.alt = "";
    e.draggable = false;
    e.style.opacity = 0;
    bar.appendChild(e);
    e._f = flip;
    return e;
  }
  function wingsStep(dt, cx, top, pw, ph) {
    if (!wR) return;
    wfT += dt * (fly === 3 ? 13 : 10);
    var fi = Math.floor(wfT) % 4;
    if (fi !== wfI) {
      wfI = fi;
      wR.src = WSRC[fi];
      wL.src = WSRC[fi];
    }
    var o = Math.min(1, (wR._a = (wR._a || 0) + dt * 3));
    wR.style.opacity = o;
    wL.style.opacity = o;
    var ay = top + ph * 0.58,
      rx = cx + pw * 0.37,
      lx = cx - pw * 0.37;
    wR.style.transform =
      "translate(" + Math.round(rx - 0.1 * WS + 6) + "px," + Math.round(ay - 0.72 * WS + 7) + "px)";
    wL.style.transform =
      "translate(" +
      Math.round(lx - 0.9 * WS - 7) +
      "px," +
      Math.round(ay - 0.72 * WS + 7) +
      "px) scaleX(-1)";
  }
  function flyPattern() {
    var t = Math.floor(Math.random() * 4),
      R = [],
      C = FCOLS,
      E = function () {
        R.push("0".repeat(C));
      },
      full = "1".repeat(C),
      i,
      j;
    if (t === 0) {
      for (i = 0; i < 3; i++) R.push(full);
    } else if (t === 1) {
      for (i = 0; i < 6; i++) {
        var r = "";
        for (j = 0; j < C; j++) r += j % 3 === 1 ? "1" : "0";
        R.push(r);
      }
    } else if (t === 2) {
      var seqp = [0, 1, 2, 3, 4, 5, 6, 7, 8, 7, 6, 5, 4, 3, 2, 1, 0];
      for (i = 0; i < seqp.length; i++) {
        var r2 = "";
        for (j = 0; j < C; j++) r2 += j >= seqp[i] && j < seqp[i] + 3 ? "1" : "0";
        R.push(r2);
      }
    } else {
      R.push(full);
      for (i = 0; i < 3; i++) {
        var r3 = "";
        for (j = 0; j < C; j++) r3 += j === 0 || j === C - 1 || j === 5 ? "1" : "0";
        R.push(r3);
      }
      R.push(full);
    }
    E();
    E();
    return R;
  }
  function pushRow(off) {
    if (!fq.length) fq = flyPattern();
    var row = fq.shift(),
      W = bar.clientWidth || 390,
      gx = (W - FCOLS * FG) / 2 + (FG - 25) / 2;
    for (var j = 0; j < FCOLS; j++)
      if (row.charAt(j) === "1") {
        var e = document.createElement("div");
        e.className = "cfcoin";
        e.style.backgroundImage = "url(" + src("moedas") + ")";
        bar.appendChild(e);
        fcoins.push({ el: e, x: gx + j * FG, y: -26 + off, fr: Math.random() * 6 });
      }
  }
  function flyPts(c) {
    score += 1;
    lvScore += 1;
    setScore(score);
    squash = 0.6;
    while (stars < 3 && lvScore >= need(stars)) {
      stars++;
    }
    if (stars >= 3) pendingLevel = true;
    try {
      c.el.animate(
        [
          { opacity: 1, transform: c.el.style.transform },
          { opacity: 0, transform: c.el.style.transform + " scale(1.7)" },
        ],
        { duration: 180 },
      ).onfinish = function () {
        c.el.remove();
      };
    } catch (_) {
      c.el.remove();
    }
  }
  function startFly(px, py) {
    if (fly) return;
    fly = 1;
    bar.classList.add("fly");
    flyT = 12;
    endT = 0;
    rowAcc = 0;
    fq = [];
    wfT = 0;
    wfI = -1;
    bigT = 0;
    for (var i = coins.length - 1; i >= 0; i--) {
      var c = coins[i];
      if (!c.caught) {
        c.el.style.transition = "opacity .25s";
        c.el.style.opacity = 0;
        (function (e) {
          setTimeout(function () {
            e.remove();
          }, 300);
        })(c.el);
        coins.splice(i, 1);
      }
    }
    wR = mkWing(false);
    wL = mkWing(true);
    buildFloor();
    ltgt = Math.min(LMAX(), 110);
    popup(px - 8, py, "VOE!");
    tip.classList.remove("on");
  }
  function stepFly(dt, H, by, pw, ph) {
    var top = by - ph - lift,
      cx = x + pw / 2,
      cy = top + ph * 0.5;
    if (fly === 1) {
      flyT -= dt;
      rowAcc += FSP * dt;
      while (rowAcc >= FG) {
        rowAcc -= FG;
        pushRow(rowAcc);
      }
      if (flyT <= 0) {
        fly = 2;
        endT = 0;
      }
    } else if (fly === 2) {
      endT += dt;
      if (!fcoins.length || endT > 3.4) {
        fly = 3;
        ltgt = 0;
        if (flEl) flEl.classList.remove("on");
        if (skyEl) skyEl.classList.remove("on");
      }
    }
    for (var i = fcoins.length - 1; i >= 0; i--) {
      var c = fcoins[i];
      c.y += FSP * dt;
      c.fr += dt * 9;
      c.el.style.backgroundPosition = -(Math.floor(c.fr) % 6) * 25 + "px 0";
      c.el.style.transform = "translate(" + Math.round(c.x) + "px," + Math.round(c.y) + "px)";
      if (
        fly < 3 &&
        Math.abs(c.x + 12.5 - cx) < pw * 0.5 + 8 &&
        Math.abs(c.y + 12 - cy) < ph * 0.5 + 6
      ) {
        fcoins.splice(i, 1);
        flyPts(c);
        continue;
      }
      if (c.y > H - 106) {
        c.el.remove();
        fcoins.splice(i, 1);
      }
    }
    if (fly === 3 && lift < 1.5) {
      endFlyNow();
      spawnIn = 1.1;
      specCd = 14 + Math.random() * 8;
    }
  }
  function endFlyNow() {
    if (!fly && !wR && !flEl) return;
    bar.classList.remove("fly");
    fly = 0;
    lift = 0;
    ltgt = 0;
    fcoins.forEach(function (c) {
      c.el.remove();
    });
    fcoins = [];
    fq = [];
    [wR, wL].forEach(function (w) {
      if (w) w.remove();
    });
    wR = wL = null;
    if (flAn) {
      try {
        flAn.cancel();
      } catch (_) {}
      flAn = null;
    }
    if (flEl) {
      flEl.remove();
      flEl = null;
    }
    if (skyEl) {
      skyEl.remove();
      skyEl = null;
    }
    sh.style.opacity = 1;
  }
  function popup(px, py, txt) {
    var p = document.createElement("div");
    p.className = "cfplus";
    p.appendChild(pxText(txt, 2, "#F6B003", "#102532"));
    bar.appendChild(p);
    var a = p.animate(
      [
        { opacity: 0, transform: "translate(" + px + "px," + py + "px)" },
        { opacity: 1, transform: "translate(" + px + "px," + (py - 14) + "px)", offset: 0.2 },
        { opacity: 0, transform: "translate(" + px + "px," + (py - 38) + "px)" },
      ],
      { duration: 700, easing: "ease-out" },
    );
    a.onfinish = function () {
      p.remove();
    };
  }
  function tomatoSplash() {
    var W = bar.clientWidth || 390,
      H = bar.clientHeight || 400,
      SU = 6,
      R = Math.random,
      cv = document.createElement("canvas");
    cv.width = W;
    cv.height = H;
    cv.style.cssText =
      "position:absolute;left:0;top:0;width:" +
      W +
      "px;height:" +
      H +
      "px;pointer-events:none;z-index:7;image-rendering:pixelated";
    bar.appendChild(cv);
    var c = cv.getContext("2d"),
      G =
        ".............................cddd.|...........................ccdcddd|...cccc....................cdddccc|..ccccccc.................ccddcccc|..aaddecc.................ccbbbbaa|...aadeeccc................cbbbaa.|...aaabbdcc........cc.......aaaaa.|.....aabddcc.....ccccc.......aa...|.....aaaaabb.....ccedda...........|.......aaaabb..cceeeddaa..........|.........aabbbccceebbbaa..........|..........aabcccebbbbaa...........|...cccc...aaccccbbbbbaa...........|..ccccccc.acccccbbbbaa............|.aeedcccccccccccbbbbccccccc.......|aaedddcccccccccbbbbbbcccccccc.....|aadddbbccccccbbbbbbbbbddddeec.....|.aadbbbbbccbbbbbbbbbbbbdddeecc....|.aaabbbbbbbbbbbbbccbbbbbcccccd....|...aabbbbbbbbbbbcccccbbbbcccdd....|...aaaaacccbbbbbcccccbbbbbbbaa....|.....aacccccbbbbbcccccbbbbbaa.....|......ccccccbbbbbcccccddaaaaa.....|.....ccccccbbbbbbbbcccddaaa.......|.....cddcccbbbbaabbcccdd..........|....ccddcbbbbaaaaabbcccd..........|....cceebbbbba..aabbcccce.........|....ccebbbbaa....aabbcccce........|....ccbbbdaaa....aabbcccccd.......|.....cbbdaa........aabbcccdd......|......aaaaa........aabbcccdd......|.......aa............aabccdd......|.....................aaaaaaa......|.......................aaaa.......".split(
          "|",
        ),
      N = 34,
      flip = R() < 0.5,
      ox = Math.round((W - N * SU) * (0.15 + R() * 0.7)),
      oy = Math.round(H * 0.06 + R() * H * 0.14);
    var COL = { a: "#7A1A22", b: "#B82327", c: "#D33031", d: "#F4685C", e: "#FAB5A8" },
      cells = [],
      drips = [],
      used = {};
    for (var j = 0; j < N; j++)
      for (var i = 0; i < N; i++) {
        var ch = G[j].charAt(i);
        if (ch === ".") continue;
        var ii = flip ? N - 1 - i : i;
        cells.push([ii, j, ch]);
        if (
          (j + 1 >= N || G[j + 1].charAt(i) === ".") &&
          ch !== "e" &&
          ch !== "d" &&
          R() < 0.3 &&
          !used[ii] &&
          !used[ii - 1] &&
          !used[ii + 1] &&
          !used[ii - 2] &&
          !used[ii + 2]
        ) {
          used[ii] = 1;
          drips.push({
            x: ox + ii * SU,
            y: oy + (j + 1) * SU,
            w: SU + (R() < 0.4 ? SU : 0),
            len: 24 + Math.round(R() * 80),
            sp: 70 + R() * 110,
            dl: R() * 0.25,
          });
        }
      }
    var T0 = performance.now(),
      LIFE = 3400;
    (function draw(now) {
      var t = (now - T0) / 1000;
      if (t * 1000 > LIFE || !cv.parentNode) {
        cv.remove();
        return;
      }
      c.clearRect(0, 0, W, H);
      var fade = t * 1000 > LIFE - 800 ? Math.max(0, (LIFE - t * 1000) / 800) : 1;
      c.globalAlpha = fade;
      drips.forEach(function (d) {
        var L = Math.min(d.len, Math.max(0, (t - d.dl) * d.sp));
        if (L <= 0) return;
        L = Math.round(L / 6) * 6;
        c.fillStyle = COL.c;
        c.fillRect(d.x, d.y - 2, d.w, L + 2);
        c.fillStyle = COL.b;
        c.fillRect(d.x + d.w - 3, d.y - 2, 3, L + 2);
        if (L >= d.len - 6) {
          c.fillStyle = COL.c;
          c.fillRect(d.x, d.y + L, d.w, 6);
        }
      });
      cells.forEach(function (q) {
        c.fillStyle = COL[q[2]];
        c.fillRect(ox + q[0] * SU, oy + q[1] * SU, SU, SU);
      });
      c.globalAlpha = 1;
      requestAnimationFrame(draw);
    })(T0);
  }
  /* cereja: fileira reta de moedas num mesmo canto; perder essas moedas não custa vida */
  function cherryLine() {
    var half = (PW * SCALE_OPEN) / 2 + 22,
      fx = half + Math.random() * (BW - 2 * half) - 12;
    for (var n = 0; n < CERN; n++) spawn(false, null, fx, -24 - n * 40);
    spawnIn = Math.max(spawnIn, 3.5);
  }
  /* bigorna: acertou o porquinho = game over, não importa quantas vidas restam */
  function anvilHit(px, py) {
    popup(px - 20, py, "BIGORNA!");
    while (miss < 3) {
      var l = lives[miss];
      if (l) l.classList.add("off");
      miss++;
    }
    hudStars(true);
    gameOver();
  }
  function special(k, px, py) {
    if (k === "bigorna") {
      anvilHit(px, py);
      return;
    }
    if (k === "tomate") {
      tomatoSplash();
      return;
    }
    if (k === "coracao") {
      startFly(px, py);
      return;
    }
    if (k === "cereja") {
      cherryLine();
      popup(px - 14, py, "CEREJA!");
      return;
    }
    if (k === "inverter") {
      invT = INVDUR;
      popup(px - 22, py, "INVERTIDO!");
      return;
    }
    if (k === "laranja") {
      sizeF = BIG;
      bigT = BIGDUR;
      popup(px - 14, py, "GIGANTE!");
    } else if (k === "maca") {
      sizeF = SMALL;
      bigT = BIGDUR;
      popup(px - 8, py, "MINI!");
    } else {
      if (miss > 0) {
        miss--;
        var l = lives[miss];
        if (l) l.classList.remove("off");
        hudStars("gain");
        popup(px - 10, py, "+1 VIDA");
      } else {
        addPoints(5, px, py);
      }
    }
  }
  /* indicador do controle invertido: ícone + barrinha que esvazia */
  var invEl = document.createElement("div");
  invEl.id = "cfinv";
  invEl.style.cssText =
    "position:absolute;left:50%;top:14px;transform:translateX(-50%);display:none;align-items:center;gap:6px;pointer-events:none;z-index:6";
  invEl.innerHTML =
    '<i style="width:22px;height:22px;background:url(' +
    INV +
    ') center/100% 100%;image-rendering:pixelated"></i><span style="display:block;width:54px;height:6px;background:rgba(16,37,50,.25)"><b style="display:block;height:100%;background:#8A3FE0"></b></span>';
  bar.appendChild(invEl);
  var invBar = invEl.querySelector("b");
  function invUI() {
    var on = invT > 0;
    if (on) invBar.style.width = Math.max(0, (invT / INVDUR) * 100) + "%";
    if (on !== invUI.on) {
      invUI.on = on;
      invEl.style.display = on ? "flex" : "none";
      pig.style.filter = on ? "drop-shadow(0 0 5px #B15CFF)" : "";
    }
  }
  function lose() {
    miss++;
    var l = lives[miss - 1];
    if (l) l.classList.add("off");
    hudStars(true);
    if (miss >= 3) gameOver();
  }
  function frame(t) {
    if (!running) return;
    var dt = Math.min(0.033, (t - last) / 1000 || 0);
    last = t;
    if (bigT > 0 && state === "play") bigT -= dt;
    if (state !== "play" || fly) invT = 0;
    else if (invT > 0) invT -= dt;
    invUI();
    if (state === "closed" || state === "intro" || state === "pick" || state === "coin") bigT = 0;
    var bigTg = bigT > 0 ? sizeF : 1;
    bigK += (bigTg - bigK) * Math.min(1, dt * 7);
    if (Math.abs(bigTg - bigK) < 0.004) bigK = bigTg;
    bar.classList.toggle("gplay", state === "play" || state === "levelup");
    var H = bar.getBoundingClientRect().height,
      sc2 = (open ? SCALE_OPEN : 1) * bigK;
    var pw = PW * sc2,
      ph = PH * sc2,
      by = H - 20;
    if (!open) tx = baseX();
    tx = Math.max(22, Math.min(BW - pw - 22, tx));
    var prev = x;
    x += (tx - x) * Math.min(1, dt * (open ? 16 : 30));
    vx = (x - prev) / Math.max(dt, 0.001);
    if (!open) x = baseX();
    hist.unshift(x);
    if (hist.length > 40) hist.length = 40;
    var sp = Math.min(1, Math.abs(vx) / 900);
    if (state === "play" && open) {
      var spd = 120 + (lvl - 1) * 22 + Math.min(110, lvScore * 2.4),
        gap = Math.max(0.38, 0.95 - (lvl - 1) * 0.06 - lvScore * 0.012);
      if (!fly) spawnIn -= dt;
      if (spawnIn <= 0 && !fly) {
        var hasBag = coins.some(function (c) {
          return c.bag;
        });
        var hasSp = coins.some(function (c) {
            return c.sp;
          }),
          spk = null;
        specCd -= gap;
        if (!hasSp && specCd <= 0 && !hasBag) {
          if (miss > 0 && Math.random() < 0.22) spk = "estrela";
          else if (bigT <= 0 && lvScore >= 6) {
            var rr = Math.random();
            if (rr < 0.07) spk = "laranja";
            else if (rr < 0.14) spk = "maca";
            else if (rr < 0.2) spk = "tomate";
            else if (rr < 0.26 && lvScore >= 8) spk = "coracao";
            else if (rr < 0.33 && lvl >= 2 && invT <= 0) spk = "inverter";
            else if (rr < 0.36 && lvScore >= 10) spk = "cereja";
            else if (rr < 0.43 && lvl >= 2 && lvScore >= 8) spk = "bigorna";
          }
          if (spk) specCd = 14 + Math.random() * 8;
        }
        if (spk) spawn(false, spk);
        else spawn(!hasBag && lvScore >= 4 && Math.random() < 0.11);
        spawnIn = gap * (0.75 + Math.random() * 0.5);
      }
      stepLeaves(dt, H);
      var top = by - ph;
      for (var i = coins.length - 1; i >= 0; i--) {
        var c = coins[i];
        if (c.caught) {
          c.ct += dt / 0.22;
          var k = Math.min(1, c.ct);
          var cx = x + pw / 2 - c.w / 2,
            cy = top + ph * 0.14 - c.h * 0.1;
          c.el.style.transform =
            "translate(" +
            Math.round(c.x + (cx - c.x) * k) +
            "px," +
            Math.round(c.y + (cy - c.y) * k) +
            "px) scale(" +
            (1 - k * 0.2) +
            ")";
          if (k >= 1) {
            c.el.remove();
            coins.splice(i, 1);
          }
          continue;
        }
        c.y += spd * (c.bag || c.sp === "coracao" ? 2.1 : c.sp ? 1.1 : 1) * dt;
        if (!c.bag && !c.sp) {
          c.fr += dt * 9;
          c.el.style.backgroundPosition = -(Math.floor(c.fr) % 6) * 25 + "px 0";
        }
        c.el.style.transform =
          "translate(" +
          Math.round(c.x) +
          "px," +
          Math.round(c.y) +
          "px)" +
          (c.sp === "estrela"
            ? " scaleX(" + Math.cos((c.fr += dt * 6)).toFixed(2) + ")"
            : c.sp === "laranja" ||
              c.sp === "maca" ||
              c.sp === "tomate" ||
              c.sp === "coracao" ||
              c.sp === "inverter" ||
              c.sp === "cereja"
              ? " rotate(" + Math.round(Math.sin((c.fr += dt * 3)) * 14) + "deg)"
              : "");
        if (!c.caught && c.z !== 2 && c.y + c.h > by - 6) {
          c.z = 2;
          c.el.style.zIndex = 2;
        }
        var ccx = c.x + c.w / 2,
          ccy = c.y + c.h,
          hw = pw * (c.bag ? 0.38 : c.sp ? 0.36 : 0.3);
        if (ccy >= top + ph * 0.1 && ccy <= top + ph * 0.6 && Math.abs(ccx - (x + pw / 2)) < hw) {
          c.caught = true;
          c.ct = 0;
          c.el.style.zIndex = 1;
          if (c.sp) {
            special(c.sp, x + pw / 2 - 14, top - 4);
            if (state === "over") break;
          } else addPoints(c.bag ? 10 : 1, x + pw / 2 - (c.bag ? 14 : 8), top - 4);
        } else if (c.y > by + 6) {
          c.el.remove();
          coins.splice(i, 1);
          if (!c.bag && !c.sp && !c.free) {
            lose();
            if (state === "over") break;
          }
        }
      }
      if (fly) stepFly(dt, H, by, pw, ph);
      if (pendingLevel && !fly) {
        pendingLevel = false;
        if (state === "play") showLevelUp();
      }
    } else if (open && state === "levelup") {
      stepLeaves(dt, H);
    }
    var lean = Math.max(-12, Math.min(12, vx / 70)),
      sx = 1,
      sy = 1;
    if (squash > 0) {
      sx = 1 + 0.14 * squash;
      sy = 1 - 0.16 * squash;
      squash = Math.max(0, squash - dt * 6);
    }
    var stretch = 1 + sp * 0.1;
    if (fly) lift += (ltgt - lift) * Math.min(1, dt * 6);
    else lift = 0;
    var fb = fly ? Math.sin(t / 230) * 3 : 0;
    if (fly) wingsStep(dt, x + pw / 2, by - ph - lift + fb, pw, ph);
    sh.style.opacity = fly ? Math.max(0, 1 - lift / 40) : 1;
    pig.style.transform =
      "translate(" +
      x +
      "px," +
      (by - ph - lift + fb + Math.max(0, 2 - lift * 0.5)) +
      "px) scale(" +
      sc2 +
      ")";
    pig.style.transformOrigin = "0 0";
    if (state === "play")
      pig.style.opacity = bigT > 0 && bigT < 1.6 && Math.floor(bigT * 8) % 2 ? 0.5 : 1;
    pimg.style.transform = "rotate(" + lean + "deg) scale(" + sx * stretch + "," + sy + ")";
    sh.style.transform =
      "translate(" + (x + pw * 0.14) + "px," + (by - 6) + "px) scaleX(" + (pw / 52) * 0.86 + ")";
    for (var g = 0; g < GHOSTS; g++) {
      var hx = hist[Math.min(hist.length - 1, g + 1)] || x,
        off = hx - x,
        a = open && sp > 0.1 && bigK <= 1.02 ? (0.3 - g * 0.03) * Math.min(1, (sp - 0.08) * 2) : 0,
        st = ghosts[g];
      st.style.opacity = Math.max(0, a);
      st.style.transform =
        "translate(" +
        (x + off) +
        "px," +
        (by - ph * 0.88 - lift) +
        "px) scale(" +
        sc2 * (1 + g * 0.03) +
        "," +
        sc2 * 0.88 +
        ")";
      st.style.filter = "blur(" + (0.3 + g * 0.28) + "px)";
    }
    requestAnimationFrame(frame);
  }
  // código secreto (igual ao do painel): teclado ↑ ↑ ↓ ↓ ← → ← → B A · toque: deslizar ↑ ↑ ↓ ↓ ← → ← → e tocar 2 vezes
  function secreto() {
    if (open || !mq || !mq.matches) return;
    try {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (_) {
      window.scrollTo(0, 0);
    }
    /* o porquinho do topo some na hora do clique (sem esperar a rolagem) */
    pv.style.visibility = "hidden";
    setTimeout(openBar, open ? 0 : 250);
  }
  var KK = [
      "ArrowUp",
      "ArrowUp",
      "ArrowDown",
      "ArrowDown",
      "ArrowLeft",
      "ArrowRight",
      "ArrowLeft",
      "ArrowRight",
      "b",
      "a",
    ],
    kp = 0,
    kT = 0;
  addEventListener("keydown", function (e) {
    if (open) return;
    var t = e.target && e.target.tagName;
    if (t === "INPUT" || t === "TEXTAREA" || t === "SELECT") return;
    var now = Date.now();
    if (now - kT > 4000) kp = 0;
    kT = now;
    var k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (k === KK[kp]) {
      kp++;
      if (kp === KK.length) {
        kp = 0;
        secreto();
      }
    } else kp = k === KK[0] ? 1 : 0;
  });
  var KT = ["U", "U", "D", "D", "L", "R", "L", "R", "T", "T"],
    tp = 0,
    tUlt = 0,
    t0x = 0,
    t0y = 0,
    t0t = 0;
  document.addEventListener(
    "touchstart",
    function (e) {
      if (open || e.touches.length !== 1) return;
      t0x = e.touches[0].clientX;
      t0y = e.touches[0].clientY;
      t0t = Date.now();
    },
    { passive: true },
  );
  document.addEventListener(
    "touchend",
    function (e) {
      if (open || !e.changedTouches.length) return;
      var dx = e.changedTouches[0].clientX - t0x,
        dy = e.changedTouches[0].clientY - t0y,
        ax = Math.abs(dx),
        ay = Math.abs(dy),
        now = Date.now(),
        g = null;
      if (ax < 12 && ay < 12 && now - t0t < 350) g = "T";
      else if (Math.max(ax, ay) >= 45) g = ax > ay ? (dx > 0 ? "R" : "L") : dy > 0 ? "D" : "U";
      if (!g) return;
      if (now - tUlt > 6000) tp = 0;
      tUlt = now;
      if (g === KT[tp]) {
        tp++;
        if (tp === KT.length) {
          tp = 0;
          secreto();
        }
      } else tp = g === KT[0] ? 1 : 0;
    },
    { passive: true },
  );
  (function () {
    var mq = window.matchMedia("(min-width:901px)");
    function wide() {
      if (mq.matches) {
        try {
          if (open || state !== "closed") closeBar();
        } catch (_) {}
        clearLeaves();
        var L = document.getElementById("cfleaves");
        if (L) L.innerHTML = "";
      }
    }
    if (mq.addEventListener) mq.addEventListener("change", wide);
    else if (mq.addListener) mq.addListener(wide);
  })();
  window.__g = {
    setLvl: function (n) {
      lvl = n;
      hudLevel();
      bgPre();
      bgTo(n);
    },
    fly: function () {
      startFly(x + 30, 150);
    },
    flyInfo: function () {
      return { fly: fly, t: flyT, lift: lift, n: fcoins.length };
    },
    setFlyT: function (v) {
      flyT = v;
    },
    setLift: function (v) {
      ltgt = v;
    },
    tomato: function () {
      tomatoSplash();
    },
    rankOld: function () {
      showRankOld();
    },
    rank: function () {
      showRank();
    },
    rankPick: function () {
      showRank(true);
    },
    spawnSp: function (k) {
      spawn(false, k);
    },
    lives: function () {
      return miss;
    },
    big: function () {
      return bigK;
    },
    lose: lose,
    addPts: function (n) {
      addPoints(n, x, 100);
    },
    bag: function () {
      spawn(true);
    },
    lvl: function () {
      return lvl;
    },
    stars: function () {
      return stars;
    },
    next: nextLevel,
    open: openBar,
    state: function () {
      return state;
    },
    score: function () {
      return score;
    },
    coins: function () {
      return coins;
    },
    setTx: function (v) {
      tx = v;
      dragging = false;
    },
    pig: function () {
      return x;
    },
    choose: choose,
  };
})();

/* ===== Painel de ajuste da estrela cadente (só com ?cfstar=1 na URL) ===== */
(function cfStarPanel() {
  if (!/[?&]cfstar=1/.test(location.search)) return;
  var DEF = JSON.parse(JSON.stringify(window.CF_STAR_DEF || {})),
    BASE = { sx: 695, sy: -140, ex: -300, ey: 175, pass: 1, fade: 1.4, loop: 9, delay: 2.35, head: 1.2, dot: 2.5, n: 35 },
    cfg = DEF,
    F = [
      ["sx", "Início X (→ direita)", -300, 1400, 5],
      ["sy", "Início Y (↓ baixo)", -700, 700, 5],
      ["ex", "Fim X", -300, 1400, 5],
      ["ey", "Fim Y", -700, 700, 5],
      ["pass", "Duração da passada (s)", 0.3, 5, 0.05],
      ["fade", "Tempo p/ rastro apagar (s)", 0.1, 5, 0.05],
      ["head", "Tamanho da estrela", 0.3, 3, 0.1],
      ["dot", "Espessura do rastro", 0.8, 6, 0.1],
      ["n", "Pontos do rastro", 5, 80, 1],
      ["delay", "Espera antes de passar (s)", 0, 6, 0.05],
      ["loop", "Repete a cada (s)", 3, 20, 0.5],
    ],
    p = document.createElement("div");
  p.style.cssText =
    "position:fixed;right:0;top:0;bottom:0;width:250px;overflow:auto;z-index:2147483000;background:rgba(10,15,30,.94);color:#fff;font:12px/1.3 system-ui,sans-serif;padding:10px;box-sizing:border-box";
  var h = '<b style="font-size:14px">Estrela cadente</b><div style="opacity:.6;margin:2px 0 8px">1 unidade = 0,5 px × escala. Origem = centro da lua.</div>';
  F.forEach(function (f) {
    h +=
      '<div style="margin:7px 0"><div style="display:flex;justify-content:space-between"><span>' +
      f[1] +
      '</span><b id="cfsv_' +
      f[0] +
      '"></b></div><input type="range" data-k="' +
      f[0] +
      '" min="' +
      f[2] +
      '" max="' +
      f[3] +
      '" step="' +
      f[4] +
      '" style="width:100%"></div>';
  });
  h +=
    '<button id="cfs_play" style="width:100%;margin-top:8px;padding:8px;font-weight:700">▶ Tocar de novo</button>' +
    '<button id="cfs_copy" style="width:100%;margin-top:6px;padding:8px;font-weight:700">Copiar valores</button>' +
    '<button id="cfs_rst" style="width:100%;margin-top:6px;padding:6px">Voltar ao padrão</button>' +
    '<button id="cfs_rl" style="width:100%;margin-top:6px;padding:6px">Recarregar cena</button>' +
    '<textarea id="cfs_txt" readonly style="width:100%;height:70px;margin-top:8px;font:11px monospace"></textarea>';
  p.innerHTML = h;
  /* empurra a página para a esquerda, para o painel ficar ao lado do jogo e não por cima */
  var stl = document.createElement("style");
  stl.textContent = "html{margin-right:250px !important;background:#0a0f1e}body{position:relative !important}";
  document.head.appendChild(stl);
  document.body.appendChild(p);
  function show() {
    F.forEach(function (f) {
      var el = p.querySelector('input[data-k="' + f[0] + '"]');
      el.value = cfg[f[0]];
      p.querySelector("#cfsv_" + f[0]).textContent = cfg[f[0]];
    });
    p.querySelector("#cfs_txt").value = JSON.stringify(cfg);
  }
  function go() {
    try {
      localStorage.setItem("cf_star", JSON.stringify(cfg));
    } catch (_) {}
    if (window.__cfStarApply) window.__cfStarApply(cfg);
    show();
  }
  [].forEach.call(p.querySelectorAll("input[type=range]"), function (el) {
    el.addEventListener("input", function () {
      cfg[el.getAttribute("data-k")] = +el.value;
      go();
    });
  });
  p.querySelector("#cfs_play").onclick = go;
  p.querySelector("#cfs_rst").onclick = function () {
    for (var k in BASE) cfg[k] = BASE[k];
    go();
  };
  p.querySelector("#cfs_rl").onclick = function () {
    location.reload();
  };
  p.querySelector("#cfs_copy").onclick = function () {
    var t = JSON.stringify(cfg);
    try {
      navigator.clipboard.writeText(t);
    } catch (_) {}
    var ta = p.querySelector("#cfs_txt");
    ta.value = t;
    ta.select();
  };
  ["pointerdown", "pointerup", "click", "touchstart"].forEach(function (ev) {
    p.addEventListener(ev, function (e) {
      e.stopPropagation();
    });
  });
  show();
  /* abre o jogo sozinho (só funciona com a janela < 900px) */
  setTimeout(function () {
    var b = document.getElementById("cfplay");
    if (b && getComputedStyle(b).display !== "none") b.click();
  }, 700);
})();
