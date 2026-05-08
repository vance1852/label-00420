import { ref } from "vue";
import DemoBlock from "../components/DemoBlock.vue";
const loading = ref(false);
const handleClick = () => {
    loading.value = true;
    setTimeout(() => {
        loading.value = false;
    }, 2000);
};
const basicCode = `<template>
  <sim-button>默认按钮</sim-button>
  <sim-button type="primary">主要按钮</sim-button>
  <sim-button type="success">成功按钮</sim-button>
  <sim-button type="warning">警告按钮</sim-button>
  <sim-button type="danger">危险按钮</sim-button>
  <sim-button type="info">信息按钮</sim-button>
</template>`;
const plainCode = `<template>
  <sim-button plain>朴素按钮</sim-button>
  <sim-button type="primary" plain>主要按钮</sim-button>
  <sim-button type="success" plain>成功按钮</sim-button>
  <sim-button type="warning" plain>警告按钮</sim-button>
  <sim-button type="danger" plain>危险按钮</sim-button>
</template>`;
const roundCode = `<template>
  <sim-button round>圆角按钮</sim-button>
  <sim-button type="primary" round>主要按钮</sim-button>
  <sim-button type="success" round>成功按钮</sim-button>
</template>`;
const sizeCode = `<template>
  <sim-button type="primary" size="large">大型按钮</sim-button>
  <sim-button type="primary">默认按钮</sim-button>
  <sim-button type="primary" size="small">小型按钮</sim-button>
</template>`;
const disabledCode = `<template>
  <sim-button disabled>禁用按钮</sim-button>
  <sim-button type="primary" disabled>主要按钮</sim-button>
</template>`;
const loadingCode = `<template>
  <sim-button type="primary" loading>加载中</sim-button>
  <sim-button type="success" :loading="loading" @click="handleClick">
    {{ loading ? '加载中' : '点击加载' }}
  </sim-button>
</template>

<script setup>
import { ref } from 'vue'

const loading = ref(false)

const handleClick = () => {
  loading.value = true
  setTimeout(() => {
    loading.value = false
  }, 2000)
}
<\/script>`;
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "button-demo" },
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
    description: "使用 type 属性来定义按钮的样式",
    code: (__VLS_ctx.basicCode),
    lang: "vue",
}));
const __VLS_1 = __VLS_0({
    description: "使用 type 属性来定义按钮的样式",
    code: (__VLS_ctx.basicCode),
    lang: "vue",
}, ...__VLS_functionalComponentArgsRest(__VLS_0));
__VLS_2.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "demo-row" },
});
const __VLS_3 = {}.SimButton;
/** @type {[typeof __VLS_components.SimButton, typeof __VLS_components.simButton, typeof __VLS_components.SimButton, typeof __VLS_components.simButton, ]} */ ;
// @ts-ignore
const __VLS_4 = __VLS_asFunctionalComponent(__VLS_3, new __VLS_3({}));
const __VLS_5 = __VLS_4({}, ...__VLS_functionalComponentArgsRest(__VLS_4));
__VLS_6.slots.default;
var __VLS_6;
const __VLS_7 = {}.SimButton;
/** @type {[typeof __VLS_components.SimButton, typeof __VLS_components.simButton, typeof __VLS_components.SimButton, typeof __VLS_components.simButton, ]} */ ;
// @ts-ignore
const __VLS_8 = __VLS_asFunctionalComponent(__VLS_7, new __VLS_7({
    type: "primary",
}));
const __VLS_9 = __VLS_8({
    type: "primary",
}, ...__VLS_functionalComponentArgsRest(__VLS_8));
__VLS_10.slots.default;
var __VLS_10;
const __VLS_11 = {}.SimButton;
/** @type {[typeof __VLS_components.SimButton, typeof __VLS_components.simButton, typeof __VLS_components.SimButton, typeof __VLS_components.simButton, ]} */ ;
// @ts-ignore
const __VLS_12 = __VLS_asFunctionalComponent(__VLS_11, new __VLS_11({
    type: "success",
}));
const __VLS_13 = __VLS_12({
    type: "success",
}, ...__VLS_functionalComponentArgsRest(__VLS_12));
__VLS_14.slots.default;
var __VLS_14;
const __VLS_15 = {}.SimButton;
/** @type {[typeof __VLS_components.SimButton, typeof __VLS_components.simButton, typeof __VLS_components.SimButton, typeof __VLS_components.simButton, ]} */ ;
// @ts-ignore
const __VLS_16 = __VLS_asFunctionalComponent(__VLS_15, new __VLS_15({
    type: "warning",
}));
const __VLS_17 = __VLS_16({
    type: "warning",
}, ...__VLS_functionalComponentArgsRest(__VLS_16));
__VLS_18.slots.default;
var __VLS_18;
const __VLS_19 = {}.SimButton;
/** @type {[typeof __VLS_components.SimButton, typeof __VLS_components.simButton, typeof __VLS_components.SimButton, typeof __VLS_components.simButton, ]} */ ;
// @ts-ignore
const __VLS_20 = __VLS_asFunctionalComponent(__VLS_19, new __VLS_19({
    type: "danger",
}));
const __VLS_21 = __VLS_20({
    type: "danger",
}, ...__VLS_functionalComponentArgsRest(__VLS_20));
__VLS_22.slots.default;
var __VLS_22;
const __VLS_23 = {}.SimButton;
/** @type {[typeof __VLS_components.SimButton, typeof __VLS_components.simButton, typeof __VLS_components.SimButton, typeof __VLS_components.simButton, ]} */ ;
// @ts-ignore
const __VLS_24 = __VLS_asFunctionalComponent(__VLS_23, new __VLS_23({
    type: "info",
}));
const __VLS_25 = __VLS_24({
    type: "info",
}, ...__VLS_functionalComponentArgsRest(__VLS_24));
__VLS_26.slots.default;
var __VLS_26;
var __VLS_2;
__VLS_asFunctionalElement(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({
    ...{ class: "section-title" },
});
/** @type {[typeof DemoBlock, typeof DemoBlock, ]} */ ;
// @ts-ignore
const __VLS_27 = __VLS_asFunctionalComponent(DemoBlock, new DemoBlock({
    description: "设置 plain 属性可以显示朴素按钮",
    code: (__VLS_ctx.plainCode),
    lang: "vue",
}));
const __VLS_28 = __VLS_27({
    description: "设置 plain 属性可以显示朴素按钮",
    code: (__VLS_ctx.plainCode),
    lang: "vue",
}, ...__VLS_functionalComponentArgsRest(__VLS_27));
__VLS_29.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "demo-row" },
});
const __VLS_30 = {}.SimButton;
/** @type {[typeof __VLS_components.SimButton, typeof __VLS_components.simButton, typeof __VLS_components.SimButton, typeof __VLS_components.simButton, ]} */ ;
// @ts-ignore
const __VLS_31 = __VLS_asFunctionalComponent(__VLS_30, new __VLS_30({
    plain: true,
}));
const __VLS_32 = __VLS_31({
    plain: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_31));
