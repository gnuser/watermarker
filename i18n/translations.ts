export type Locale = 'en' | 'zh';

export const translations: Record<Locale, Record<string, string>> = {
  en: {
    'app.title': 'SecureMark',
    'app.uploadImage': 'Upload Image',
    'app.uploadImageShort': 'Upload',

    'canvas.emptyTitle': 'No Image Selected',
    'canvas.emptyDesc': 'Upload an image to start editing',

    'controls.title': 'Customize',
    'controls.subtitle': 'Adjust watermark style',
    'controls.text': 'Watermark Text',
    'controls.fontSize': 'Font Size',
    'controls.opacity': 'Opacity',
    'controls.rotation': 'Rotation',
    'controls.spacing': 'Spacing',
    'controls.color': 'Color',
    'controls.download': 'Download Processed Image',
    'controls.uploadFirst': 'Upload Image First',

    'ai.button': 'AI Writing Assistant',
    'ai.title': 'AI Watermark Writer',
    'ai.instruction': 'Not sure what to write? Tell me how you are using this document, and I\'ll generate secure watermark text for you.',
    'ai.placeholder': 'e.g. Applying for car loan',
    'ai.ask': 'Ask',
    'ai.loading': '...',
    'ai.thinking': 'Consulting AI security expert...',
    'ai.suggestions': 'Suggestions',
    'ai.empty': 'Suggestions will appear here.',

    'lang.switch': '中文',
  },
  zh: {
    'app.title': 'SecureMark',
    'app.uploadImage': '上传图片',
    'app.uploadImageShort': '上传',

    'canvas.emptyTitle': '未选择图片',
    'canvas.emptyDesc': '上传图片开始编辑',

    'controls.title': '自定义',
    'controls.subtitle': '调整水印样式',
    'controls.text': '水印文字',
    'controls.fontSize': '字体大小',
    'controls.opacity': '不透明度',
    'controls.rotation': '旋转角度',
    'controls.spacing': '间距',
    'controls.color': '颜色',
    'controls.download': '下载处理后的图片',
    'controls.uploadFirst': '请先上传图片',

    'ai.button': 'AI 写作助手',
    'ai.title': 'AI 水印文案生成',
    'ai.instruction': '不知道写什么？告诉我您正在使用该文档的目的，我将为您生成安全水印文字。',
    'ai.placeholder': '例如：申请车贷',
    'ai.ask': '生成',
    'ai.loading': '...',
    'ai.thinking': '正在咨询 AI 安全专家...',
    'ai.suggestions': '建议',
    'ai.empty': '建议将显示在这里。',

    'lang.switch': 'English',
  },
};
