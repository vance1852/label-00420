import DemoBlock from "../components/DemoBlock.vue";
const basicCode = `<template>
  <sim-tag>标签一</sim-tag>
  <sim-tag type="success">标签二</sim-tag>
  <sim-tag type="info">标签三</sim-tag>
  <sim-tag type="warning">标签四</sim-tag>
  <sim-tag type="danger">标签五</sim-tag>
</template>`;
const closableCode = `<template>
  <sim-tag closable>标签一</sim-tag>
  <sim-tag type="success" closable>标签二</sim-tag>
  <sim-tag type="info" closable>标签三</sim-tag>
  <sim-tag type="warning" closable>标签四</sim-tag>
  <sim-tag type="danger" closable>标签五</sim-tag>
</template>`;
const sizeCode = `<template>
  <sim-tag size="large">大型标签</sim-tag>
  <sim-tag>默认标签</sim-tag>
  <sim-tag size="small">小型标签</sim-tag>
</template>`;
const themeCode = `<template>
  <!-- Dark 主题 -->
  <sim-tag effect="dark">标签一</sim-tag>
  <sim-tag type="success" effect="dark">标签二</sim-tag>
  
  <!-- Light 主题 -->
  <sim-tag effect="light">标签一</sim-tag>
  <sim-tag type="success" effect="light">标签二</sim-tag>
  
  <!-- Plain 主题 -->
  <sim-tag effect="plain">标签一</sim-tag>
  <sim-tag type="success" effect="plain">标签二</sim-tag>
</template>`;
const roundCode = `<template>
  <sim-tag round>标签一</sim-tag>
  <sim-tag type="success" round>标签二</sim-tag>
  <sim-tag type="info" round>标签三</sim-tag>
</template>`;
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "tag-demo" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "page-header" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.h1, __VLS_intrinsicElements.h1)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({
    ...{ class: "section-title" },
});
/** @type {[typeof DemoBlock, typeof DemoBlock, ]} */ ;
// @ts-ignore
const __VLS_0 = __VLS_asFunctionalComponent(DemoBlock, new DemoBlock({
    description: "由 type 属性来选择标签的类型",
    code: (__VLS_ctx.basicCode),
    lang: "vue",
}));
const __VLS_1 = __VLS_0({
    description: "由 type 属性来选择标签的类型",
    code: (__VLS_ctx.basicCode),
    lang: "vue",
}, ...__VLS_functionalComponentArgsRest(__VLS_0));
__VLS_2.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "demo-row" },
});
const __VLS_3 = {}.SimTag;
/** @type {[typeof __VLS_components.SimTag, typeof __VLS_components.simTag, typeof __VLS_components.SimTag, typeof __VLS_components.simTag, ]} */ ;
// @ts-ignore
const __VLS_4 = __VLS_asFunctionalComponent(__VLS_3, new __VLS_3({}));
const __VLS_5 = __VLS_4({}, ...__VLS_functionalComponentArgsRest(__VLS_4));
__VLS_6.slots.default;
var __VLS_6;
const __VLS_7 = {}.SimTag;
/** @type {[typeof __VLS_components.SimTag, typeof __VLS_components.simTag, typeof __VLS_components.SimTag, typeof __VLS_components.simTag, ]} */ ;
// @ts-ignore
const __VLS_8 = __VLS_asFunctionalComponent(__VLS_7, new __VLS_7({
    type: "success",
}));
const __VLS_9 = __VLS_8({
    type: "success",
}, ...__VLS_functionalComponentArgsRest(__VLS_8));
__VLS_10.slots.default;
var __VLS_10;
const __VLS_11 = {}.SimTag;
/** @type {[typeof __VLS_components.SimTag, typeof __VLS_components.simTag, typeof __VLS_components.SimTag, typeof __VLS_components.simTag, ]} */ ;
// @ts-ignore
const __VLS_12 = __VLS_asFunctionalComponent(__VLS_11, new __VLS_11({
    type: "info",
}));
const __VLS_13 = __VLS_12({
    type: "info",
}, ...__VLS_functionalComponentArgsRest(__VLS_12));
__VLS_14.slots.default;
var __VLS_14;
const __VLS_15 = {}.SimTag;
/** @type {[typeof __VLS_components.SimTag, typeof __VLS_components.simTag, typeof __VLS_components.SimTag, typeof __VLS_components.simTag, ]} */ ;
// @ts-ignore
const __VLS_16 = __VLS_asFunctionalComponent(__VLS_15, new __VLS_15({
    type: "warning",
}));
const __VLS_17 = __VLS_16({
    type: "warning",
}, ...__VLS_functionalComponentArgsRest(__VLS_16));
__VLS_18.slots.default;
var __VLS_18;
const __VLS_19 = {}.SimTag;
/** @type {[typeof __VLS_components.SimTag, typeof __VLS_components.simTag, typeof __VLS_components.SimTag, typeof __VLS_components.simTag, ]} */ ;
// @ts-ignore
const __VLS_20 = __VLS_asFunctionalComponent(__VLS_19, new __VLS_19({
    type: "danger",
}));
const __VLS_21 = __VLS_20({
    type: "danger",
}, ...__VLS_functionalComponentArgsRest(__VLS_20));
__VLS_22.slots.default;
var __VLS_22;
var __VLS_2;
__VLS_asFunctionalElement(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({
    ...{ class: "section-title" },
});
/** @type {[typeof DemoBlock, typeof DemoBlock, ]} */ ;
// @ts-ignore
const __VLS_23 = __VLS_asFunctionalComponent(DemoBlock, new DemoBlock({
    description: "设置 closable 属性可以定义一个可移除的标签",
    code: (__VLS_ctx.closableCode),
    lang: "vue",
}));
const __VLS_24 = __VLS_23({
    description: "设置 closable 属性可以定义一个可移除的标签",
    code: (__VLS_ctx.closableCode),
    lang: "vue",
}, ...__VLS_functionalComponentArgsRest(__VLS_23));
__VLS_25.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "demo-row" },
});
const __VLS_26 = {}.SimTag;
/** @type {[typeof __VLS_components.SimTag, typeof __VLS_components.simTag, typeof __VLS_components.SimTag, typeof __VLS_components.simTag, ]} */ ;
// @ts-ignore
const __VLS_27 = __VLS_asFunctionalComponent(__VLS_26, new __VLS_26({
    closable: true,
}));
const __VLS_28 = __VLS_27({
    closable: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_27));