__VLS_33.slots.default;
var __VLS_33;
const __VLS_34 = {}.SimButton;
/** @type {[typeof __VLS_components.SimButton, typeof __VLS_components.simButton, typeof __VLS_components.SimButton, typeof __VLS_components.simButton, ]} */ ;
// @ts-ignore
const __VLS_35 = __VLS_asFunctionalComponent(__VLS_34, new __VLS_34({
    type: "primary",
    plain: true,
}));
const __VLS_36 = __VLS_35({
    type: "primary",
    plain: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_35));
__VLS_37.slots.default;
var __VLS_37;
const __VLS_38 = {}.SimButton;
/** @type {[typeof __VLS_components.SimButton, typeof __VLS_components.simButton, typeof __VLS_components.SimButton, typeof __VLS_components.simButton, ]} */ ;
// @ts-ignore
const __VLS_39 = __VLS_asFunctionalComponent(__VLS_38, new __VLS_38({
    type: "success",
    plain: true,
}));
const __VLS_40 = __VLS_39({
    type: "success",
    plain: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_39));
__VLS_41.slots.default;
var __VLS_41;
const __VLS_42 = {}.SimButton;
/** @type {[typeof __VLS_components.SimButton, typeof __VLS_components.simButton, typeof __VLS_components.SimButton, typeof __VLS_components.simButton, ]} */ ;
// @ts-ignore
const __VLS_43 = __VLS_asFunctionalComponent(__VLS_42, new __VLS_42({
    type: "warning",
    plain: true,
}));
const __VLS_44 = __VLS_43({
    type: "warning",
    plain: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_43));
__VLS_45.slots.default;
var __VLS_45;
const __VLS_46 = {}.SimButton;
/** @type {[typeof __VLS_components.SimButton, typeof __VLS_components.simButton, typeof __VLS_components.SimButton, typeof __VLS_components.simButton, ]} */ ;
// @ts-ignore
const __VLS_47 = __VLS_asFunctionalComponent(__VLS_46, new __VLS_46({
    type: "danger",
    plain: true,
}));
const __VLS_48 = __VLS_47({
    type: "danger",
    plain: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_47));
