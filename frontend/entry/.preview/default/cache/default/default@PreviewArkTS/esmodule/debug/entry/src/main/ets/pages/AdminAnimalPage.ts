if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface AdminAnimalPage_Params {
    pending?: Animal[];
    approved?: Animal[];
}
import promptAction from "@ohos:promptAction";
import { httpGet, httpPut, fullUrl } from "@normalized:N&&&entry/src/main/ets/common/HttpUtil&";
import type { Animal, ReqAuditNum } from '../common/Models';
class AdminAnimalPage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__pending = new ObservedPropertyObjectPU([], this, "pending");
        this.__approved = new ObservedPropertyObjectPU([], this, "approved");
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: AdminAnimalPage_Params) {
        if (params.pending !== undefined) {
            this.pending = params.pending;
        }
        if (params.approved !== undefined) {
            this.approved = params.approved;
        }
    }
    updateStateVars(params: AdminAnimalPage_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__pending.purgeDependencyOnElmtId(rmElmtId);
        this.__approved.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__pending.aboutToBeDeleted();
        this.__approved.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __pending: ObservedPropertyObjectPU<Animal[]>;
    get pending() {
        return this.__pending.get();
    }
    set pending(newValue: Animal[]) {
        this.__pending.set(newValue);
    }
    private __approved: ObservedPropertyObjectPU<Animal[]>;
    get approved() {
        return this.__approved.get();
    }
    set approved(newValue: Animal[]) {
        this.__approved.set(newValue);
    }
    aboutToAppear(): void {
        this.load();
    }
    load(): void {
        httpGet('/api/animal/pending').then((res) => {
            if (res.code === 200) {
                this.pending = res.data as Animal[];
            }
        });
        httpGet('/api/animal').then((res) => {
            if (res.code === 200) {
                this.approved = res.data as Animal[];
            }
        });
    }
    audit(id: number, audit: number): void {
        httpPut('/api/animal/' + id + '/audit', { audit: audit } as ReqAuditNum).then((res) => {
            promptAction.showToast({ message: audit === 1 ? '已通过' : '已下架' });
            this.load();
        });
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Scroll.create();
            Scroll.debugLine("entry/src/main/ets/pages/AdminAnimalPage.ets(37:5)", "entry");
            Scroll.width('100%');
            Scroll.height('100%');
            Scroll.backgroundColor('#f5f7fb');
            Scroll.scrollBar(BarState.Off);
        }, Scroll);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/AdminAnimalPage.ets(38:7)", "entry");
            Column.width('100%');
            Column.alignItems(HorizontalAlign.Center);
            Column.padding({ bottom: 20 });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('待审核档案');
            Text.debugLine("entry/src/main/ets/pages/AdminAnimalPage.ets(39:9)", "entry");
            Text.fontSize(16);
            Text.fontWeight(FontWeight.Bold);
            Text.width('94%');
            Text.textAlign(TextAlign.Start);
            Text.padding({ top: 12, bottom: 6 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.pending.length === 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('暂无待审核档案');
                        Text.debugLine("entry/src/main/ets/pages/AdminAnimalPage.ets(42:11)", "entry");
                        Text.fontSize(13);
                        Text.fontColor('#b0b0b0');
                        Text.margin({ top: 10 });
                    }, Text);
                    Text.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        ForEach.create();
                        const forEachItemGenFunction = _item => {
                            const item = _item;
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Column.create({ space: 6 });
                                Column.debugLine("entry/src/main/ets/pages/AdminAnimalPage.ets(45:13)", "entry");
                                Column.width('94%');
                                Column.padding(12);
                                Column.backgroundColor(Color.White);
                                Column.borderRadius(10);
                                Column.margin({ bottom: 8 });
                            }, Column);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Row.create({ space: 10 });
                                Row.debugLine("entry/src/main/ets/pages/AdminAnimalPage.ets(46:15)", "entry");
                                Row.width('100%');
                            }, Row);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Image.create(fullUrl(item.photos.split(',')[0]));
                                Image.debugLine("entry/src/main/ets/pages/AdminAnimalPage.ets(47:17)", "entry");
                                Image.width(60);
                                Image.height(60);
                                Image.borderRadius(6);
                                Image.objectFit(ImageFit.Cover);
                            }, Image);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Column.create({ space: 3 });
                                Column.debugLine("entry/src/main/ets/pages/AdminAnimalPage.ets(48:17)", "entry");
                                Column.alignItems(HorizontalAlign.Start);
                                Column.layoutWeight(1);
                            }, Column);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Text.create(item.name + ' · ' + item.species);
                                Text.debugLine("entry/src/main/ets/pages/AdminAnimalPage.ets(49:19)", "entry");
                                Text.fontSize(15);
                                Text.fontWeight(FontWeight.Bold);
                            }, Text);
                            Text.pop();
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Text.create(item.rescueLocation);
                                Text.debugLine("entry/src/main/ets/pages/AdminAnimalPage.ets(50:19)", "entry");
                                Text.fontSize(12);
                                Text.fontColor('#888');
                            }, Text);
                            Text.pop();
                            Column.pop();
                            Row.pop();
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Row.create({ space: 10 });
                                Row.debugLine("entry/src/main/ets/pages/AdminAnimalPage.ets(53:15)", "entry");
                                Row.width('100%');
                                Row.justifyContent(FlexAlign.End);
                            }, Row);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Button.createWithLabel('通过');
                                Button.debugLine("entry/src/main/ets/pages/AdminAnimalPage.ets(54:17)", "entry");
                                Button.fontSize(13);
                                Button.height(32);
                                Button.backgroundColor('#2ea44f');
                                Button.onClick(() => { this.audit(item.id, 1); });
                            }, Button);
                            Button.pop();
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Button.createWithLabel('下架');
                                Button.debugLine("entry/src/main/ets/pages/AdminAnimalPage.ets(56:17)", "entry");
                                Button.fontSize(13);
                                Button.height(32);
                                Button.backgroundColor('#e74c3c');
                                Button.onClick(() => { this.audit(item.id, 2); });
                            }, Button);
                            Button.pop();
                            Row.pop();
                            Column.pop();
                        };
                        this.forEachUpdateFunction(elmtId, this.pending, forEachItemGenFunction, (item: Animal) => item.id.toString(), false, false);
                    }, ForEach);
                    ForEach.pop();
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('已上架档案（可下架违规内容）');
            Text.debugLine("entry/src/main/ets/pages/AdminAnimalPage.ets(64:9)", "entry");
            Text.fontSize(16);
            Text.fontWeight(FontWeight.Bold);
            Text.width('94%');
            Text.textAlign(TextAlign.Start);
            Text.padding({ top: 12, bottom: 6 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            ForEach.create();
            const forEachItemGenFunction = _item => {
                const item = _item;
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Column.create({ space: 6 });
                    Column.debugLine("entry/src/main/ets/pages/AdminAnimalPage.ets(67:11)", "entry");
                    Column.width('94%');
                    Column.padding(12);
                    Column.backgroundColor(Color.White);
                    Column.borderRadius(10);
                    Column.margin({ bottom: 8 });
                }, Column);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Row.create({ space: 10 });
                    Row.debugLine("entry/src/main/ets/pages/AdminAnimalPage.ets(68:13)", "entry");
                    Row.width('100%');
                }, Row);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Image.create(fullUrl(item.photos.split(',')[0]));
                    Image.debugLine("entry/src/main/ets/pages/AdminAnimalPage.ets(69:15)", "entry");
                    Image.width(60);
                    Image.height(60);
                    Image.borderRadius(6);
                    Image.objectFit(ImageFit.Cover);
                }, Image);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Column.create({ space: 3 });
                    Column.debugLine("entry/src/main/ets/pages/AdminAnimalPage.ets(70:15)", "entry");
                    Column.alignItems(HorizontalAlign.Start);
                    Column.layoutWeight(1);
                }, Column);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create(item.name + ' · ' + item.species + ' · ' + item.status);
                    Text.debugLine("entry/src/main/ets/pages/AdminAnimalPage.ets(71:17)", "entry");
                    Text.fontSize(15);
                    Text.fontWeight(FontWeight.Bold);
                }, Text);
                Text.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create(item.rescueLocation);
                    Text.debugLine("entry/src/main/ets/pages/AdminAnimalPage.ets(72:17)", "entry");
                    Text.fontSize(12);
                    Text.fontColor('#888');
                }, Text);
                Text.pop();
                Column.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Button.createWithLabel('下架');
                    Button.debugLine("entry/src/main/ets/pages/AdminAnimalPage.ets(74:15)", "entry");
                    Button.fontSize(12);
                    Button.height(30);
                    Button.backgroundColor('#e67e22');
                    Button.onClick(() => { this.audit(item.id, 2); });
                }, Button);
                Button.pop();
                Row.pop();
                Column.pop();
            };
            this.forEachUpdateFunction(elmtId, this.approved, forEachItemGenFunction, (item: Animal) => item.id.toString(), false, false);
        }, ForEach);
        ForEach.pop();
        Column.pop();
        Scroll.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
    static getEntryName(): string {
        return "AdminAnimalPage";
    }
}
registerNamedRoute(() => new AdminAnimalPage(undefined, {}), "", { bundleName: "com.example.straypet", moduleName: "entry", pagePath: "pages/AdminAnimalPage", pageFullPath: "entry/src/main/ets/pages/AdminAnimalPage", integratedHsp: "false", moduleType: "followWithHap" });