__VLS_29.slots.default;
var __VLS_29;
const __VLS_30 = {}.SimTag;
/** @type {[typeof __VLS_components.SimTag, typeof __VLS_components.simTag, typeof __VLS_components.SimTag, typeof __VLS_components.simTag, ]} */ ;
// @ts-ignore
const __VLS_31 = __VLS_asFunctionalComponent(__VLS_30, new __VLS_30({
    type: "success",
    closable: true,
}));
const __VLS_32 = __VLS_31({
    type: "success",
    closable: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_31));
__VLS_33.slots.default;
var __VLS_33;
const __VLS_34 = {}.SimTag;
/** @type {[typeof __VLS_components.SimTag, typeof __VLS_components.simTag, typeof __VLS_components.SimTag, typeof __VLS_components.simTag, ]} */ ;
// @ts-ignore
const __VLS_35 = __VLS_asFunctionalComponent(__VLS_34, new __VLS_34({
    type: "info",
    closable: true,
}));
const __VLS_36 = __VLS_35({
    type: "info",
    closable: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_35));
__VLS_37.slots.default;
var __VLS_37;
const __VLS_38 = {}.SimTag;
/** @type {[typeof __VLS_components.SimTag, typeof __VLS_components.simTag, typeof __VLS_components.SimTag, typeof __VLS_components.simTag, ]} */ ;
// @ts-ignore
const __VLS_39 = __VLS_asFunctionalComponent(__VLS_38, new __VLS_38({
    type: "warning",
    closable: true,
}));
const __VLS_40 = __VLS_39({
    type: "warning",
    closable: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_39));
__VLS_41.slots.default;
var __VLS_41;
const __VLS_42 = {}.SimTag;
/** @type {[typeof __VLS_components.SimTag, typeof __VLS_components.simTag, typeof __VLS_components.SimTag, typeof __VLS_components.simTag, ]} */ ;
// @ts-ignore
const __VLS_43 = __VLS_asFunctionalComponent(__VLS_42, new __VLS_42({
    type: "danger",
    closable: true,
}));
const __VLS_44 = __VLS_43({
    type: "danger",
    closable: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_43));
