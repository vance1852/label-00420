import DemoBlock from "../components/DemoBlock.vue";
const basicCode = `<template>
  <sim-alert title="成功提示" type="success" />
  <sim-alert title="消息提示" type="info" />
  <sim-alert title="警告提示" type="warning" />
  <sim-alert title="错误提示" type="error" />
</template>`;
const descCode = `<template>
  <sim-alert 
    title="成功提示" 
    type="success" 
    description="这是一段成功的描述信息，用于补充说明。"
  />
</template>`;
const iconCode = `<template>
  <sim-alert title="成功提示" type="success" show-icon />
  <sim-alert title="消息提示" type="info" show-icon />
  <sim-alert title="警告提示" type="warning" show-icon />
  <sim-alert title="错误提示" type="error" show-icon />
</template>`;
const centerCode = `<template>
  <sim-alert title="居中的成功提示" type="success" center show-icon />
</template>`;
const closableCode = `<template>
  <sim-alert title="可关闭的提示" type="info" />
  <sim-alert title="不可关闭的提示" type="info" :closable="false" />
</template>`;
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "alert-demo" },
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
    description: "Alert 组件提供四种类型，由 type 属性指定",
    code: (__VLS_ctx.basicCode),
    lang: "vue",
}));
const __VLS_1 = __VLS_0({
    description: "Alert 组件提供四种类型，由 type 属性指定",
    code: (__VLS_ctx.basicCode),
    lang: "vue",
}, ...__VLS_functionalComponentArgsRest(__VLS_0));
__VLS_2.slots.default;
const __VLS_3 = {}.SimAlert;
/** @type {[typeof __VLS_components.SimAlert, typeof __VLS_components.simAlert, ]} */ ;
// @ts-ignore
const __VLS_4 = __VLS_asFunctionalComponent(__VLS_3, new __VLS_3({
    title: "成功提示",
    type: "success",
    closable: (false),
}));
const __VLS_5 = __VLS_4({
    title: "成功提示",
    type: "success",
    closable: (false),
}, ...__VLS_functionalComponentArgsRest(__VLS_4));
const __VLS_7 = {}.SimAlert;
/** @type {[typeof __VLS_components.SimAlert, typeof __VLS_components.simAlert, ]} */ ;
// @ts-ignore
const __VLS_8 = __VLS_asFunctionalComponent(__VLS_7, new __VLS_7({
    title: "消息提示",
    type: "info",
    closable: (false),
}));
const __VLS_9 = __VLS_8({
    title: "消息提示",
    type: "info",
    closable: (false),
}, ...__VLS_functionalComponentArgsRest(__VLS_8));
const __VLS_11 = {}.SimAlert;
/** @type {[typeof __VLS_components.SimAlert, typeof __VLS_components.simAlert, ]} */ ;
// @ts-ignore
const __VLS_12 = __VLS_asFunctionalComponent(__VLS_11, new __VLS_11({
    title: "警告提示",
    type: "warning",
    closable: (false),
}));
const __VLS_13 = __VLS_12({
    title: "警告提示",
    type: "warning",
    closable: (false),
}, ...__VLS_functionalComponentArgsRest(__VLS_12));
const __VLS_15 = {}.SimAlert;
/** @type {[typeof __VLS_components.SimAlert, typeof __VLS_components.simAlert, ]} */ ;
// @ts-ignore
const __VLS_16 = __VLS_asFunctionalComponent(__VLS_15, new __VLS_15({
    title: "错误提示",
    type: "error",
    closable: (false),
}));
const __VLS_17 = __VLS_16({
    title: "错误提示",
    type: "error",
    closable: (false),
}, ...__VLS_functionalComponentArgsRest(__VLS_16));
var __VLS_2;
__VLS_asFunctionalElement(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({
    ...{ class: "section-title" },
});
/** @type {[typeof DemoBlock, typeof DemoBlock, ]} */ ;
// @ts-ignore
const __VLS_19 = __VLS_asFunctionalComponent(DemoBlock, new DemoBlock({
    description: "使用 description 属性来添加更详细的描述",
    code: (__VLS_ctx.descCode),
    lang: "vue",
}));
const __VLS_20 = __VLS_19({
    description: "使用 description 属性来添加更详细的描述",
    code: (__VLS_ctx.descCode),
    lang: "vue",
}, ...__VLS_functionalComponentArgsRest(__VLS_19));
__VLS_21.slots.default;
const __VLS_22 = {}.SimAlert;
/** @type {[typeof __VLS_components.SimAlert, typeof __VLS_components.simAlert, ]} */ ;
// @ts-ignore
const __VLS_23 = __VLS_asFunctionalComponent(__VLS_22, new __VLS_22({
    title: "成功提示",
    type: "success",
    description: "这是一段成功的描述信息，用于补充说明。",
    closable: (false),
}));
const __VLS_24 = __VLS_23({
    title: "成功提示",
    type: "success",
    description: "这是一段成功的描述信息，用于补充说明。",
    closable: (false),
}, ...__VLS_functionalComponentArgsRest(__VLS_23));
const __VLS_26 = {}.SimAlert;
/** @type {[typeof __VLS_components.SimAlert, typeof __VLS_components.simAlert, ]} */ ;
// @ts-ignore
const __VLS_27 = __VLS_asFunctionalComponent(__VLS_26, new __VLS_26({
    title: "警告提示",
    type: "warning",
    description: "这是一段警告的描述信息，请注意相关内容。",
    closable: (false),
}));
const __VLS_28 = __VLS_27({
    title: "警告提示",
    type: "warning",
    description: "这是一段警告的描述信息，请注意相关内容。",
    closable: (false),
}, ...__VLS_functionalComponentArgsRest(__VLS_27));
var __VLS_21;
__VLS_asFunctionalElement(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({
    ...{ class: "section-title" },
});
/** @type {[typeof DemoBlock, typeof DemoBlock, ]} */ ;
// @ts-ignore
const __VLS_30 = __VLS_asFunctionalComponent(DemoBlock, new DemoBlock({
    description: "通过设置 show-icon 属性来显示图标",
    code: (__VLS_ctx.iconCode),
    lang: "vue",
}));
const __VLS_31 = __VLS_30({
    description: "通过设置 show-icon 属性来显示图标",
    code: (__VLS_ctx.iconCode),
    lang: "vue",
}, ...__VLS_functionalComponentArgsRest(__VLS_30));
__VLS_32.slots.default;
const __VLS_33 = {}.SimAlert;
/** @type {[typeof __VLS_components.SimAlert, typeof __VLS_components.simAlert, ]} */ ;
// @ts-ignore
const __VLS_34 = __VLS_asFunctionalComponent(__VLS_33, new __VLS_33({
    title: "成功提示",
    type: "success",
    showIcon: true,
    closable: (false),
}));
const __VLS_35 = __VLS_34({
    title: "成功提示",
    type: "success",
    showIcon: true,
    closable: (false),
}, ...__VLS_functionalComponentArgsRest(__VLS_34));
const __VLS_37 = {}.SimAlert;
/** @type {[typeof __VLS_components.SimAlert, typeof __VLS_components.simAlert, ]} */ ;
// @ts-ignore
const __VLS_38 = __VLS_asFunctionalComponent(__VLS_37, new __VLS_37({
    title: "消息提示",
    type: "info",
    showIcon: true,
    closable: (false),
}));
const __VLS_39 = __VLS_38({
    title: "消息提示",
    type: "info",
    showIcon: true,
    closable: (false),
}, ...__VLS_functionalComponentArgsRest(__VLS_38));
const __VLS_41 = {}.SimAlert;
/** @type {[typeof __VLS_components.SimAlert, typeof __VLS_components.simAlert, ]} */ ;
// @ts-ignore
const __VLS_42 = __VLS_asFunctionalComponent(__VLS_41, new __VLS_41({
    title: "警告提示",
    type: "warning",
    showIcon: true,
    closable: (false),
}));
const __VLS_43 = __VLS_42({
    title: "警告提示",
    type: "warning",
    showIcon: true,
    closable: (false),
}, ...__VLS_functionalComponentArgsRest(__VLS_42));
const __VLS_45 = {}.SimAlert;
/** @type {[typeof __VLS_components.SimAlert, typeof __VLS_components.simAlert, ]} */ ;
// @ts-ignore
const __VLS_46 = __VLS_asFunctionalComponent(__VLS_45, new __VLS_45({
    title: "错误提示",
    type: "error",
    showIcon: true,
    closable: (false),
}));
const __VLS_47 = __VLS_46({
    title: "错误提示",
    type: "error",
    showIcon: true,
    closable: (false),
}, ...__VLS_functionalComponentArgsRest(__VLS_46));
var __VLS_32;
__VLS_asFunctionalElement(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({
    ...{ class: "section-title" },
});
/** @type {[typeof DemoBlock, typeof DemoBlock, ]} */ ;
// @ts-ignore
const __VLS_49 = __VLS_asFunctionalComponent(DemoBlock, new DemoBlock({
    description: "使用 center 属性让文字水平居中",
    code: (__VLS_ctx.centerCode),
    lang: "vue",
}));
const __VLS_50 = __VLS_49({
    description: "使用 center 属性让文字水平居中",
    code: (__VLS_ctx.centerCode),
    lang: "vue",
}, ...__VLS_functionalComponentArgsRest(__VLS_49));
__VLS_51.slots.default;
const __VLS_52 = {}.SimAlert;
/** @type {[typeof __VLS_components.SimAlert, typeof __VLS_components.simAlert, ]} */ ;
// @ts-ignore
const __VLS_53 = __VLS_asFunctionalComponent(__VLS_52, new __VLS_52({
    title: "居中的成功提示",
    type: "success",
    center: true,
    showIcon: true,
    closable: (false),
}));
const __VLS_54 = __VLS_53({
    title: "居中的成功提示",
    type: "success",
    center: true,
    showIcon: true,
    closable: (false),
}, ...__VLS_functionalComponentArgsRest(__VLS_53));
var __VLS_51;
__VLS_asFunctionalElement(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({
    ...{ class: "section-title" },
});
/** @type {[typeof DemoBlock, typeof DemoBlock, ]} */ ;
// @ts-ignore
const __VLS_56 = __VLS_asFunctionalComponent(DemoBlock, new DemoBlock({
    description: "默认可关闭，设置 closable 为 false 可禁用关闭",
    code: (__VLS_ctx.closableCode),
    lang: "vue",
}));
const __VLS_57 = __VLS_56({
    description: "默认可关闭，设置 closable 为 false 可禁用关闭",
    code: (__VLS_ctx.closableCode),
    lang: "vue",
}, ...__VLS_functionalComponentArgsRest(__VLS_56));
__VLS_58.slots.default;
const __VLS_59 = {}.SimAlert;
/** @type {[typeof __VLS_components.SimAlert, typeof __VLS_components.simAlert, ]} */ ;
// @ts-ignore
const __VLS_60 = __VLS_asFunctionalComponent(__VLS_59, new __VLS_59({
    title: "可关闭的提示（点击关闭按钮）",
    type: "info",
}));
const __VLS_61 = __VLS_60({
    title: "可关闭的提示（点击关闭按钮）",
    type: "info",
}, ...__VLS_functionalComponentArgsRest(__VLS_60));
const __VLS_63 = {}.SimAlert;
/** @type {[typeof __VLS_components.SimAlert, typeof __VLS_components.simAlert, ]} */ ;
// @ts-ignore
const __VLS_64 = __VLS_asFunctionalComponent(__VLS_63, new __VLS_63({
    title: "不可关闭的提示",
    type: "info",
    closable: (false),
}));
const __VLS_65 = __VLS_64({
    title: "不可关闭的提示",
    type: "info",
    closable: (false),
}, ...__VLS_functionalComponentArgsRest(__VLS_64));
var __VLS_58;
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
/** @type {__VLS_StyleScopedClasses['alert-demo']} */ ;
/** @type {__VLS_StyleScopedClasses['page-header']} */ ;
/** @type {__VLS_StyleScopedClasses['section-title']} */ ;
/** @type {__VLS_StyleScopedClasses['section-title']} */ ;
/** @type {__VLS_StyleScopedClasses['section-title']} */ ;
/** @type {__VLS_StyleScopedClasses['section-title']} */ ;
/** @type {__VLS_StyleScopedClasses['section-title']} */ ;
/** @type {__VLS_StyleScopedClasses['section-title']} */ ;
/** @type {__VLS_StyleScopedClasses['api-table']} */ ;
/** @type {__VLS_StyleScopedClasses['tag-type']} */ ;
/** @type {__VLS_StyleScopedClasses['tag-type--string']} */ ;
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
/** @type {__VLS_StyleScopedClasses['api-table']} */ ;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            DemoBlock: DemoBlock,
            basicCode: basicCode,
            descCode: descCode,
            iconCode: iconCode,
            centerCode: centerCode,
            closableCode: closableCode,
        };
    },
});
export default (await import('vue')).defineComponent({
    setup() {
        return {};
    },
});
; /* PartiallyEnd: #4569/main.vue */
//# sourceMappingURL=AlertDemo.vue.js.map