__VLS_49.slots.default;
var __VLS_49;
var __VLS_29;
__VLS_asFunctionalElement(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({
    ...{ class: "section-title" },
});
/** @type {[typeof DemoBlock, typeof DemoBlock, ]} */ ;
// @ts-ignore
const __VLS_50 = __VLS_asFunctionalComponent(DemoBlock, new DemoBlock({
    description: "设置 round 属性可以显示圆角按钮",
    code: (__VLS_ctx.roundCode),
    lang: "vue",
}));
const __VLS_51 = __VLS_50({
    description: "设置 round 属性可以显示圆角按钮",
    code: (__VLS_ctx.roundCode),
    lang: "vue",
}, ...__VLS_functionalComponentArgsRest(__VLS_50));
__VLS_52.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "demo-row" },
});
const __VLS_53 = {}.SimButton;
/** @type {[typeof __VLS_components.SimButton, typeof __VLS_components.simButton, typeof __VLS_components.SimButton, typeof __VLS_components.simButton, ]} */ ;
// @ts-ignore
const __VLS_54 = __VLS_asFunctionalComponent(__VLS_53, new __VLS_53({
    round: true,
}));
const __VLS_55 = __VLS_54({
    round: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_54));
__VLS_56.slots.default;
var __VLS_56;
const __VLS_57 = {}.SimButton;
/** @type {[typeof __VLS_components.SimButton, typeof __VLS_components.simButton, typeof __VLS_components.SimButton, typeof __VLS_components.simButton, ]} */ ;
// @ts-ignore
const __VLS_58 = __VLS_asFunctionalComponent(__VLS_57, new __VLS_57({
    type: "primary",
    round: true,
}));
const __VLS_59 = __VLS_58({
    type: "primary",
    round: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_58));
__VLS_60.slots.default;
var __VLS_60;
const __VLS_61 = {}.SimButton;
/** @type {[typeof __VLS_components.SimButton, typeof __VLS_components.simButton, typeof __VLS_components.SimButton, typeof __VLS_components.simButton, ]} */ ;
// @ts-ignore
const __VLS_62 = __VLS_asFunctionalComponent(__VLS_61, new __VLS_61({
    type: "success",
    round: true,
}));
const __VLS_63 = __VLS_62({
    type: "success",
    round: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_62));
__VLS_64.slots.default;
var __VLS_64;
const __VLS_65 = {}.SimButton;
/** @type {[typeof __VLS_components.SimButton, typeof __VLS_components.simButton, typeof __VLS_components.SimButton, typeof __VLS_components.simButton, ]} */ ;
// @ts-ignore
const __VLS_66 = __VLS_asFunctionalComponent(__VLS_65, new __VLS_65({
    type: "warning",
    round: true,
}));
const __VLS_67 = __VLS_66({
    type: "warning",
    round: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_66));
__VLS_68.slots.default;
var __VLS_68;
const __VLS_69 = {}.SimButton;
/** @type {[typeof __VLS_components.SimButton, typeof __VLS_components.simButton, typeof __VLS_components.SimButton, typeof __VLS_components.simButton, ]} */ ;
// @ts-ignore
const __VLS_70 = __VLS_asFunctionalComponent(__VLS_69, new __VLS_69({
    type: "danger",
    round: true,
}));
const __VLS_71 = __VLS_70({
    type: "danger",
    round: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_70));