__VLS_45.slots.default;
var __VLS_45;
var __VLS_25;
__VLS_asFunctionalElement(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({
    ...{ class: "section-title" },
});
/** @type {[typeof DemoBlock, typeof DemoBlock, ]} */ ;
// @ts-ignore
const __VLS_46 = __VLS_asFunctionalComponent(DemoBlock, new DemoBlock({
    description: "使用 size 属性来设置标签的大小",
    code: (__VLS_ctx.sizeCode),
    lang: "vue",
}));
const __VLS_47 = __VLS_46({
    description: "使用 size 属性来设置标签的大小",
    code: (__VLS_ctx.sizeCode),
    lang: "vue",
}, ...__VLS_functionalComponentArgsRest(__VLS_46));
__VLS_48.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "demo-row" },
});
const __VLS_49 = {}.SimTag;
/** @type {[typeof __VLS_components.SimTag, typeof __VLS_components.simTag, typeof __VLS_components.SimTag, typeof __VLS_components.simTag, ]} */ ;
// @ts-ignore
const __VLS_50 = __VLS_asFunctionalComponent(__VLS_49, new __VLS_49({
    size: "large",
}));
const __VLS_51 = __VLS_50({
    size: "large",
}, ...__VLS_functionalComponentArgsRest(__VLS_50));
__VLS_52.slots.default;
var __VLS_52;
const __VLS_53 = {}.SimTag;
/** @type {[typeof __VLS_components.SimTag, typeof __VLS_components.simTag, typeof __VLS_components.SimTag, typeof __VLS_components.simTag, ]} */ ;
// @ts-ignore
const __VLS_54 = __VLS_asFunctionalComponent(__VLS_53, new __VLS_53({}));
const __VLS_55 = __VLS_54({}, ...__VLS_functionalComponentArgsRest(__VLS_54));
__VLS_56.slots.default;
var __VLS_56;
const __VLS_57 = {}.SimTag;
/** @type {[typeof __VLS_components.SimTag, typeof __VLS_components.simTag, typeof __VLS_components.SimTag, typeof __VLS_components.simTag, ]} */ ;
// @ts-ignore
const __VLS_58 = __VLS_asFunctionalComponent(__VLS_57, new __VLS_57({
    size: "small",
}));
const __VLS_59 = __VLS_58({
    size: "small",
}, ...__VLS_functionalComponentArgsRest(__VLS_58));
__VLS_60.slots.default;
var __VLS_60;
var __VLS_48;
__VLS_asFunctionalElement(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({
    ...{ class: "section-title" },
});
/** @type {[typeof DemoBlock, typeof DemoBlock, ]} */ ;
// @ts-ignore
const __VLS_61 = __VLS_asFunctionalComponent(DemoBlock, new DemoBlock({
    description: "通过 effect 属性来改变主题",
    code: (__VLS_ctx.themeCode),
    lang: "vue",
}));
const __VLS_62 = __VLS_61({
    description: "通过 effect 属性来改变主题",
    code: (__VLS_ctx.themeCode),
    lang: "vue",
}, ...__VLS_functionalComponentArgsRest(__VLS_61));
__VLS_63.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({
    ...{ style: {} },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "demo-row" },
});
const __VLS_64 = {}.SimTag;
/** @type {[typeof __VLS_components.SimTag, typeof __VLS_components.simTag, typeof __VLS_components.SimTag, typeof __VLS_components.simTag, ]} */ ;
// @ts-ignore
const __VLS_65 = __VLS_asFunctionalComponent(__VLS_64, new __VLS_64({
    effect: "dark",
}));
const __VLS_66 = __VLS_65({
    effect: "dark",
}, ...__VLS_functionalComponentArgsRest(__VLS_65));
__VLS_67.slots.default;
var __VLS_67;
const __VLS_68 = {}.SimTag;
/** @type {[typeof __VLS_components.SimTag, typeof __VLS_components.simTag, typeof __VLS_components.SimTag, typeof __VLS_components.simTag, ]} */ ;
// @ts-ignore
const __VLS_69 = __VLS_asFunctionalComponent(__VLS_68, new __VLS_68({
    type: "success",
    effect: "dark",
}));
const __VLS_70 = __VLS_69({
    type: "success",
    effect: "dark",
}, ...__VLS_functionalComponentArgsRest(__VLS_69));
__VLS_71.slots.default;
var __VLS_71;
const __VLS_72 = {}.SimTag;
/** @type {[typeof __VLS_components.SimTag, typeof __VLS_components.simTag, typeof __VLS_components.SimTag, typeof __VLS_components.simTag, ]} */ ;
// @ts-ignore
const __VLS_73 = __VLS_asFunctionalComponent(__VLS_72, new __VLS_72({
    type: "info",
    effect: "dark",
}));
const __VLS_74 = __VLS_73({
    type: "info",
    effect: "dark",
}, ...__VLS_functionalComponentArgsRest(__VLS_73));
__VLS_75.slots.default;
var __VLS_75;
const __VLS_76 = {}.SimTag;
/** @type {[typeof __VLS_components.SimTag, typeof __VLS_components.simTag, typeof __VLS_components.SimTag, typeof __VLS_components.simTag, ]} */ ;
// @ts-ignore
const __VLS_77 = __VLS_asFunctionalComponent(__VLS_76, new __VLS_76({
    type: "warning",
    effect: "dark",
}));
const __VLS_78 = __VLS_77({
    type: "warning",
    effect: "dark",
}, ...__VLS_functionalComponentArgsRest(__VLS_77));
__VLS_79.slots.default;
var __VLS_79;
const __VLS_80 = {}.SimTag;
/** @type {[typeof __VLS_components.SimTag, typeof __VLS_components.simTag, typeof __VLS_components.SimTag, typeof __VLS_components.simTag, ]} */ ;
// @ts-ignore
const __VLS_81 = __VLS_asFunctionalComponent(__VLS_80, new __VLS_80({
    type: "danger",
    effect: "dark",
}));
const __VLS_82 = __VLS_81({
    type: "danger",
    effect: "dark",
}, ...__VLS_functionalComponentArgsRest(__VLS_81));
__VLS_83.slots.default;
var __VLS_83;
__VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({
    ...{ style: {} },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "demo-row" },
});
const __VLS_84 = {}.SimTag;
/** @type {[typeof __VLS_components.SimTag, typeof __VLS_components.simTag, typeof __VLS_components.SimTag, typeof __VLS_components.simTag, ]} */ ;
// @ts-ignore
const __VLS_85 = __VLS_asFunctionalComponent(__VLS_84, new __VLS_84({
    effect: "light",
}));
const __VLS_86 = __VLS_85({
    effect: "light",
}, ...__VLS_functionalComponentArgsRest(__VLS_85));
__VLS_87.slots.default;
var __VLS_87;
const __VLS_88 = {}.SimTag;
/** @type {[typeof __VLS_components.SimTag, typeof __VLS_components.simTag, typeof __VLS_components.SimTag, typeof __VLS_components.simTag, ]} */ ;
// @ts-ignore
const __VLS_89 = __VLS_asFunctionalComponent(__VLS_88, new __VLS_88({
    type: "success",
    effect: "light",
}));
const __VLS_90 = __VLS_89({
    type: "success",
    effect: "light",
}, ...__VLS_functionalComponentArgsRest(__VLS_89));
__VLS_91.slots.default;
var __VLS_91;
const __VLS_92 = {}.SimTag;
/** @type {[typeof __VLS_components.SimTag, typeof __VLS_components.simTag, typeof __VLS_components.SimTag, typeof __VLS_components.simTag, ]} */ ;
// @ts-ignore
const __VLS_93 = __VLS_asFunctionalComponent(__VLS_92, new __VLS_92({
    type: "info",
    effect: "light",
}));
const __VLS_94 = __VLS_93({
    type: "info",
    effect: "light",
}, ...__VLS_functionalComponentArgsRest(__VLS_93));
__VLS_95.slots.default;
var __VLS_95;
const __VLS_96 = {}.SimTag;
/** @type {[typeof __VLS_components.SimTag, typeof __VLS_components.simTag, typeof __VLS_components.SimTag, typeof __VLS_components.simTag, ]} */ ;
// @ts-ignore
const __VLS_97 = __VLS_asFunctionalComponent(__VLS_96, new __VLS_96({
    type: "warning",
    effect: "light",
}));
const __VLS_98 = __VLS_97({
    type: "warning",
    effect: "light",
}, ...__VLS_functionalComponentArgsRest(__VLS_97));
__VLS_99.slots.default;
var __VLS_99;
const __VLS_100 = {}.SimTag;
/** @type {[typeof __VLS_components.SimTag, typeof __VLS_components.simTag, typeof __VLS_components.SimTag, typeof __VLS_components.simTag, ]} */ ;
// @ts-ignore
const __VLS_101 = __VLS_asFunctionalComponent(__VLS_100, new __VLS_100({
    type: "danger",
    effect: "light",
}));
const __VLS_102 = __VLS_101({
    type: "danger",
    effect: "light",
}, ...__VLS_functionalComponentArgsRest(__VLS_101));
__VLS_103.slots.default;
var __VLS_103;
__VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({
    ...{ style: {} },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "demo-row" },
});
const __VLS_104 = {}.SimTag;
/** @type {[typeof __VLS_components.SimTag, typeof __VLS_components.simTag, typeof __VLS_components.SimTag, typeof __VLS_components.simTag, ]} */ ;
// @ts-ignore
const __VLS_105 = __VLS_asFunctionalComponent(__VLS_104, new __VLS_104({
    effect: "plain",
}));
const __VLS_106 = __VLS_105({
    effect: "plain",
}, ...__VLS_functionalComponentArgsRest(__VLS_105));
__VLS_107.slots.default;
var __VLS_107;
const __VLS_108 = {}.SimTag;
/** @type {[typeof __VLS_components.SimTag, typeof __VLS_components.simTag, typeof __VLS_components.SimTag, typeof __VLS_components.simTag, ]} */ ;
// @ts-ignore
const __VLS_109 = __VLS_asFunctionalComponent(__VLS_108, new __VLS_108({
    type: "success",
    effect: "plain",
}));
const __VLS_110 = __VLS_109({
    type: "success",
    effect: "plain",
}, ...__VLS_functionalComponentArgsRest(__VLS_109));
__VLS_111.slots.default;
var __VLS_111;
const __VLS_112 = {}.SimTag;
/** @type {[typeof __VLS_components.SimTag, typeof __VLS_components.simTag, typeof __VLS_components.SimTag, typeof __VLS_components.simTag, ]} */ ;
// @ts-ignore
const __VLS_113 = __VLS_asFunctionalComponent(__VLS_112, new __VLS_112({
    type: "info",
    effect: "plain",
}));
const __VLS_114 = __VLS_113({
    type: "info",
    effect: "plain",
}, ...__VLS_functionalComponentArgsRest(__VLS_113));
__VLS_115.slots.default;
var __VLS_115;
const __VLS_116 = {}.SimTag;
/** @type {[typeof __VLS_components.SimTag, typeof __VLS_components.simTag, typeof __VLS_components.SimTag, typeof __VLS_components.simTag, ]} */ ;
// @ts-ignore
const __VLS_117 = __VLS_asFunctionalComponent(__VLS_116, new __VLS_116({
    type: "warning",
    effect: "plain",
}));
const __VLS_118 = __VLS_117({
    type: "warning",
    effect: "plain",
}, ...__VLS_functionalComponentArgsRest(__VLS_117));
__VLS_119.slots.default;
var __VLS_119;
const __VLS_120 = {}.SimTag;
/** @type {[typeof __VLS_components.SimTag, typeof __VLS_components.simTag, typeof __VLS_components.SimTag, typeof __VLS_components.simTag, ]} */ ;
// @ts-ignore
const __VLS_121 = __VLS_asFunctionalComponent(__VLS_120, new __VLS_120({
    type: "danger",
    effect: "plain",
}));
const __VLS_122 = __VLS_121({
    type: "danger",
    effect: "plain",
}, ...__VLS_functionalComponentArgsRest(__VLS_121));
__VLS_123.slots.default;
var __VLS_123;
var __VLS_63;
__VLS_asFunctionalElement(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({
    ...{ class: "section-title" },
});
/** @type {[typeof DemoBlock, typeof DemoBlock, ]} */ ;
// @ts-ignore
const __VLS_124 = __VLS_asFunctionalComponent(DemoBlock, new DemoBlock({
    description: "设置 round 属性可以使标签变为圆形",
    code: (__VLS_ctx.roundCode),
    lang: "vue",
}));
const __VLS_125 = __VLS_124({
    description: "设置 round 属性可以使标签变为圆形",
    code: (__VLS_ctx.roundCode),
    lang: "vue",
}, ...__VLS_functionalComponentArgsRest(__VLS_124));
__VLS_126.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "demo-row" },
});
const __VLS_127 = {}.SimTag;
/** @type {[typeof __VLS_components.SimTag, typeof __VLS_components.simTag, typeof __VLS_components.SimTag, typeof __VLS_components.simTag, ]} */ ;
// @ts-ignore
const __VLS_128 = __VLS_asFunctionalComponent(__VLS_127, new __VLS_127({
    round: true,
}));
const __VLS_129 = __VLS_128({
    round: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_128));
