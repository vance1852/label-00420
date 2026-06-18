import CodeBlock from "../components/CodeBlock.vue";
const features = [
    {
        icon: "🚀",
        title: "Vue 3",
        desc: "基于 Vue 3 Composition API，享受最新特性",
    },
    { icon: "📦", title: "Tree Shaking", desc: "支持按需引入，有效减少打包体积" },
    { icon: "🎨", title: "优雅设计", desc: "简洁美观的设计风格，开箱即用" },
    {
        icon: "📝",
        title: "TypeScript",
        desc: "使用 TypeScript 编写，提供完整类型定义",
    },
];
const components = [
    { name: "Button 按钮", desc: "常用的操作按钮", icon: "🔘", path: "/button" },
    {
        name: "Input 输入框",
        desc: "基础表单输入组件",
        icon: "📝",
        path: "/input",
    },
    { name: "Card 卡片", desc: "信息聚合容器", icon: "🃏", path: "/card" },
    { name: "Alert 警告", desc: "重要提示信息", icon: "⚠️", path: "/alert" },
    { name: "Modal 模态框", desc: "对话框组件", icon: "💬", path: "/modal" },
    { name: "Tag 标签", desc: "标记和分类", icon: "🏷️", path: "/tag" },
];
const fullImportCode = `import { createApp } from 'vue'
import SimUI from 'sim-ui'
import 'sim-ui/dist/style.css'
import App from './App.vue'

const app = createApp(App)
app.use(SimUI)
app.mount('#app')`;
const partialImportCode = `import { SimButton, SimInput } from 'sim-ui'
import 'sim-ui/dist/style.css'

// 在组件中直接使用
<template>
  <sim-button type="primary">按钮</sim-button>
  <sim-input v-model="value" placeholder="请输入" />
</template>`;
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
/** @type {__VLS_StyleScopedClasses['feature-card']} */ ;
/** @type {__VLS_StyleScopedClasses['component-card']} */ ;
/** @type {__VLS_StyleScopedClasses['component-info']} */ ;
/** @type {__VLS_StyleScopedClasses['features']} */ ;
/** @type {__VLS_StyleScopedClasses['component-grid']} */ ;
/** @type {__VLS_StyleScopedClasses['hero']} */ ;
/** @type {__VLS_StyleScopedClasses['hero-title']} */ ;
/** @type {__VLS_StyleScopedClasses['hero-desc']} */ ;
/** @type {__VLS_StyleScopedClasses['features']} */ ;
/** @type {__VLS_StyleScopedClasses['feature-card']} */ ;
/** @type {__VLS_StyleScopedClasses['feature-icon']} */ ;
/** @type {__VLS_StyleScopedClasses['feature-title']} */ ;
/** @type {__VLS_StyleScopedClasses['feature-desc']} */ ;
/** @type {__VLS_StyleScopedClasses['component-grid']} */ ;
/** @type {__VLS_StyleScopedClasses['component-card']} */ ;
/** @type {__VLS_StyleScopedClasses['features']} */ ;
// CSS variable injection 
// CSS variable injection end 
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "home" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "hero" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "hero-badge" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.h1, __VLS_intrinsicElements.h1)({
    ...{ class: "hero-title" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({
    ...{ class: "hero-desc" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "hero-actions" },
});
const __VLS_0 = {}.SimButton;
/** @type {[typeof __VLS_components.SimButton, typeof __VLS_components.simButton, typeof __VLS_components.SimButton, typeof __VLS_components.simButton, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    ...{ 'onClick': {} },
    type: "primary",
    size: "large",
}));
const __VLS_2 = __VLS_1({
    ...{ 'onClick': {} },
    type: "primary",
    size: "large",
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
let __VLS_4;
let __VLS_5;
let __VLS_6;
const __VLS_7 = {
    onClick: (...[$event]) => {
        __VLS_ctx.$router.push('/button');
    }
};
__VLS_3.slots.default;
var __VLS_3;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "features" },
});
for (const [feature] of __VLS_getVForSourceType((__VLS_ctx.features))) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "feature-card" },
        key: (feature.title),
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "feature-icon" },
    });
    (feature.icon);
    __VLS_asFunctionalElement(__VLS_intrinsicElements.h3, __VLS_intrinsicElements.h3)({
        ...{ class: "feature-title" },
    });
    (feature.title);
    __VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({
        ...{ class: "feature-desc" },
    });
    (feature.desc);
}
__VLS_asFunctionalElement(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({
    ...{ class: "section-title" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "install-section" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.h3, __VLS_intrinsicElements.h3)({
    ...{ class: "install-title" },
});
/** @type {[typeof CodeBlock, ]} */ ;
// @ts-ignore
const __VLS_8 = __VLS_asFunctionalComponent(CodeBlock, new CodeBlock({
    code: "npm install sim-ui",
    lang: "bash",
}));
const __VLS_9 = __VLS_8({
    code: "npm install sim-ui",
    lang: "bash",
}, ...__VLS_functionalComponentArgsRest(__VLS_8));
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "install-section" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.h3, __VLS_intrinsicElements.h3)({
    ...{ class: "install-title" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({
    ...{ class: "install-desc" },
});
/** @type {[typeof CodeBlock, ]} */ ;
// @ts-ignore
const __VLS_11 = __VLS_asFunctionalComponent(CodeBlock, new CodeBlock({
    code: (__VLS_ctx.fullImportCode),
    lang: "typescript",
}));
const __VLS_12 = __VLS_11({
    code: (__VLS_ctx.fullImportCode),
    lang: "typescript",
}, ...__VLS_functionalComponentArgsRest(__VLS_11));
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "install-section" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.h3, __VLS_intrinsicElements.h3)({
    ...{ class: "install-title" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({
    ...{ class: "install-desc" },
});
/** @type {[typeof CodeBlock, ]} */ ;
// @ts-ignore
const __VLS_14 = __VLS_asFunctionalComponent(CodeBlock, new CodeBlock({
    code: (__VLS_ctx.partialImportCode),
    lang: "typescript",
}));
const __VLS_15 = __VLS_14({
    code: (__VLS_ctx.partialImportCode),
    lang: "typescript",
}, ...__VLS_functionalComponentArgsRest(__VLS_14));
__VLS_asFunctionalElement(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({
    ...{ class: "section-title" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "component-grid" },
});
for (const [comp] of __VLS_getVForSourceType((__VLS_ctx.components))) {
    const __VLS_17 = {}.RouterLink;
    /** @type {[typeof __VLS_components.RouterLink, typeof __VLS_components.routerLink, typeof __VLS_components.RouterLink, typeof __VLS_components.routerLink, ]} */ ;
    // @ts-ignore
    const __VLS_18 = __VLS_asFunctionalComponent(__VLS_17, new __VLS_17({
        key: (comp.name),
        to: (comp.path),
        ...{ class: "component-card" },
    }));
    const __VLS_19 = __VLS_18({
        key: (comp.name),
        to: (comp.path),
        ...{ class: "component-card" },
    }, ...__VLS_functionalComponentArgsRest(__VLS_18));
    __VLS_20.slots.default;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "component-icon" },
    });
    (comp.icon);
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "component-info" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.h4, __VLS_intrinsicElements.h4)({});
    (comp.name);
    __VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({});
    (comp.desc);
    var __VLS_20;
}
/** @type {__VLS_StyleScopedClasses['home']} */ ;
/** @type {__VLS_StyleScopedClasses['hero']} */ ;
/** @type {__VLS_StyleScopedClasses['hero-badge']} */ ;
/** @type {__VLS_StyleScopedClasses['hero-title']} */ ;
/** @type {__VLS_StyleScopedClasses['hero-desc']} */ ;
/** @type {__VLS_StyleScopedClasses['hero-actions']} */ ;
/** @type {__VLS_StyleScopedClasses['features']} */ ;
/** @type {__VLS_StyleScopedClasses['feature-card']} */ ;
/** @type {__VLS_StyleScopedClasses['feature-icon']} */ ;
/** @type {__VLS_StyleScopedClasses['feature-title']} */ ;
/** @type {__VLS_StyleScopedClasses['feature-desc']} */ ;
/** @type {__VLS_StyleScopedClasses['section-title']} */ ;
/** @type {__VLS_StyleScopedClasses['install-section']} */ ;
/** @type {__VLS_StyleScopedClasses['install-title']} */ ;
/** @type {__VLS_StyleScopedClasses['install-section']} */ ;
/** @type {__VLS_StyleScopedClasses['install-title']} */ ;
/** @type {__VLS_StyleScopedClasses['install-desc']} */ ;
/** @type {__VLS_StyleScopedClasses['install-section']} */ ;
/** @type {__VLS_StyleScopedClasses['install-title']} */ ;
/** @type {__VLS_StyleScopedClasses['install-desc']} */ ;
/** @type {__VLS_StyleScopedClasses['section-title']} */ ;
/** @type {__VLS_StyleScopedClasses['component-grid']} */ ;
/** @type {__VLS_StyleScopedClasses['component-card']} */ ;
/** @type {__VLS_StyleScopedClasses['component-icon']} */ ;
/** @type {__VLS_StyleScopedClasses['component-info']} */ ;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            CodeBlock: CodeBlock,
            features: features,
            components: components,
            fullImportCode: fullImportCode,
            partialImportCode: partialImportCode,
        };
    },
});
export default (await import('vue')).defineComponent({
    setup() {
        return {};
    },
});
; /* PartiallyEnd: #4569/main.vue */
//# sourceMappingURL=Home.vue.js.map