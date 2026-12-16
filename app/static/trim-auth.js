// 飞牛 fnOS 前端授权桥接：宿主环境内直接调系统选择器；独立浏览器环境由后端接口/应用设置兜底。
import { TrimApp } from '/static/trim-sdk.js';

const APP_NAME = 'novelsite';
let sdk = null;

async function getSdk() {
  if (sdk) return sdk;
  sdk = new TrimApp({ appName: APP_NAME });
  try { await sdk.initPromise; } catch (e) { /* 宿主桥接不可用时保持降级 */ }
  return sdk;
}

window.trimAuth = {
  async pickShared() {
    const app = await getSdk();
    const r = await app.pickSharedFile({
      title: '选择要授权给书城的书籍文件夹',
      okText: '确认授权',
      sidebarGroup: ['myFiles', 'otherShare', 'external', 'remote', 'favorites'],
    });
    return (r && r.data) || [];
  },
  async authorizeShared(path) {
    const app = await getSdk();
    const r = await app.authorizeSharedFile(path);
    return (r && r.data) || [];
  },
  async standalone() {
    const app = await getSdk();
    return !!app.isStandaloneWeb;
  },
};