__VLS_130.slots.default;
var __VLS_130;
const __VLS_131 = {}.SimTag;
/** @type {[typeof __VLS_components.SimTag, typeof __VLS_components.simTag, typeof __VLS_components.SimTag, typeof __VLS_components.simTag, ]} */ ;
// @ts-ignore
const __VLS_132 = __VLS_asFunctionalComponent(__VLS_131, new __VLS_131({
    type: "success",
    round: true,
}));
const __VLS_133 = __VLS_132({
    type: "success",
    round: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_132));
__VLS_134.slots.default;
var __VLS_134;
const __VLS_135 = {}.SimTag;
/** @type {[typeof __VLS_components.SimTag, typeof __VLS_components.simTag, typeof __VLS_components.SimTag, typeof __VLS_components.simTag, ]} */ ;
// @ts-ignore
const __VLS_136 = __VLS_asFunctionalComponent(__VLS_135, new __VLS_135({
    type: "info",
    round: true,
}));
const __VLS_137 = __VLS_136({
    type: "info",
    round: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_136));
__VLS_138.slots.default;
var __VLS_138;
const __VLS_139 = {}.SimTag;
/** @type {[typeof __VLS_components.SimTag, typeof __VLS_components.simTag, typeof __VLS_components.SimTag, typeof __VLS_components.simTag, ]} */ ;
// @ts-ignore
const __VLS_140 = __VLS_asFunctionalComponent(__VLS_139, new __VLS_139({
    type: "warning",
    round: true,
}));
const __VLS_141 = __VLS_140({
    type: "warning",
    round: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_140));
