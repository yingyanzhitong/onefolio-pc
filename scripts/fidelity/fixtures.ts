import { emptyWorkspace } from '../../src/local/repository';

// A reference fixture with available capacity lets the unmodified renderer open
// upload forms. Both renderers receive it; it does not assert a real cloud quota.
export const capacityFixture = { surplusStorage: 100, usableStorage: 100, baseStorage: 100, totalCapacity: 100, storageTotal: 100 };

// Synthetic client records, not copied from a production account. Both renderers
// receive these same records; this is a visual fixture, not a backend oracle.
export function workspace(populated = false) {
  const state = emptyWorkspace();
  state.profile.name = state.profile.nickName = '验收摄影工作室';
  if (!populated) return state;
  const picture = '/renderer/assets/preview-default-Bmxrqt2r.png';
  const time = '2026-11-03T04:00:00.000Z';
  const base = { userId: 1, createTime: time, updateTime: time };
  state.tables.opusClassify = [{ ...base, id: 1, name: '婚礼', collectionId: 1, sort: 0, parentId: 0, childList: [] }];
  state.tables.opus = [{ ...base, id: 1, name: '验收婚礼作品', type: 0, collectionId: 1, coverUrl: picture, cutUrl: picture, coverAspectRatio: '1.5', isOpen: 1, isTop: 0, pageView: 12, describe: '固定验收样本', isAllowSave: 1, isShowCreateTime: 0, showCreateTime: '2026-11-03', picLayout: '0', picLayoutApplyAll: false, opusClassifyInfo: [{ classifyId: 1, opusClassifyName: '婚礼', parentId: 0 }], opusDetailsInfos: [{ url: picture, type: 0, isCover: 1, orderNumber: 1, aspectRatio: '1.5' }] }];
  state.tables.servicePackage = [{ ...base, id: 1, name: '验收领证套餐', amount: 800, deposit: 200, isOpen: 1, type: 0, serviceDetails: '领证跟拍两小时', tips: '', servicePackagePics: [{ url: picture, isCover: 1 }] }];
  state.tables.userCustomer = [{ ...base, id: 1, name: '验收客户', phone: '13800000000', wechatNumber: 'folio-fixture', gender: 1, notes: '仅供客户端验收' }];
  state.tables.selectPhoto = [{ ...base, id: 1, name: '验收选片项目', status: 1, selectPhotoPresetId: '', addPhotoAmount: 0, addPhotoAmountTotal: 0, allowDownload: 0, allowDownloadDp: 0, allowDownloadJx: 0, contact: '', coverUrl: picture, customerName: '验收客户', extractedCode: '', fontsize: 39, jxPicTotal: 0, labelContent: '', labelSwitch: 0, netDiskUrl: '', noteSwitch: 0, optionalTotal: 3, oriPicTotal: 1, password: '', passwordAccessSwitch: 0, qrCodeUrl: '', remarks: '', screenshotSwitch: 0, selectedTotal: 0, serviceItem: '', servicePackageId: 1, shareUrl: '', sortSetting: 0, sortType: 0, transparency: 0, triggerProtect: 0, watermarkContent: '', watermarkSwitch: 0, watermarkType: 0 }];
  state.tables.selectPhotoDetail = [{ ...base, id: 1, selectPhotoId: 1, picUrl: picture, picSize: 325, type: 0, name: '婚礼样本.png', sortSetting: 0, shootingTime: '', isSelected: 0 }];
  return state;
}
