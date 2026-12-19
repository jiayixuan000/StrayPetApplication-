if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface MyAdoptionsPage_Params {
    list?: Adoption[];
}
import promptAction from "@ohos:promptAction";
import { httpGet } from "@normalized:N&&&entry/src/main/ets/common/HttpUtil&";
import type { Adoption } from '../common/Models';
class MyAdoptionsPage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__list = new ObservedPropertyObjectPU([], this, "list");
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: MyAdoptionsPage_Params) {
        if (params.list !== undefined) {
            this.list = params.list;
        }
    }
    updateStateVars(params: MyAdoptionsPage_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__list.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__list.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __list: ObservedPropertyObjectPU<Adoption[]>;
    get list() {
        return this.__list.get();
    }
    set list(newValue: Adoption[]) {
        this.__list.set(newValue);
    }
    aboutToAppear(): void {
        httpGet('/api/adoption/mine').then((res) => {
            if (res.code === 200) {
                this.list = res.data as Adoption[];
            }
            else {
                promptAction.showToast({ message: res.msg });
            }
        });
    }
    statusColor(s: string): string {
        if (s === '通过')
            return '#2ea44f';
        if (s === '驳回')
            return '#e74c3c';
        return '#e67e22';
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/MyAdoptionsPage.ets(28:5)", "entry");
            Column.width('100%');
            Column.height('100%');
            Column.backgroundColor('#f5f7fb');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/MyAdoptionsPage.ets(29:7)", "entry");
            Row.width('100%');
            Row.padding(16);
            Row.justifyContent(FlexAlign.Start);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('我的领养申请');
            Text.debugLine("entry/src/main/ets/pages/MyAdoptionsPage.ets(29:15)", "entry");
            Text.fontSize(18);
            Text.fontWeight(FontWeight.Bold);
        }, Text);
        Text.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.list.length === 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('暂无领养申请');
                        Text.debugLine("entry/src/main/ets/pages/MyAdoptionsPage.ets(33:9)", "entry");
                        Text.fontSize(14);
                        Text.fontColor('#b0b0b0');
                        Text.margin({ top: 60 });
                    }, Text);
                    Text.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        List.create();
                        List.debugLine("entry/src/main/ets/pages/MyAdoptionsPage.ets(35:9)", "entry");
                        List.width('100%');
                        List.scrollBar(BarState.Off);
                    }, List);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        ForEach.create();
                        const forEachItemGenFunction = _item => {
                            const item = _item;
                            {
                                const itemCreation = (elmtId, isInitialRender) => {
                                    ViewStackProcessor.StartGetAccessRecordingFor(elmtId);
                                    ListItem.create(deepRenderFunction, true);
                                    if (!isInitialRender) {
                                        ListItem.pop();
                                    }
                                    ViewStackProcessor.StopGetAccessRecording();
                                };
                                const itemCreation2 = (elmtId, isInitialRender) => {
                                    ListItem.create(deepRenderFunction, true);
                                    ListItem.debugLine("entry/src/main/ets/pages/MyAdoptionsPage.ets(37:13)", "entry");
                                };
                                const deepRenderFunction = (elmtId, isInitialRender) => {
                                    itemCreation(elmtId, isInitialRender);
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Column.create({ space: 6 });
                                        Column.debugLine("entry/src/main/ets/pages/MyAdoptionsPage.ets(38:15)", "entry");
                                        Column.width('100%');
                                        Column.padding(12);
                                        Column.backgroundColor(Color.White);
                                        Column.borderRadius(10);
                                        Column.margin({ left: 12, right: 12, bottom: 10 });
                                    }, Column);
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Row.create();
                                        Row.debugLine("entry/src/main/ets/pages/MyAdoptionsPage.ets(39:17)", "entry");
                                        Row.width('100%');
                                    }, Row);
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Text.create('动物ID：' + item.animalId);
                                        Text.debugLine("entry/src/main/ets/pages/MyAdoptionsPage.ets(40:19)", "entry");
                                        Text.fontSize(15);
                                        Text.fontWeight(FontWeight.Bold);
                                    }, Text);
                                    Text.pop();
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Blank.create();
                                        Blank.debugLine("entry/src/main/ets/pages/MyAdoptionsPage.ets(41:19)", "entry");
                                    }, Blank);
                                    Blank.pop();
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Text.create(item.status);
                                        Text.debugLine("entry/src/main/ets/pages/MyAdoptionsPage.ets(42:19)", "entry");
                                        Text.fontSize(13);
                                        Text.fontColor(this.statusColor(item.status));
                                    }, Text);
                                    Text.pop();
                                    Row.pop();
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Text.create('居住情况：' + item.dormitory);
                                        Text.debugLine("entry/src/main/ets/pages/MyAdoptionsPage.ets(44:17)", "entry");
                                        Text.fontSize(13);
                                        Text.fontColor('#555');
                                    }, Text);
                                    Text.pop();
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Text.create('养宠经验：' + item.experience);
                                        Text.debugLine("entry/src/main/ets/pages/MyAdoptionsPage.ets(45:17)", "entry");
                                        Text.fontSize(13);
                                        Text.fontColor('#555');
                                        Text.maxLines(2);
                                    }, Text);
                                    Text.pop();
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        If.create();
                                        if (item.status === '驳回') {
                                            this.ifElseBranchUpdateFunction(0, () => {
                                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                                    Text.create('驳回理由：' + (item.rejectReason === null ? '未说明' : item.rejectReason));
                                                    Text.debugLine("entry/src/main/ets/pages/MyAdoptionsPage.ets(47:19)", "entry");
                                                    Text.fontSize(13);
                                                    Text.fontColor('#e74c3c');
                                                }, Text);
                                                Text.pop();
                                            });
                                        }
                                        else {
                                            this.ifElseBranchUpdateFunction(1, () => {
                                            });
                                        }
                                    }, If);
                                    If.pop();
                                    Column.pop();
                                    ListItem.pop();
                                };
                                this.observeComponentCreation2(itemCreation2, ListItem);
                                ListItem.pop();
                            }
                        };
                        this.forEachUpdateFunction(elmtId, this.list, forEachItemGenFunction, (s: Adoption) => s.id.toString(), false, false);
                    }, ForEach);
                    ForEach.pop();
                    List.pop();
                });
            }
        }, If);
        If.pop();
        Column.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
    static getEntryName(): string {
        return "MyAdoptionsPage";
    }
}
registerNamedRoute(() => new MyAdoptionsPage(undefined, {}), "", { bundleName: "com.example.straypet", moduleName: "entry", pagePath: "pages/MyAdoptionsPage", pageFullPath: "entry/src/main/ets/pages/MyAdoptionsPage", integratedHsp: "false", moduleType: "followWithHap" });