__VLS_72.slots.default;
var __VLS_72;
var __VLS_52;
__VLS_asFunctionalElement(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({
    ...{ class: "section-title" },
});
/** @type {[typeof DemoBlock, typeof DemoBlock, ]} */ ;
// @ts-ignore
const __VLS_73 = __VLS_asFunctionalComponent(DemoBlock, new DemoBlock({
    description: "使用 size 属性来定义按钮的尺寸",
    code: (__VLS_ctx.sizeCode),
    lang: "vue",
}));
const __VLS_74 = __VLS_73({
    description: "使用 size 属性来定义按钮的尺寸",
    code: (__VLS_ctx.sizeCode),
    lang: "vue",
}, ...__VLS_functionalComponentArgsRest(__VLS_73));
__VLS_75.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "demo-row" },
});
const __VLS_76 = {}.SimButton;
/** @type {[typeof __VLS_components.SimButton, typeof __VLS_components.simButton, typeof __VLS_components.SimButton, typeof __VLS_components.simButton, ]} */ ;
// @ts-ignore
const __VLS_77 = __VLS_asFunctionalComponent(__VLS_76, new __VLS_76({
    type: "primary",
    size: "large",
}));
const __VLS_78 = __VLS_77({
    type: "primary",
    size: "large",
}, ...__VLS_functionalComponentArgsRest(__VLS_77));
__VLS_79.slots.default;
var __VLS_79;
const __VLS_80 = {}.SimButton;
/** @type {[typeof __VLS_components.SimButton, typeof __VLS_components.simButton, typeof __VLS_components.SimButton, typeof __VLS_components.simButton, ]} */ ;
// @ts-ignore
const __VLS_81 = __VLS_asFunctionalComponent(__VLS_80, new __VLS_80({
    type: "primary",
}));
const __VLS_82 = __VLS_81({
    type: "primary",
}, ...__VLS_functionalComponentArgsRest(__VLS_81));
__VLS_83.slots.default;
var __VLS_83;
const __VLS_84 = {}.SimButton;
/** @type {[typeof __VLS_components.SimButton, typeof __VLS_components.simButton, typeof __VLS_components.SimButton, typeof __VLS_components.simButton, ]} */ ;
// @ts-ignore
const __VLS_85 = __VLS_asFunctionalComponent(__VLS_84, new __VLS_84({
    type: "primary",
    size: "small",
}));
const __VLS_86 = __VLS_85({
    type: "primary",
    size: "small",
}, ...__VLS_functionalComponentArgsRest(__VLS_85));
__VLS_87.slots.default;
var __VLS_87;
var __VLS_75;
__VLS_asFunctionalElement(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({
    ...{ class: "section-title" },
});
/** @type {[typeof DemoBlock, typeof DemoBlock, ]} */ ;
// @ts-ignore
const __VLS_88 = __VLS_asFunctionalComponent(DemoBlock, new DemoBlock({
    description: "使用 disabled 属性来定义按钮是否禁用",
    code: (__VLS_ctx.disabledCode),
    lang: "vue",
}));
const __VLS_89 = __VLS_88({
    description: "使用 disabled 属性来定义按钮是否禁用",
    code: (__VLS_ctx.disabledCode),
    lang: "vue",
}, ...__VLS_functionalComponentArgsRest(__VLS_88));
__VLS_90.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "demo-row" },
});
const __VLS_91 = {}.SimButton;
/** @type {[typeof __VLS_components.SimButton, typeof __VLS_components.simButton, typeof __VLS_components.SimButton, typeof __VLS_components.simButton, ]} */ ;
// @ts-ignore
const __VLS_92 = __VLS_asFunctionalComponent(__VLS_91, new __VLS_91({
    disabled: true,
}));
const __VLS_93 = __VLS_92({
    disabled: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_92));
__VLS_94.slots.default;
var __VLS_94;
const __VLS_95 = {}.SimButton;
/** @type {[typeof __VLS_components.SimButton, typeof __VLS_components.simButton, typeof __VLS_components.SimButton, typeof __VLS_components.simButton, ]} */ ;
// @ts-ignore
const __VLS_96 = __VLS_asFunctionalComponent(__VLS_95, new __VLS_95({
    type: "primary",
    disabled: true,
}));
const __VLS_97 = __VLS_96({
    type: "primary",
    disabled: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_96));
__VLS_98.slots.default;
var __VLS_98;
const __VLS_99 = {}.SimButton;
/** @type {[typeof __VLS_components.SimButton, typeof __VLS_components.simButton, typeof __VLS_components.SimButton, typeof __VLS_components.simButton, ]} */ ;
// @ts-ignore
const __VLS_100 = __VLS_asFunctionalComponent(__VLS_99, new __VLS_99({
    type: "success",
    disabled: true,
}));
const __VLS_101 = __VLS_100({
    type: "success",
    disabled: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_100));
__VLS_102.slots.default;
var __VLS_102;
var __VLS_90;
__VLS_asFunctionalElement(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({
    ...{ class: "section-title" },
});
/** @type {[typeof DemoBlock, typeof DemoBlock, ]} */ ;
// @ts-ignore
const __VLS_103 = __VLS_asFunctionalComponent(DemoBlock, new DemoBlock({
    description: "设置 loading 属性可以显示加载状态",
    code: (__VLS_ctx.loadingCode),
    lang: "vue",
}));
const __VLS_104 = __VLS_103({
    description: "设置 loading 属性可以显示加载状态",
    code: (__VLS_ctx.loadingCode),
    lang: "vue",
}, ...__VLS_functionalComponentArgsRest(__VLS_103));
__VLS_105.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "demo-row" },
});
const __VLS_106 = {}.SimButton;
/** @type {[typeof __VLS_components.SimButton, typeof __VLS_components.simButton, typeof __VLS_components.SimButton, typeof __VLS_components.simButton, ]} */ ;
// @ts-ignore
const __VLS_107 = __VLS_asFunctionalComponent(__VLS_106, new __VLS_106({
    type: "primary",
    loading: true,
}));
const __VLS_108 = __VLS_107({
    type: "primary",
    loading: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_107));
