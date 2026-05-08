import DemoBlock from "../components/DemoBlock.vue";
const basicCode = `<template>
  <sim-card header="卡片标题">
    <p>卡片内容区域</p>
    <p>可以放置任意内容</p>
  </sim-card>
</template>`;
const simpleCode = `<template>
  <sim-card>
    <p>没有标题的简单卡片</p>
    <p>适合展示简单内容</p>
  </sim-card>
</template>`;
const shadowCode = `<template>
  <sim-card shadow="always">总是显示阴影</sim-card>
  <sim-card shadow="hover">悬停显示阴影</sim-card>
  <sim-card shadow="never">从不显示阴影</sim-card>
</template>`;
const customCode = `<template>
  <sim-card>
    <template #header>
      <div style="display: flex; justify-content: space-between;">
        <span>自定义头部</span>
        <sim-button type="primary" size="small">操作</sim-button>
      </div>
    </template>
    <p>卡片内容</p>
  </sim-card>
</template>`;
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "card-demo" },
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
    description: "包含标题、内容的基础卡片",
    code: (__VLS_ctx.basicCode),
    lang: "vue",
}));
const __VLS_1 = __VLS_0({
    description: "包含标题、内容的基础卡片",
    code: (__VLS_ctx.basicCode),
    lang: "vue",
}, ...__VLS_functionalComponentArgsRest(__VLS_0));
__VLS_2.slots.default;
const __VLS_3 = {}.SimCard;
/** @type {[typeof __VLS_components.SimCard, typeof __VLS_components.simCard, typeof __VLS_components.SimCard, typeof __VLS_components.simCard, ]} */ ;
// @ts-ignore
const __VLS_4 = __VLS_asFunctionalComponent(__VLS_3, new __VLS_3({
    header: "卡片标题",
    ...{ style: {} },
}));
const __VLS_5 = __VLS_4({
    header: "卡片标题",
    ...{ style: {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_4));
__VLS_6.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({});
var __VLS_6;
var __VLS_2;
__VLS_asFunctionalElement(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({
    ...{ class: "section-title" },
});
/** @type {[typeof DemoBlock, typeof DemoBlock, ]} */ ;
// @ts-ignore
const __VLS_7 = __VLS_asFunctionalComponent(DemoBlock, new DemoBlock({
    description: "卡片可以只有内容区域",
    code: (__VLS_ctx.simpleCode),
    lang: "vue",
}));
const __VLS_8 = __VLS_7({
    description: "卡片可以只有内容区域",
    code: (__VLS_ctx.simpleCode),
    lang: "vue",
}, ...__VLS_functionalComponentArgsRest(__VLS_7));
__VLS_9.slots.default;
const __VLS_10 = {}.SimCard;
/** @type {[typeof __VLS_components.SimCard, typeof __VLS_components.simCard, typeof __VLS_components.SimCard, typeof __VLS_components.simCard, ]} */ ;
// @ts-ignore
const __VLS_11 = __VLS_asFunctionalComponent(__VLS_10, new __VLS_10({
    ...{ style: {} },
}));
const __VLS_12 = __VLS_11({
    ...{ style: {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_11));
__VLS_13.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({});
var __VLS_13;
var __VLS_9;
__VLS_asFunctionalElement(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({
    ...{ class: "section-title" },
});
/** @type {[typeof DemoBlock, typeof DemoBlock, ]} */ ;
// @ts-ignore
const __VLS_14 = __VLS_asFunctionalComponent(DemoBlock, new DemoBlock({
    description: "通过 shadow 属性设置卡片阴影出现的时机",
    code: (__VLS_ctx.shadowCode),
    lang: "vue",
}));
const __VLS_15 = __VLS_14({
    description: "通过 shadow 属性设置卡片阴影出现的时机",
    code: (__VLS_ctx.shadowCode),
    lang: "vue",
}, ...__VLS_functionalComponentArgsRest(__VLS_14));
__VLS_16.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "demo-row" },
});
const __VLS_17 = {}.SimCard;
/** @type {[typeof __VLS_components.SimCard, typeof __VLS_components.simCard, typeof __VLS_components.SimCard, typeof __VLS_components.simCard, ]} */ ;
// @ts-ignore
const __VLS_18 = __VLS_asFunctionalComponent(__VLS_17, new __VLS_17({
    shadow: "always",
    ...{ style: {} },
}));
const __VLS_19 = __VLS_18({
    shadow: "always",
    ...{ style: {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_18));
__VLS_20.slots.default;
{
    const { header: __VLS_thisSlot } = __VLS_20.slots;
}
__VLS_asFunctionalElement(__VLS_intrinsicElements.code, __VLS_intrinsicElements.code)({});
var __VLS_20;
const __VLS_21 = {}.SimCard;
/** @type {[typeof __VLS_components.SimCard, typeof __VLS_components.simCard, typeof __VLS_components.SimCard, typeof __VLS_components.simCard, ]} */ ;
// @ts-ignore
const __VLS_22 = __VLS_asFunctionalComponent(__VLS_21, new __VLS_21({
    shadow: "hover",
    ...{ style: {} },
}));
const __VLS_23 = __VLS_22({
    shadow: "hover",
    ...{ style: {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_22));
__VLS_24.slots.default;
{
    const { header: __VLS_thisSlot } = __VLS_24.slots;
}
__VLS_asFunctionalElement(__VLS_intrinsicElements.code, __VLS_intrinsicElements.code)({});
var __VLS_24;
const __VLS_25 = {}.SimCard;
/** @type {[typeof __VLS_components.SimCard, typeof __VLS_components.simCard, typeof __VLS_components.SimCard, typeof __VLS_components.simCard, ]} */ ;
// @ts-ignore
const __VLS_26 = __VLS_asFunctionalComponent(__VLS_25, new __VLS_25({
    shadow: "never",
    ...{ style: {} },
}));
const __VLS_27 = __VLS_26({
    shadow: "never",
    ...{ style: {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_26));
__VLS_28.slots.default;
{
    const { header: __VLS_thisSlot } = __VLS_28.slots;
}
__VLS_asFunctionalElement(__VLS_intrinsicElements.code, __VLS_intrinsicElements.code)({});
var __VLS_28;
var __VLS_16;
__VLS_asFunctionalElement(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({
    ...{ class: "section-title" },
});
/** @type {[typeof DemoBlock, typeof DemoBlock, ]} */ ;
// @ts-ignore
const __VLS_29 = __VLS_asFunctionalComponent(DemoBlock, new DemoBlock({
    description: "通过 header 插槽自定义卡片头部",
    code: (__VLS_ctx.customCode),
    lang: "vue",
}));
const __VLS_30 = __VLS_29({
    description: "通过 header 插槽自定义卡片头部",
    code: (__VLS_ctx.customCode),
    lang: "vue",
}, ...__VLS_functionalComponentArgsRest(__VLS_29));
__VLS_31.slots.default;
const __VLS_32 = {}.SimCard;
/** @type {[typeof __VLS_components.SimCard, typeof __VLS_components.simCard, typeof __VLS_components.SimCard, typeof __VLS_components.simCard, ]} */ ;
// @ts-ignore
const __VLS_33 = __VLS_asFunctionalComponent(__VLS_32, new __VLS_32({
    ...{ style: {} },
}));
const __VLS_34 = __VLS_33({
    ...{ style: {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_33));
__VLS_35.slots.default;
{
    const { header: __VLS_thisSlot } = __VLS_35.slots;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ style: {} },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({});
    const __VLS_36 = {}.SimButton;
    /** @type {[typeof __VLS_components.SimButton, typeof __VLS_components.simButton, typeof __VLS_components.SimButton, typeof __VLS_components.simButton, ]} */ ;
    // @ts-ignore
    const __VLS_37 = __VLS_asFunctionalComponent(__VLS_36, new __VLS_36({
        type: "primary",
        size: "small",
    }));
    const __VLS_38 = __VLS_37({
        type: "primary",
        size: "small",
    }, ...__VLS_functionalComponentArgsRest(__VLS_37));
    __VLS_39.slots.default;
    var __VLS_39;
}
__VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({});
var __VLS_35;
var __VLS_31;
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
__VLS_asFunctionalElement(__VLS_intrinsicElements.tbody, __VLS_intrinsicElements.tbody)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.tr, __VLS_intrinsicElements.tr)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.td, __VLS_intrinsicElements.td)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.code, __VLS_intrinsicElements.code)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.td, __VLS_intrinsicElements.td)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.tr, __VLS_intrinsicElements.tr)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.td, __VLS_intrinsicElements.td)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.code, __VLS_intrinsicElements.code)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.td, __VLS_intrinsicElements.td)({});
/** @type {__VLS_StyleScopedClasses['card-demo']} */ ;
/** @type {__VLS_StyleScopedClasses['page-header']} */ ;
/** @type {__VLS_StyleScopedClasses['section-title']} */ ;
/** @type {__VLS_StyleScopedClasses['section-title']} */ ;
/** @type {__VLS_StyleScopedClasses['section-title']} */ ;
/** @type {__VLS_StyleScopedClasses['demo-row']} */ ;
/** @type {__VLS_StyleScopedClasses['section-title']} */ ;
/** @type {__VLS_StyleScopedClasses['section-title']} */ ;
/** @type {__VLS_StyleScopedClasses['api-table']} */ ;
/** @type {__VLS_StyleScopedClasses['tag-type']} */ ;
/** @type {__VLS_StyleScopedClasses['tag-type--string']} */ ;
/** @type {__VLS_StyleScopedClasses['tag-type']} */ ;
/** @type {__VLS_StyleScopedClasses['tag-type--string']} */ ;
/** @type {__VLS_StyleScopedClasses['tag-type']} */ ;
/** @type {__VLS_StyleScopedClasses['tag-type--string']} */ ;
/** @type {__VLS_StyleScopedClasses['api-table']} */ ;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            DemoBlock: DemoBlock,
            basicCode: basicCode,
            simpleCode: simpleCode,
            shadowCode: shadowCode,
            customCode: customCode,
        };
    },
});
export default (await import('vue')).defineComponent({
    setup() {
        return {};
    },
});
; /* PartiallyEnd: #4569/main.vue */
//# sourceMappingURL=CardDemo.vue.js.map