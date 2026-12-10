"use strict";

const pythonKeywords=new Set([
  "and","as","assert","async","await","break","case","class","continue","def","del","elif","else","except",
  "finally","for","from","global","if","import","in","is","lambda","match","nonlocal","not","or","pass",
  "raise","return","try","while","with","yield","True","False","None"
]);
const pythonBuiltins=new Set([
  "abs","all","any","bool","dict","enumerate","float","input","int","len","list","map","max","min",
  "print","range","reversed","set","sorted","str","sum","tuple","type","zip"
]);
const pythonParts=/(#[^\n]*|"""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$)|"(?:\\[^\n]|[^"\\\n])*(?:"|$)|'(?:\\[^\n]|[^'\\\n])*(?:'|$)|[\p{L}_][\p{L}\p{N}_]*|\b(?:0[xX][\da-fA-F_]+|0[bB][01_]+|0[oO][0-7_]+|\d[\d_]*(?:\.[\d_]+)?(?:[eE][+-]?[\d_]+)?)\b)/gu;

function pythonTokens(source) {
  const tokens=[];
  let offset=0;
  for (const match of source.matchAll(pythonParts)) {
    if (match.index>offset) tokens.push(["",source.slice(offset,match.index)]);
    const value=match[0];
    const kind=value[0]==="#"?"comment":
      value[0]==="'"||value[0]==='"'?"string":
      pythonKeywords.has(value)?"keyword":
      pythonBuiltins.has(value)?"builtin":
      /^\d/.test(value)?"number":"";
    tokens.push([kind,value]);
    offset=match.index+value.length;
  }
  if (offset<source.length) tokens.push(["",source.slice(offset)]);
  return tokens;
}

const pythonEditorView=(()=>{
  let painted;
  function sync() {
    const editor=document.querySelector("#code");
    const surface=document.querySelector("#codePaint");
    const lines=document.querySelector("#codeLines");
    surface.scrollTop=editor.scrollTop;
    surface.scrollLeft=editor.scrollLeft;
    lines.scrollTop=editor.scrollTop;
  }

  function refresh() {
    const editor=document.querySelector("#code");
    const value=editor.value;
    if (painted!==value) {
      const paint=document.querySelector("#codePaint");
      const lines=document.querySelector("#codeLines");
      painted=value;
      // Keep the real editor readable when unusually large pastes suspend highlighting.
      const enabled=value.length<=30000;
      document.querySelector("#codeSurface").classList.toggle("painted",enabled);
      paint.replaceChildren();
      lines.replaceChildren();
      if (!enabled) return;
      const rendered=document.createDocumentFragment();
      for (const [kind,text] of pythonTokens(value)) {
        if (!kind) {
          rendered.append(document.createTextNode(text));
          continue;
        }
        const span=document.createElement("span");
        span.className="py-"+kind;
        span.textContent=text;
        rendered.append(span);
      }
      rendered.append(document.createTextNode("\n"));
      paint.append(rendered);
      lines.textContent=Array.from({length:value.split("\n").length},(_,i)=>i+1).join("\n")+"\n";
    }
    sync();
  }

  return {refresh,sync};
})();
