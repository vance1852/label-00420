import { ref } from "vue";
import CodeBlock from "./CodeBlock.vue";
const __VLS_props = defineProps();
const showCode = ref(false);
const toggleCode = () => {
    showCode.value = !showCode.value;
};
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
/** @type {__VLS_StyleScopedClasses['demo-block']} */ ;
/** @type {__VLS_StyleScopedClasses['demo-block__action']} */ ;
/** @type {__VLS_StyleScopedClasses['demo-block__preview']} */ ;
/** @type {__VLS_StyleScopedClasses['demo-block__footer']} */ ;
/** @type {__VLS_StyleScopedClasses['demo-block__description']} */ ;
/** @type {__VLS_StyleScopedClasses['demo-block__action']} */ ;
// CSS variable injection 
// CSS variable injection end 
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "demo-block" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "demo-block__preview" },
});
var __VLS_0 = {};
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "demo-block__footer" },
});
if (__VLS_ctx.description) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "demo-block__description" },
    });
    (__VLS_ctx.description);
}
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "demo-block__actions" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({
    ...{ onClick: (__VLS_ctx.toggleCode) },
    ...{ class: "demo-block__action" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
    ...{ class: "demo-block__action-icon" },
});
(__VLS_ctx.showCode ? "▲" : "▼");
__VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({});
(__VLS_ctx.showCode ? "隐藏代码" : "查看代码");
const __VLS_2 = {}.transition;
/** @type {[typeof __VLS_components.Transition, typeof __VLS_components.transition, typeof __VLS_components.Transition, typeof __VLS_components.transition, ]} */ ;
// @ts-ignore
const __VLS_3 = __VLS_asFunctionalComponent(__VLS_2, new __VLS_2({
    name: "slide",
    persisted: true,
}));
const __VLS_4 = __VLS_3({
    name: "slide",
    persisted: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_3));
__VLS_5.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "demo-block__code" },
});
__VLS_asFunctionalDirective(__VLS_directives.vShow)(null, { ...__VLS_directiveBindingRestFields, value: (__VLS_ctx.showCode) }, null, null);
/** @type {[typeof CodeBlock, ]} */ ;
// @ts-ignore
const __VLS_6 = __VLS_asFunctionalComponent(CodeBlock, new CodeBlock({
    code: (__VLS_ctx.code),
    lang: (__VLS_ctx.lang),
}));
const __VLS_7 = __VLS_6({
    code: (__VLS_ctx.code),
    lang: (__VLS_ctx.lang),
}, ...__VLS_functionalComponentArgsRest(__VLS_6));
var __VLS_5;
/** @type {__VLS_StyleScopedClasses['demo-block']} */ ;
/** @type {__VLS_StyleScopedClasses['demo-block__preview']} */ ;
/** @type {__VLS_StyleScopedClasses['demo-block__footer']} */ ;
/** @type {__VLS_StyleScopedClasses['demo-block__description']} */ ;
/** @type {__VLS_StyleScopedClasses['demo-block__actions']} */ ;
/** @type {__VLS_StyleScopedClasses['demo-block__action']} */ ;
/** @type {__VLS_StyleScopedClasses['demo-block__action-icon']} */ ;
/** @type {__VLS_StyleScopedClasses['demo-block__code']} */ ;
// @ts-ignore
var __VLS_1 = __VLS_0;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            CodeBlock: CodeBlock,
            showCode: showCode,
            toggleCode: toggleCode,
        };
    },
    __typeProps: {},
});
const __VLS_component = (await import('vue')).defineComponent({
    setup() {
        return {};
    },
    __typeProps: {},
});
export default {};
; /* PartiallyEnd: #4569/main.vue */
//# sourceMappingURL=DemoBlock.vue.js.map