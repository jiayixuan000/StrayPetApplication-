if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface ReportContent_Params {
    species?: string;
    location?: string;
    description?: string;
    imageUrl?: string;
    uploading?: boolean;
    submitting?: boolean;
}
import router from "@ohos:router";
import promptAction from "@ohos:promptAction";
import { httpPost } from "@normalized:N&&&entry/src/main/ets/common/HttpUtil&";
import { fullUrl } from "@normalized:N&&&entry/src/main/ets/common/HttpUtil&";
import { pickAndUpload } from "@normalized:N&&&entry/src/main/ets/common/PhotoUtil&";
import type { ReqReportBody } from '../../common/Models';
export class ReportContent extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__species = new ObservedPropertySimplePU('猫', this, "species");
        this.__location = new ObservedPropertySimplePU('', this, "location");
        this.__description = new ObservedPropertySimplePU('', this, "description");
        this.__imageUrl = new ObservedPropertySimplePU('', this, "imageUrl");
        this.__uploading = new ObservedPropertySimplePU(false, this, "uploading");
        this.__submitting = new ObservedPropertySimplePU(false, this, "submitting");
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: ReportContent_Params) {
        if (params.species !== undefined) {
            this.species = params.species;
        }
        if (params.location !== undefined) {
            this.location = params.location;
        }
        if (params.description !== undefined) {
            this.description = params.description;
        }
        if (params.imageUrl !== undefined) {
            this.imageUrl = params.imageUrl;
        }
        if (params.uploading !== undefined) {
            this.uploading = params.uploading;
        }
        if (params.submitting !== undefined) {
            this.submitting = params.submitting;
        }
    }
    updateStateVars(params: ReportContent_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__species.purgeDependencyOnElmtId(rmElmtId);
        this.__location.purgeDependencyOnElmtId(rmElmtId);
        this.__description.purgeDependencyOnElmtId(rmElmtId);
        this.__imageUrl.purgeDependencyOnElmtId(rmElmtId);
        this.__uploading.purgeDependencyOnElmtId(rmElmtId);
        this.__submitting.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__species.aboutToBeDeleted();
        this.__location.aboutToBeDeleted();
        this.__description.aboutToBeDeleted();
        this.__imageUrl.aboutToBeDeleted();
        this.__uploading.aboutToBeDeleted();
        this.__submitting.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __species: ObservedPropertySimplePU<string>;
    get species() {
        return this.__species.get();
    }
    set species(newValue: string) {
        this.__species.set(newValue);
    }
    private __location: ObservedPropertySimplePU<string>;
    get location() {
        return this.__location.get();
    }
    set location(newValue: string) {
        this.__location.set(newValue);
    }
    private __description: ObservedPropertySimplePU<string>;
    get description() {
        return this.__description.get();
    }
    set description(newValue: string) {
        this.__description.set(newValue);
    }
    private __imageUrl: ObservedPropertySimplePU<string>;
    get imageUrl() {
        return this.__imageUrl.get();
    }
    set imageUrl(newValue: string) {
        this.__imageUrl.set(newValue);
    }
    private __uploading: ObservedPropertySimplePU<boolean>;
    get uploading() {
        return this.__uploading.get();
    }
    set uploading(newValue: boolean) {
        this.__uploading.set(newValue);
    }
    private __submitting: ObservedPropertySimplePU<boolean>;
    get submitting() {
        return this.__submitting.get();
    }
    set submitting(newValue: boolean) {
        this.__submitting.set(newValue);
    }
    choosePhoto(): void {
        this.uploading = true;
        pickAndUpload().then((url: string) => {
            this.uploading = false;
            this.imageUrl = url;
        }).catch((err: Error) => {
            this.uploading = false;
            promptAction.showToast({ message: '未选择图片或上传失败' });
        });
    }
    submit(): void {
        if (this.location === '') {
            promptAction.showToast({ message: '请填写发现位置' });
            return;
        }
        this.submitting = true;
        httpPost('/api/report', {
            species: this.species,
            location: this.location,
            description: this.description,
            image: this.imageUrl
        } as ReqReportBody).then((res) => {
            this.submitting = false;
            if (res.code === 200) {
                promptAction.showToast({ message: '上报成功，等待志愿者接单' });
                this.location = '';
                this.description = '';
                this.imageUrl = '';
            }
            else {
                promptAction.showToast({ message: res.msg });
            }
        }).catch((err: Error) => {
            this.submitting = false;
            promptAction.showToast({ message: '网络错误' });
        });
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/report/ReportContent.ets(56:5)", "entry");
            Column.width('100%');
            Column.height('100%');
            Column.backgroundColor('#f5f7fb');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/report/ReportContent.ets(57:7)", "entry");
            Row.width('100%');
            Row.padding(16);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('流浪动物上报');
            Text.debugLine("entry/src/main/ets/pages/report/ReportContent.ets(58:9)", "entry");
            Text.fontSize(18);
            Text.fontWeight(FontWeight.Bold);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Blank.create();
            Blank.debugLine("entry/src/main/ets/pages/report/ReportContent.ets(59:9)", "entry");
        }, Blank);
        Blank.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('我的上报记录 >');
            Text.debugLine("entry/src/main/ets/pages/report/ReportContent.ets(60:9)", "entry");
            Text.fontSize(13);
            Text.fontColor('#5a7bd6');
            Text.onClick(() => { router.pushUrl({ url: 'pages/ReportListPage' }); });
        }, Text);
        Text.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Scroll.create();
            Scroll.debugLine("entry/src/main/ets/pages/report/ReportContent.ets(64:7)", "entry");
            Scroll.width('100%');
            Scroll.scrollBar(BarState.Off);
        }, Scroll);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 12 });
            Column.debugLine("entry/src/main/ets/pages/report/ReportContent.ets(65:9)", "entry");
            Column.width('100%');
            Column.padding({ bottom: 20 });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('发现流浪/受伤的猫狗？请填写以下信息，志愿者会尽快接单救助。');
            Text.debugLine("entry/src/main/ets/pages/report/ReportContent.ets(66:11)", "entry");
            Text.fontSize(13);
            Text.fontColor('#8a8a8a');
            Text.width('92%');
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 种类选择
            Row.create({ space: 16 });
            Row.debugLine("entry/src/main/ets/pages/report/ReportContent.ets(70:11)", "entry");
            // 种类选择
            Row.width('92%');
            // 种类选择
            Row.justifyContent(FlexAlign.Start);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            ForEach.create();
            const forEachItemGenFunction = _item => {
                const s = _item;
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create(s);
                    Text.debugLine("entry/src/main/ets/pages/report/ReportContent.ets(72:15)", "entry");
                    Text.fontSize(15);
                    Text.fontColor(this.species === s ? '#ffffff' : '#444');
                    Text.padding({ left: 20, right: 20, top: 8, bottom: 8 });
                    Text.backgroundColor(this.species === s ? '#5a7bd6' : '#eee');
                    Text.borderRadius(18);
                    Text.onClick(() => { this.species = s; });
                }, Text);
                Text.pop();
            };
            this.forEachUpdateFunction(elmtId, ['猫', '狗'], forEachItemGenFunction);
        }, ForEach);
        ForEach.pop();
        // 种类选择
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            TextInput.create({ placeholder: '发现位置（如：图书馆东侧花坛）' });
            TextInput.debugLine("entry/src/main/ets/pages/report/ReportContent.ets(82:11)", "entry");
            TextInput.width('92%');
            TextInput.height(44);
            TextInput.onChange((v: string) => { this.location = v; });
        }, TextInput);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            TextArea.create({ placeholder: '描述情况（受伤情况、是否亲人等）' });
            TextArea.debugLine("entry/src/main/ets/pages/report/ReportContent.ets(86:11)", "entry");
            TextArea.width('92%');
            TextArea.height(90);
        }, TextArea);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 图片
            Column.create({ space: 8 });
            Column.debugLine("entry/src/main/ets/pages/report/ReportContent.ets(90:11)", "entry");
            // 图片
            Column.width('92%');
            // 图片
            Column.alignItems(HorizontalAlign.Start);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.imageUrl !== '') {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Image.create(fullUrl(this.imageUrl));
                        Image.debugLine("entry/src/main/ets/pages/report/ReportContent.ets(92:15)", "entry");
                        Image.width(140);
                        Image.height(110);
                        Image.borderRadius(8);
                        Image.objectFit(ImageFit.Cover);
                    }, Image);
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Button.createWithLabel(this.imageUrl !== '' ? '重新选择照片' : '上传现场照片');
            Button.debugLine("entry/src/main/ets/pages/report/ReportContent.ets(94:13)", "entry");
            Button.fontSize(14);
            Button.enabled(!this.uploading);
            Button.onClick(() => { this.choosePhoto(); });
        }, Button);
        Button.pop();
        // 图片
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Button.createWithLabel('提交上报');
            Button.debugLine("entry/src/main/ets/pages/report/ReportContent.ets(100:11)", "entry");
            Button.width('92%');
            Button.height(46);
            Button.fontSize(17);
            Button.enabled(!this.submitting);
            Button.backgroundColor('#e67e22');
            Button.onClick(() => { this.submit(); });
        }, Button);
        Button.pop();
        Column.pop();
        Scroll.pop();
        Column.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
}
