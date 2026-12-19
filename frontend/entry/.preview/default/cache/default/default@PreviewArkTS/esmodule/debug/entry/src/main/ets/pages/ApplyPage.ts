if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface ApplyPage_Params {
    animalId?: number;
    animalName?: string;
    dormitory?: string;
    experience?: string;
    promise?: boolean;
}
import router from "@ohos:router";
import promptAction from "@ohos:promptAction";
import { httpPost } from "@normalized:N&&&entry/src/main/ets/common/HttpUtil&";
import type { ReqApply } from '../common/Models';
class ApplyPage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__animalId = new ObservedPropertySimplePU(0, this, "animalId");
        this.__animalName = new ObservedPropertySimplePU('', this, "animalName");
        this.__dormitory = new ObservedPropertySimplePU('', this, "dormitory");
        this.__experience = new ObservedPropertySimplePU('', this, "experience");
        this.__promise = new ObservedPropertySimplePU(true, this, "promise");
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: ApplyPage_Params) {
        if (params.animalId !== undefined) {
            this.animalId = params.animalId;
        }
        if (params.animalName !== undefined) {
            this.animalName = params.animalName;
        }
        if (params.dormitory !== undefined) {
            this.dormitory = params.dormitory;
        }
        if (params.experience !== undefined) {
            this.experience = params.experience;
        }
        if (params.promise !== undefined) {
            this.promise = params.promise;
        }
    }
    updateStateVars(params: ApplyPage_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__animalId.purgeDependencyOnElmtId(rmElmtId);
        this.__animalName.purgeDependencyOnElmtId(rmElmtId);
        this.__dormitory.purgeDependencyOnElmtId(rmElmtId);
        this.__experience.purgeDependencyOnElmtId(rmElmtId);
        this.__promise.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__animalId.aboutToBeDeleted();
        this.__animalName.aboutToBeDeleted();
        this.__dormitory.aboutToBeDeleted();
        this.__experience.aboutToBeDeleted();
        this.__promise.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __animalId: ObservedPropertySimplePU<number>;
    get animalId() {
        return this.__animalId.get();
    }
    set animalId(newValue: number) {
        this.__animalId.set(newValue);
    }
    private __animalName: ObservedPropertySimplePU<string>;
    get animalName() {
        return this.__animalName.get();
    }
    set animalName(newValue: string) {
        this.__animalName.set(newValue);
    }
    private __dormitory: ObservedPropertySimplePU<string>;
    get dormitory() {
        return this.__dormitory.get();
    }
    set dormitory(newValue: string) {
        this.__dormitory.set(newValue);
    }
    private __experience: ObservedPropertySimplePU<string>;
    get experience() {
        return this.__experience.get();
    }
    set experience(newValue: string) {
        this.__experience.set(newValue);
    }
    private __promise: ObservedPropertySimplePU<boolean>;
    get promise() {
        return this.__promise.get();
    }
    set promise(newValue: boolean) {
        this.__promise.set(newValue);
    }
    aboutToAppear(): void {
        const params = router.getParams() as Record<string, Object>;
        this.animalId = Number(params['animalId']);
        this.animalName = params['animalName'] as string;
    }
    submit(): void {
        if (this.dormitory === '') {
            promptAction.showToast({ message: '请填写居住/宿舍情况' });
            return;
        }
        if (this.experience === '') {
            promptAction.showToast({ message: '请填写养宠经验' });
            return;
        }
        httpPost('/api/adoption', {
            animalId: this.animalId,
            dormitory: this.dormitory,
            experience: this.experience,
            promise: this.promise ? 1 : 0
        } as ReqApply).then((res) => {
            if (res.code === 200) {
                promptAction.showToast({ message: '领养申请已提交，等待审核' });
                router.back();
            }
            else {
                promptAction.showToast({ message: res.msg });
            }
        }).catch((err: Error) => {
            promptAction.showToast({ message: '网络错误' });
        });
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/ApplyPage.ets(48:5)", "entry");
            Column.width('100%');
            Column.height('100%');
            Column.backgroundColor('#f5f7fb');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/ApplyPage.ets(49:7)", "entry");
            Row.width('100%');
            Row.padding(16);
            Row.justifyContent(FlexAlign.Start);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('申请领养 ' + this.animalName);
            Text.debugLine("entry/src/main/ets/pages/ApplyPage.ets(50:9)", "entry");
            Text.fontSize(18);
            Text.fontWeight(FontWeight.Bold);
        }, Text);
        Text.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Scroll.create();
            Scroll.debugLine("entry/src/main/ets/pages/ApplyPage.ets(53:7)", "entry");
            Scroll.width('100%');
            Scroll.scrollBar(BarState.Off);
        }, Scroll);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 12 });
            Column.debugLine("entry/src/main/ets/pages/ApplyPage.ets(54:9)", "entry");
            Column.width('100%');
            Column.alignItems(HorizontalAlign.Center);
            Column.padding({ bottom: 20 });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('请如实填写以下信息，志愿者将根据情况进行审核。');
            Text.debugLine("entry/src/main/ets/pages/ApplyPage.ets(55:11)", "entry");
            Text.fontSize(12);
            Text.fontColor('#8a8a8a');
            Text.width('92%');
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            TextInput.create({ placeholder: '宿舍/居住情况（如：3号楼单人间，已征得舍友同意）' });
            TextInput.debugLine("entry/src/main/ets/pages/ApplyPage.ets(57:11)", "entry");
            TextInput.width('92%');
            TextInput.height(44);
            TextInput.onChange((v: string) => { this.dormitory = v; });
        }, TextInput);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            TextArea.create({ placeholder: '养宠经验（如：曾养过猫两年）' });
            TextArea.debugLine("entry/src/main/ets/pages/ApplyPage.ets(61:11)", "entry");
            TextArea.width('92%');
            TextArea.height(90);
            TextArea.onChange((v: string) => { this.experience = v; });
        }, TextArea);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/ApplyPage.ets(65:11)", "entry");
            Row.width('92%');
            Row.justifyContent(FlexAlign.Start);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Checkbox.create();
            Checkbox.debugLine("entry/src/main/ets/pages/ApplyPage.ets(66:13)", "entry");
            Checkbox.select(this.promise);
            Checkbox.onChange((v: boolean) => { this.promise = v; });
        }, Checkbox);
        Checkbox.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('我承诺：领养后不弃养、不虐待，负责到底');
            Text.debugLine("entry/src/main/ets/pages/ApplyPage.ets(68:13)", "entry");
            Text.fontSize(14);
        }, Text);
        Text.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Button.createWithLabel('提交申请');
            Button.debugLine("entry/src/main/ets/pages/ApplyPage.ets(71:11)", "entry");
            Button.width('92%');
            Button.height(46);
            Button.fontSize(17);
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
    static getEntryName(): string {
        return "ApplyPage";
    }
}
registerNamedRoute(() => new ApplyPage(undefined, {}), "", { bundleName: "com.example.straypet", moduleName: "entry", pagePath: "pages/ApplyPage", pageFullPath: "entry/src/main/ets/pages/ApplyPage", integratedHsp: "false", moduleType: "followWithHap" });