__VLS_142.slots.default;
var __VLS_142;
const __VLS_143 = {}.SimTag;
/** @type {[typeof __VLS_components.SimTag, typeof __VLS_components.simTag, typeof __VLS_components.SimTag, typeof __VLS_components.simTag, ]} */ ;
// @ts-ignore
const __VLS_144 = __VLS_asFunctionalComponent(__VLS_143, new __VLS_143({
    type: "danger",
    round: true,
}));
const __VLS_145 = __VLS_144({
    type: "danger",
    round: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_144));
__VLS_146.slots.default;
var __VLS_146;
var __VLS_126;
__VLS_asFunctionalElement(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({
    ...{ class: "section-title" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.h3, __VLS_intrinsicElements.h3)({
    ...{ style: {} },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.table, __VLS_intrinsicElements.table)({
    ...{ class: "api-table" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.thead, __VLS_intrinsicElements.thead)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.tr, __VLS_intrinsicElements.tr)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.th, __VLS_intrinsicElements.th)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.th, __VLS_intrinsicElements.th)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.th, __VLS_intrinsicElements.th)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.th, __VLS_intrinsicElements.th)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.tbody, __VLS_intrinsicElements.tbody)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.tr, __VLS_intrinsicElements.tr)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.td, __VLS_intrinsicElements.td)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.code, __VLS_intrinsicElements.code)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.td, __VLS_intrinsicElements.td)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.td, __VLS_intrinsicElements.td)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
    ...{ class: "tag-type tag-type--string" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.td, __VLS_intrinsicElements.td)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.code, __VLS_intrinsicElements.code)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.tr, __VLS_intrinsicElements.tr)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.td, __VLS_intrinsicElements.td)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.code, __VLS_intrinsicElements.code)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.td, __VLS_intrinsicElements.td)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.td, __VLS_intrinsicElements.td)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
    ...{ class: "tag-type tag-type--boolean" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.td, __VLS_intrinsicElements.td)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.code, __VLS_intrinsicElements.code)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.tr, __VLS_intrinsicElements.tr)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.td, __VLS_intrinsicElements.td)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.code, __VLS_intrinsicElements.code)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.td, __VLS_intrinsicElements.td)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.td, __VLS_intrinsicElements.td)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
    ...{ class: "tag-type tag-type--string" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.td, __VLS_intrinsicElements.td)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.code, __VLS_intrinsicElements.code)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.tr, __VLS_intrinsicElements.tr)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.td, __VLS_intrinsicElements.td)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.code, __VLS_intrinsicElements.code)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.td, __VLS_intrinsicElements.td)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.td, __VLS_intrinsicElements.td)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
    ...{ class: "tag-type tag-type--string" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.td, __VLS_intrinsicElements.td)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.code, __VLS_intrinsicElements.code)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.tr, __VLS_intrinsicElements.tr)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.td, __VLS_intrinsicElements.td)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.code, __VLS_intrinsicElements.code)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.td, __VLS_intrinsicElements.td)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.td, __VLS_intrinsicElements.td)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
    ...{ class: "tag-type tag-type--boolean" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.td, __VLS_intrinsicElements.td)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.code, __VLS_intrinsicElements.code)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.h3, __VLS_intrinsicElements.h3)({
    ...{ style: {} },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.table, __VLS_intrinsicElements.table)({
    ...{ class: "api-table" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.thead, __VLS_intrinsicElements.thead)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.tr, __VLS_intrinsicElements.tr)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.th, __VLS_intrinsicElements.th)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.th, __VLS_intrinsicElements.th)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.th, __VLS_intrinsicElements.th)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.tbody, __VLS_intrinsicElements.tbody)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.tr, __VLS_intrinsicElements.tr)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.td, __VLS_intrinsicElements.td)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.code, __VLS_intrinsicElements.code)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.td, __VLS_intrinsicElements.td)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.td, __VLS_intrinsicElements.td)({});
