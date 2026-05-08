import { ref, reactive } from "vue";
import DemoBlock from "../components/DemoBlock.vue";
const visible1 = ref(false);
const visible2 = ref(false);
const visible3 = ref(false);
const visible4 = ref(false);
const visible5 = ref(false);
const form = reactive({
    username: "",
    password: "",
});
const handleSubmit = () => {
    alert(`用户名: ${form.username}`);
    visible5.value = false;
};
const basicCode = `<template>
  <sim-button type="primary" @click="visible = true">打开模态框</sim-button>
  
  <sim-modal v-model="visible" title="基础模态框">
    <p>这是一段内容，这是一段内容，这是一段内容。</p>
    <template #footer>
      <sim-button @click="visible = false">取消</sim-button>
      <sim-button type="primary" @click="visible = false">确定</sim-button>
    </template>
  </sim-modal>
</template>

<script setup>
import { ref } from 'vue'
const visible = ref(false)
<\/script>`;
const widthCode = `<template>
  <sim-button @click="visible = true">宽度 300px</sim-button>
  <sim-modal v-model="visible" title="窄模态框" width="300px">
    <p>这是一个较窄的模态框。</p>
  </sim-modal>
</template>`;
const maskCode = `<template>
  <sim-button @click="visible = true">点击遮罩不关闭</sim-button>
  <sim-modal 
    v-model="visible" 
    title="禁止点击遮罩关闭" 
    :close-on-click-modal="false"
  >
    <p>点击遮罩层不会关闭此模态框。</p>
  </sim-modal>
</template>`;
const formCode = `<template>
  <sim-button @click="visible = true">打开表单</sim-button>
  <sim-modal v-model="visible" title="用户信息">
    <div style="display: flex; flex-direction: column; gap: 16px;">
      <div>
        <label>用户名</label>
        <sim-input v-model="form.username" placeholder="请输入用户名" />
      </div>
      <div>
        <label>密码</label>
        <sim-input v-model="form.password" type="password" />
      </div>
    </div>
    <template #footer>
      <sim-button @click="visible = false">取消</sim-button>
      <sim-button type="primary" @click="handleSubmit">提交</sim-button>
    </template>
  </sim-modal>
</template>`;
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "modal-demo" },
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
    description: "需要设置 v-model 属性来控制模态框的显示与隐藏",
    code: (__VLS_ctx.basicCode),
    lang: "vue",
}));
const __VLS_1 = __VLS_0({
    description: "需要设置 v-model 属性来控制模态框的显示与隐藏",
    code: (__VLS_ctx.basicCode),
    lang: "vue",
}, ...__VLS_functionalComponentArgsRest(__VLS_0));
__VLS_2.slots.default;
const __VLS_3 = {}.SimButton;
/** @type {[typeof __VLS_components.SimButton, typeof __VLS_components.simButton, typeof __VLS_components.SimButton, typeof __VLS_components.simButton, ]} */ ;
// @ts-ignore
const __VLS_4 = __VLS_asFunctionalComponent(__VLS_3, new __VLS_3({
    ...{ 'onClick': {} },
    type: "primary",
}));
const __VLS_5 = __VLS_4({
    ...{ 'onClick': {} },
    type: "primary",
}, ...__VLS_functionalComponentArgsRest(__VLS_4));
let __VLS_7;
let __VLS_8;
let __VLS_9;
const __VLS_10 = {
    onClick: (...[$event]) => {
        __VLS_ctx.visible1 = true;
    }
};
__VLS_6.slots.default;
var __VLS_6;
const __VLS_11 = {}.SimModal;
/** @type {[typeof __VLS_components.SimModal, typeof __VLS_components.simModal, typeof __VLS_components.SimModal, typeof __VLS_components.simModal, ]} */ ;
// @ts-ignore
const __VLS_12 = __VLS_asFunctionalComponent(__VLS_11, new __VLS_11({
    modelValue: (__VLS_ctx.visible1),
    title: "基础模态框",
}));
const __VLS_13 = __VLS_12({
    modelValue: (__VLS_ctx.visible1),
    title: "基础模态框",
}, ...__VLS_functionalComponentArgsRest(__VLS_12));
__VLS_14.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({});
{
    const { footer: __VLS_thisSlot } = __VLS_14.slots;
    const __VLS_15 = {}.SimButton;
    /** @type {[typeof __VLS_components.SimButton, typeof __VLS_components.simButton, typeof __VLS_components.SimButton, typeof __VLS_components.simButton, ]} */ ;
    // @ts-ignore
    const __VLS_16 = __VLS_asFunctionalComponent(__VLS_15, new __VLS_15({
        ...{ 'onClick': {} },
    }));
    const __VLS_17 = __VLS_16({
        ...{ 'onClick': {} },
    }, ...__VLS_functionalComponentArgsRest(__VLS_16));
    let __VLS_19;
    let __VLS_20;
    let __VLS_21;
    const __VLS_22 = {
        onClick: (...[$event]) => {
            __VLS_ctx.visible1 = false;
        }
    };
    __VLS_18.slots.default;
    var __VLS_18;
    const __VLS_23 = {}.SimButton;
    /** @type {[typeof __VLS_components.SimButton, typeof __VLS_components.simButton, typeof __VLS_components.SimButton, typeof __VLS_components.simButton, ]} */ ;
    // @ts-ignore
    const __VLS_24 = __VLS_asFunctionalComponent(__VLS_23, new __VLS_23({
        ...{ 'onClick': {} },
        type: "primary",
    }));
    const __VLS_25 = __VLS_24({
        ...{ 'onClick': {} },
        type: "primary",
    }, ...__VLS_functionalComponentArgsRest(__VLS_24));
    let __VLS_27;
    let __VLS_28;
    let __VLS_29;
    const __VLS_30 = {
        onClick: (...[$event]) => {
            __VLS_ctx.visible1 = false;
        }
    };
    __VLS_26.slots.default;
    var __VLS_26;
}
var __VLS_14;
var __VLS_2;
__VLS_asFunctionalElement(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({
    ...{ class: "section-title" },
});
/** @type {[typeof DemoBlock, typeof DemoBlock, ]} */ ;
// @ts-ignore
const __VLS_31 = __VLS_asFunctionalComponent(DemoBlock, new DemoBlock({
    description: "通过 width 属性设置模态框的宽度",
    code: (__VLS_ctx.widthCode),
    lang: "vue",
}));
const __VLS_32 = __VLS_31({
    description: "通过 width 属性设置模态框的宽度",
    code: (__VLS_ctx.widthCode),
    lang: "vue",
}, ...__VLS_functionalComponentArgsRest(__VLS_31));
__VLS_33.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "demo-row" },
});
const __VLS_34 = {}.SimButton;
/** @type {[typeof __VLS_components.SimButton, typeof __VLS_components.simButton, typeof __VLS_components.SimButton, typeof __VLS_components.simButton, ]} */ ;
// @ts-ignore
const __VLS_35 = __VLS_asFunctionalComponent(__VLS_34, new __VLS_34({
    ...{ 'onClick': {} },
}));
const __VLS_36 = __VLS_35({
    ...{ 'onClick': {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_35));
let __VLS_38;
let __VLS_39;
let __VLS_40;
const __VLS_41 = {
    onClick: (...[$event]) => {
        __VLS_ctx.visible2 = true;
    }
};
__VLS_37.slots.default;
var __VLS_37;
const __VLS_42 = {}.SimButton;
/** @type {[typeof __VLS_components.SimButton, typeof __VLS_components.simButton, typeof __VLS_components.SimButton, typeof __VLS_components.simButton, ]} */ ;
// @ts-ignore
const __VLS_43 = __VLS_asFunctionalComponent(__VLS_42, new __VLS_42({
    ...{ 'onClick': {} },
}));
const __VLS_44 = __VLS_43({
    ...{ 'onClick': {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_43));
let __VLS_46;
let __VLS_47;
let __VLS_48;
const __VLS_49 = {
    onClick: (...[$event]) => {
        __VLS_ctx.visible3 = true;
    }
};
__VLS_45.slots.default;
var __VLS_45;
const __VLS_50 = {}.SimModal;
/** @type {[typeof __VLS_components.SimModal, typeof __VLS_components.simModal, typeof __VLS_components.SimModal, typeof __VLS_components.simModal, ]} */ ;
// @ts-ignore
const __VLS_51 = __VLS_asFunctionalComponent(__VLS_50, new __VLS_50({
    modelValue: (__VLS_ctx.visible2),
    title: "窄模态框",
    width: "300px",
}));
const __VLS_52 = __VLS_51({
    modelValue: (__VLS_ctx.visible2),
    title: "窄模态框",
    width: "300px",
}, ...__VLS_functionalComponentArgsRest(__VLS_51));
__VLS_53.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({});
var __VLS_53;
const __VLS_54 = {}.SimModal;
/** @type {[typeof __VLS_components.SimModal, typeof __VLS_components.simModal, typeof __VLS_components.SimModal, typeof __VLS_components.simModal, ]} */ ;
// @ts-ignore
const __VLS_55 = __VLS_asFunctionalComponent(__VLS_54, new __VLS_54({
    modelValue: (__VLS_ctx.visible3),
    title: "宽模态框",
    width: "800px",
}));
const __VLS_56 = __VLS_55({
    modelValue: (__VLS_ctx.visible3),
    title: "宽模态框",
    width: "800px",
}, ...__VLS_functionalComponentArgsRest(__VLS_55));
__VLS_57.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({});
var __VLS_57;
var __VLS_33;
__VLS_asFunctionalElement(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({
    ...{ class: "section-title" },
});
/** @type {[typeof DemoBlock, typeof DemoBlock, ]} */ ;
// @ts-ignore
const __VLS_58 = __VLS_asFunctionalComponent(DemoBlock, new DemoBlock({
    description: "设置 close-on-click-modal 为 false 可禁止点击遮罩关闭",
    code: (__VLS_ctx.maskCode),
    lang: "vue",
}));
const __VLS_59 = __VLS_58({
    description: "设置 close-on-click-modal 为 false 可禁止点击遮罩关闭",
    code: (__VLS_ctx.maskCode),
    lang: "vue",
}, ...__VLS_functionalComponentArgsRest(__VLS_58));
__VLS_60.slots.default;
const __VLS_61 = {}.SimButton;
/** @type {[typeof __VLS_components.SimButton, typeof __VLS_components.simButton, typeof __VLS_components.SimButton, typeof __VLS_components.simButton, ]} */ ;
// @ts-ignore
const __VLS_62 = __VLS_asFunctionalComponent(__VLS_61, new __VLS_61({
    ...{ 'onClick': {} },
    type: "warning",
}));
const __VLS_63 = __VLS_62({
    ...{ 'onClick': {} },
    type: "warning",
}, ...__VLS_functionalComponentArgsRest(__VLS_62));
let __VLS_65;
let __VLS_66;
let __VLS_67;
const __VLS_68 = {
    onClick: (...[$event]) => {
        __VLS_ctx.visible4 = true;
    }
};
__VLS_64.slots.default;
var __VLS_64;
const __VLS_69 = {}.SimModal;
/** @type {[typeof __VLS_components.SimModal, typeof __VLS_components.simModal, typeof __VLS_components.SimModal, typeof __VLS_components.simModal, ]} */ ;
// @ts-ignore
const __VLS_70 = __VLS_asFunctionalComponent(__VLS_69, new __VLS_69({
    modelValue: (__VLS_ctx.visible4),
    title: "禁止点击遮罩关闭",
    closeOnClickModal: (false),
}));
const __VLS_71 = __VLS_70({
    modelValue: (__VLS_ctx.visible4),
    title: "禁止点击遮罩关闭",
    closeOnClickModal: (false),
}, ...__VLS_functionalComponentArgsRest(__VLS_70));
__VLS_72.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({});
{
    const { footer: __VLS_thisSlot } = __VLS_72.slots;
    const __VLS_73 = {}.SimButton;
    /** @type {[typeof __VLS_components.SimButton, typeof __VLS_components.simButton, typeof __VLS_components.SimButton, typeof __VLS_components.simButton, ]} */ ;
    // @ts-ignore
    const __VLS_74 = __VLS_asFunctionalComponent(__VLS_73, new __VLS_73({
        ...{ 'onClick': {} },
        type: "primary",
    }));
    const __VLS_75 = __VLS_74({
        ...{ 'onClick': {} },
        type: "primary",
    }, ...__VLS_functionalComponentArgsRest(__VLS_74));
    let __VLS_77;
    let __VLS_78;
    let __VLS_79;
    const __VLS_80 = {
        onClick: (...[$event]) => {
            __VLS_ctx.visible4 = false;
        }
    };
    __VLS_76.slots.default;
    var __VLS_76;
}
var __VLS_72;
var __VLS_60;
__VLS_asFunctionalElement(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({
    ...{ class: "section-title" },
});
/** @type {[typeof DemoBlock, typeof DemoBlock, ]} */ ;
// @ts-ignore
const __VLS_81 = __VLS_asFunctionalComponent(DemoBlock, new DemoBlock({
    description: "模态框中可以嵌套表单等复杂内容",
    code: (__VLS_ctx.formCode),
    lang: "vue",
}));
const __VLS_82 = __VLS_81({
    description: "模态框中可以嵌套表单等复杂内容",
    code: (__VLS_ctx.formCode),
    lang: "vue",
}, ...__VLS_functionalComponentArgsRest(__VLS_81));
__VLS_83.slots.default;
const __VLS_84 = {}.SimButton;
/** @type {[typeof __VLS_components.SimButton, typeof __VLS_components.simButton, typeof __VLS_components.SimButton, typeof __VLS_components.simButton, ]} */ ;
// @ts-ignore
const __VLS_85 = __VLS_asFunctionalComponent(__VLS_84, new __VLS_84({
    ...{ 'onClick': {} },
    type: "success",
}));
const __VLS_86 = __VLS_85({
    ...{ 'onClick': {} },
    type: "success",
}, ...__VLS_functionalComponentArgsRest(__VLS_85));
let __VLS_88;
let __VLS_89;
let __VLS_90;
const __VLS_91 = {
    onClick: (...[$event]) => {
        __VLS_ctx.visible5 = true;
    }
};
__VLS_87.slots.default;
var __VLS_87;
const __VLS_92 = {}.SimModal;
/** @type {[typeof __VLS_components.SimModal, typeof __VLS_components.simModal, typeof __VLS_components.SimModal, typeof __VLS_components.simModal, ]} */ ;
// @ts-ignore
const __VLS_93 = __VLS_asFunctionalComponent(__VLS_92, new __VLS_92({
    modelValue: (__VLS_ctx.visible5),
    title: "用户信息",
}));
const __VLS_94 = __VLS_93({
    modelValue: (__VLS_ctx.visible5),
    title: "用户信息",
}, ...__VLS_functionalComponentArgsRest(__VLS_93));
__VLS_95.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ style: {} },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.label, __VLS_intrinsicElements.label)({
    ...{ style: {} },
});
const __VLS_96 = {}.SimInput;
/** @type {[typeof __VLS_components.SimInput, typeof __VLS_components.simInput, ]} */ ;
// @ts-ignore
const __VLS_97 = __VLS_asFunctionalComponent(__VLS_96, new __VLS_96({
    modelValue: (__VLS_ctx.form.username),
    placeholder: "请输入用户名",
}));
const __VLS_98 = __VLS_97({
    modelValue: (__VLS_ctx.form.username),
    placeholder: "请输入用户名",
}, ...__VLS_functionalComponentArgsRest(__VLS_97));
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.label, __VLS_intrinsicElements.label)({
    ...{ style: {} },
});
const __VLS_100 = {}.SimInput;
/** @type {[typeof __VLS_components.SimInput, typeof __VLS_components.simInput, ]} */ ;
// @ts-ignore
const __VLS_101 = __VLS_asFunctionalComponent(__VLS_100, new __VLS_100({
    modelValue: (__VLS_ctx.form.password),
    type: "password",
    placeholder: "请输入密码",
}));
const __VLS_102 = __VLS_101({
    modelValue: (__VLS_ctx.form.password),
    type: "password",
    placeholder: "请输入密码",
}, ...__VLS_functionalComponentArgsRest(__VLS_101));
{
    const { footer: __VLS_thisSlot } = __VLS_95.slots;
    const __VLS_104 = {}.SimButton;
    /** @type {[typeof __VLS_components.SimButton, typeof __VLS_components.simButton, typeof __VLS_components.SimButton, typeof __VLS_components.simButton, ]} */ ;
    // @ts-ignore
    const __VLS_105 = __VLS_asFunctionalComponent(__VLS_104, new __VLS_104({
        ...{ 'onClick': {} },
    }));
    const __VLS_106 = __VLS_105({
        ...{ 'onClick': {} },
    }, ...__VLS_functionalComponentArgsRest(__VLS_105));
    let __VLS_108;
    let __VLS_109;
    let __VLS_110;
    const __VLS_111 = {
        onClick: (...[$event]) => {
            __VLS_ctx.visible5 = false;
        }
    };
    __VLS_107.slots.default;
    var __VLS_107;
    const __VLS_112 = {}.SimButton;
    /** @type {[typeof __VLS_components.SimButton, typeof __VLS_components.simButton, typeof __VLS_components.SimButton, typeof __VLS_components.simButton, ]} */ ;
    // @ts-ignore
    const __VLS_113 = __VLS_asFunctionalComponent(__VLS_112, new __VLS_112({
        ...{ 'onClick': {} },
        type: "primary",
    }));
    const __VLS_114 = __VLS_113({
        ...{ 'onClick': {} },
        type: "primary",
    }, ...__VLS_functionalComponentArgsRest(__VLS_113));
    let __VLS_116;
    let __VLS_117;
    let __VLS_118;
    const __VLS_119 = {
        onClick: (__VLS_ctx.handleSubmit)
    };
    __VLS_115.slots.default;
    var __VLS_115;
}
var __VLS_95;
var __VLS_83;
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
/** @type {__VLS_StyleScopedClasses['modal-demo']} */ ;
/** @type {__VLS_StyleScopedClasses['page-header']} */ ;
/** @type {__VLS_StyleScopedClasses['section-title']} */ ;
/** @type {__VLS_StyleScopedClasses['section-title']} */ ;
/** @type {__VLS_StyleScopedClasses['demo-row']} */ ;
/** @type {__VLS_StyleScopedClasses['section-title']} */ ;
/** @type {__VLS_StyleScopedClasses['section-title']} */ ;
/** @type {__VLS_StyleScopedClasses['section-title']} */ ;
/** @type {__VLS_StyleScopedClasses['api-table']} */ ;
/** @type {__VLS_StyleScopedClasses['tag-type']} */ ;
/** @type {__VLS_StyleScopedClasses['tag-type--boolean']} */ ;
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
            visible1: visible1,
            visible2: visible2,
            visible3: visible3,
            visible4: visible4,
            visible5: visible5,
            form: form,
            handleSubmit: handleSubmit,
            basicCode: basicCode,
            widthCode: widthCode,
            maskCode: maskCode,
            formCode: formCode,
        };
    },
});
export default (await import('vue')).defineComponent({
    setup() {
        return {};
    },
});
; /* PartiallyEnd: #4569/main.vue */
//# sourceMappingURL=ModalDemo.vue.js.map