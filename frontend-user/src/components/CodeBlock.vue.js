import { ref, computed } from "vue";
const props = defineProps();
const copied = ref(false);
const copyCode = async () => {
    await navigator.clipboard.writeText(props.code);
    copied.value = true;
    setTimeout(() => {
        copied.value = false;
    }, 2000);
};
// 简单的语法高亮
const highlightedCode = computed(() => {
    let code = props.code
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
    // 关键字
    const keywords = [
        "import",
        "export",
        "from",
        "const",
        "let",
        "var",
        "function",
        "return",
        "if",
        "else",
        "default",
        "type",
        "interface",
        "as",
    ];
    keywords.forEach((kw) => {
        code = code.replace(new RegExp(`\\b(${kw})\\b`, "g"), '<span class="token keyword">$1</span>');
    });
    // 字符串
    code = code.replace(/(["'`])([^"'`]*)\1/g, '<span class="token string">$1$2$1</span>');
    // 注释
    code = code.replace(/(\/\/.*$)/gm, '<span class="token comment">$1</span>');
    // 函数调用
    code = code.replace(/\b([a-zA-Z_]\w*)\s*\(/g, '<span class="token function">$1</span>(');
    return code;
});
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
/** @type {__VLS_StyleScopedClasses['code-block__copy']} */ ;
/** @type {__VLS_StyleScopedClasses['code-block__copy']} */ ;
/** @type {__VLS_StyleScopedClasses['token']} */ ;
/** @type {__VLS_StyleScopedClasses['token']} */ ;
/** @type {__VLS_StyleScopedClasses['token']} */ ;
/** @type {__VLS_StyleScopedClasses['code-block__header']} */ ;
/** @type {__VLS_StyleScopedClasses['code-block__lang']} */ ;
/** @type {__VLS_StyleScopedClasses['code-block__copy']} */ ;
/** @type {__VLS_StyleScopedClasses['code-block__pre']} */ ;
// CSS variable injection 
// CSS variable injection end 
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "code-block" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "code-block__header" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
    ...{ class: "code-block__lang" },
});
(__VLS_ctx.lang);
__VLS_asFunctionalElement(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({
    ...{ onClick: (__VLS_ctx.copyCode) },
    ...{ class: "code-block__copy" },
    ...{ class: ({ copied: __VLS_ctx.copied }) },
});
if (__VLS_ctx.copied) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({});
}
else {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({});
}
__VLS_asFunctionalElement(__VLS_intrinsicElements.pre, __VLS_intrinsicElements.pre)({
    ...{ class: "code-block__pre" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.code, __VLS_intrinsicElements.code)({
    ...{ class: "code-block__code" },
});
__VLS_asFunctionalDirective(__VLS_directives.vHtml)(null, { ...__VLS_directiveBindingRestFields, value: (__VLS_ctx.highlightedCode) }, null, null);
/** @type {__VLS_StyleScopedClasses['code-block']} */ ;
/** @type {__VLS_StyleScopedClasses['code-block__header']} */ ;
/** @type {__VLS_StyleScopedClasses['code-block__lang']} */ ;
/** @type {__VLS_StyleScopedClasses['code-block__copy']} */ ;
/** @type {__VLS_StyleScopedClasses['copied']} */ ;
/** @type {__VLS_StyleScopedClasses['code-block__pre']} */ ;
/** @type {__VLS_StyleScopedClasses['code-block__code']} */ ;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            copied: copied,
            copyCode: copyCode,
            highlightedCode: highlightedCode,
        };
    },
    __typeProps: {},
});
export default (await import('vue')).defineComponent({
    setup() {
        return {};
    },
    __typeProps: {},
});
; /* PartiallyEnd: #4569/main.vue */
//# sourceMappingURL=CodeBlock.vue.js.map