__VLS_109.slots.default;
var __VLS_109;
const __VLS_110 = {}.SimButton;
/** @type {[typeof __VLS_components.SimButton, typeof __VLS_components.simButton, typeof __VLS_components.SimButton, typeof __VLS_components.simButton, ]} */ ;
// @ts-ignore
const __VLS_111 = __VLS_asFunctionalComponent(__VLS_110, new __VLS_110({
    ...{ 'onClick': {} },
    type: "success",
    loading: (__VLS_ctx.loading),
}));
const __VLS_112 = __VLS_111({
    ...{ 'onClick': {} },
    type: "success",
    loading: (__VLS_ctx.loading),
}, ...__VLS_functionalComponentArgsRest(__VLS_111));
let __VLS_114;
let __VLS_115;
let __VLS_116;
const __VLS_117 = {
    onClick: (__VLS_ctx.handleClick)
};
__VLS_113.slots.default;
(__VLS_ctx.loading ? "加载中" : "点击加载");
var __VLS_113;
var __VLS_105;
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
    ...{ class: "tag-type tag-type--boolean" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.td, __VLS_intrinsicElements.td)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.code, __VLS_intrinsicElements.code)({});
/** @type {__VLS_StyleScopedClasses['button-demo']} */ ;
/** @type {__VLS_StyleScopedClasses['page-header']} */ ;
/** @type {__VLS_StyleScopedClasses['section-title']} */ ;
/** @type {__VLS_StyleScopedClasses['demo-row']} */ ;
/** @type {__VLS_StyleScopedClasses['section-title']} */ ;
/** @type {__VLS_StyleScopedClasses['demo-row']} */ ;
/** @type {__VLS_StyleScopedClasses['section-title']} */ ;
/** @type {__VLS_StyleScopedClasses['demo-row']} */ ;
/** @type {__VLS_StyleScopedClasses['section-title']} */ ;
/** @type {__VLS_StyleScopedClasses['demo-row']} */ ;
/** @type {__VLS_StyleScopedClasses['section-title']} */ ;
/** @type {__VLS_StyleScopedClasses['demo-row']} */ ;
/** @type {__VLS_StyleScopedClasses['section-title']} */ ;
/** @type {__VLS_StyleScopedClasses['demo-row']} */ ;
/** @type {__VLS_StyleScopedClasses['section-title']} */ ;
/** @type {__VLS_StyleScopedClasses['api-table']} */ ;
/** @type {__VLS_StyleScopedClasses['tag-type']} */ ;
/** @type {__VLS_StyleScopedClasses['tag-type--string']} */ ;
/** @type {__VLS_StyleScopedClasses['tag-type']} */ ;
/** @type {__VLS_StyleScopedClasses['tag-type--string']} */ ;
/** @type {__VLS_StyleScopedClasses['tag-type']} */ ;
/** @type {__VLS_StyleScopedClasses['tag-type--boolean']} */ ;
/** @type {__VLS_StyleScopedClasses['tag-type']} */ ;
/** @type {__VLS_StyleScopedClasses['tag-type--boolean']} */ ;
/** @type {__VLS_StyleScopedClasses['tag-type']} */ ;
/** @type {__VLS_StyleScopedClasses['tag-type--boolean']} */ ;
/** @type {__VLS_StyleScopedClasses['tag-type']} */ ;
/** @type {__VLS_StyleScopedClasses['tag-type--boolean']} */ ;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            DemoBlock: DemoBlock,
            loading: loading,
            handleClick: handleClick,
            basicCode: basicCode,
            plainCode: plainCode,
            roundCode: roundCode,
            sizeCode: sizeCode,
            disabledCode: disabledCode,
            loadingCode: loadingCode,
        };
    },
});
export default (await import('vue')).defineComponent({
    setup() {
        return {};
    },
});
; /* PartiallyEnd: #4569/main.vue */
//# sourceMappingURL=ButtonDemo.vue.js.map