"use strict";(self.webpackChunk=self.webpackChunk||[]).push([[1348],{31348:function(b,i,e){e.d(i,{Z:function(){return _}});var p=e(75271),d=e(52676),n=e(82187),s=e(56965),t=s.ZP.div`
  height: ${r=>r.$height?`${r.$height}px`:"auto"};
  display: flex;
  padding-block: 0;
  justify-content: space-between;
  align-items: center;
`,l=s.ZP.div`
  border-radius: var(--border-radius-mini);
  overflow: hidden;

  &.bordered {
    border: 1px solid var(--ant-color-border);
  }
  &.borderless {
    border: none;
  }
  .code-pre {
    margin-bottom: 0;
  }
  .scrollbar {
    .slider {
      border-radius: 6px;
    }
  }
`,_=({headerHeight:r=40,header:o,children:h,variant:a="borderless",styles:c={}})=>(0,d.jsxs)(l,{style:{...c.wrapper},className:n({bordered:a==="bordered",borderless:a==="borderless"},"editor-wrap"),children:[o&&(0,d.jsx)(t,{$height:r,children:o}),(0,d.jsx)("div",{children:h})]})}}]);