/** @type {__VLS_StyleScopedClasses['tag-demo']} */ ;
/** @type {__VLS_StyleScopedClasses['page-header']} */ ;
/** @type {__VLS_StyleScopedClasses['section-title']} */ ;
/** @type {__VLS_StyleScopedClasses['demo-row']} */ ;
/** @type {__VLS_StyleScopedClasses['section-title']} */ ;
/** @type {__VLS_StyleScopedClasses['demo-row']} */ ;
/** @type {__VLS_StyleScopedClasses['section-title']} */ ;
/** @type {__VLS_StyleScopedClasses['demo-row']} */ ;
/** @type {__VLS_StyleScopedClasses['section-title']} */ ;
/** @type {__VLS_StyleScopedClasses['demo-row']} */ ;
/** @type {__VLS_StyleScopedClasses['demo-row']} */ ;
/** @type {__VLS_StyleScopedClasses['demo-row']} */ ;
/** @type {__VLS_StyleScopedClasses['section-title']} */ ;
/** @type {__VLS_StyleScopedClasses['demo-row']} */ ;
/** @type {__VLS_StyleScopedClasses['section-title']} */ ;
/** @type {__VLS_StyleScopedClasses['api-table']} */ ;
/** @type {__VLS_StyleScopedClasses['tag-type']} */ ;
/** @type {__VLS_StyleScopedClasses['tag-type--string']} */ ;
/** @type {__VLS_StyleScopedClasses['tag-type']} */ ;
/** @type {__VLS_StyleScopedClasses['tag-type--boolean']} */ ;
/** @type {__VLS_StyleScopedClasses['tag-type']} */ ;
/** @type {__VLS_StyleScopedClasses['tag-type--string']} */ ;
/** @type {__VLS_StyleScopedClasses['tag-type']} */ ;
/** @type {__VLS_StyleScopedClasses['tag-type--string']} */ ;
/** @type {__VLS_StyleScopedClasses['tag-type']} */ ;
/** @type {__VLS_StyleScopedClasses['tag-type--boolean']} */ ;
/** @type {__VLS_StyleScopedClasses['api-table']} */ ;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            DemoBlock: DemoBlock,
            basicCode: basicCode,
            closableCode: closableCode,
            sizeCode: sizeCode,
            themeCode: themeCode,
            roundCode: roundCode,
        };
    },
});
export default (await import('vue')).defineComponent({
    setup() {
        return {};
    },
});
; /* PartiallyEnd: #4569/main.vue */
//# sourceMappingURL=TagDemo.vue.js.map