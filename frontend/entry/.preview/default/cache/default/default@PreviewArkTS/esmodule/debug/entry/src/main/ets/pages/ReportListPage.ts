if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface ReportListPage_Params {
    list?: ReportItem[];
}
import promptAction from "@ohos:promptAction";
import { httpGet, fullUrl } from "@normalized:N&&&entry/src/main/ets/common/HttpUtil&";
import type { ReportItem } from '../common/Models';
class ReportListPage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__list = new ObservedPropertyObjectPU([], this, "list");
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: ReportListPage_Params) {
        if (params.list !== undefined) {
            this.list = params.list;
        }
    }
    updateStateVars(params: ReportListPage_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__list.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__list.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __list: ObservedPropertyObjectPU<ReportItem[]>;
    get list() {
        return this.__list.get();
    }
    set list(newValue: ReportItem[]) {
        this.__list.set(newValue);
    }
    aboutToAppear(): void {
        httpGet('/api/report/mine').then((res) => {
            if (res.code === 200) {
                this.list = res.data as ReportItem[];
            }
            else {
                promptAction.showToast({ message: res.msg });
            }
        });
    }
    statusColor(s: string): string {
        if (s === '已完成')
            return '#2ea44f';
        if (s === '已接单')
            return '#e67e22';
        return '#8a8a8a';
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/ReportListPage.ets(28:5)", "entry");
            Column.width('100%');
            Column.height('100%');
            Column.backgroundColor('#f5f7fb');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/ReportListPage.ets(29:7)", "entry");
            Row.width('100%');
            Row.padding(16);
            Row.justifyContent(FlexAlign.Start);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('我的上报记录');
            Text.debugLine("entry/src/main/ets/pages/ReportListPage.ets(29:15)", "entry");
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
                        Text.create('暂无上报记录');
                        Text.debugLine("entry/src/main/ets/pages/ReportListPage.ets(33:9)", "entry");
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
                        List.debugLine("entry/src/main/ets/pages/ReportListPage.ets(35:9)", "entry");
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
                                    ListItem.debugLine("entry/src/main/ets/pages/ReportListPage.ets(37:13)", "entry");
                                };
                                const deepRenderFunction = (elmtId, isInitialRender) => {
                                    itemCreation(elmtId, isInitialRender);
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Row.create({ space: 10 });
                                        Row.debugLine("entry/src/main/ets/pages/ReportListPage.ets(38:15)", "entry");
                                        Row.width('100%');
                                        Row.padding(12);
                                        Row.backgroundColor(Color.White);
                                        Row.borderRadius(10);
                                        Row.margin({ left: 12, right: 12, bottom: 10 });
                                    }, Row);
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        If.create();
                                        if (item.image !== '') {
                                            this.ifElseBranchUpdateFunction(0, () => {
                                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                                    Image.create(fullUrl(item.image));
                                                    Image.debugLine("entry/src/main/ets/pages/ReportListPage.ets(40:19)", "entry");
                                                    Image.width(64);
                                                    Image.height(64);
                                                    Image.borderRadius(6);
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
                                        Column.create({ space: 5 });
                                        Column.debugLine("entry/src/main/ets/pages/ReportListPage.ets(42:17)", "entry");
                                        Column.layoutWeight(1);
                                        Column.alignItems(HorizontalAlign.Start);
                                    }, Column);
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Row.create();
                                        Row.debugLine("entry/src/main/ets/pages/ReportListPage.ets(43:19)", "entry");
                                        Row.width('100%');
                                    }, Row);
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Text.create(item.species);
                                        Text.debugLine("entry/src/main/ets/pages/ReportListPage.ets(44:21)", "entry");
                                        Text.fontSize(15);
                                        Text.fontWeight(FontWeight.Bold);
                                    }, Text);
                                    Text.pop();
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Blank.create();
                                        Blank.debugLine("entry/src/main/ets/pages/ReportListPage.ets(45:21)", "entry");
                                    }, Blank);
                                    Blank.pop();
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Text.create(item.status);
                                        Text.debugLine("entry/src/main/ets/pages/ReportListPage.ets(46:21)", "entry");
                                        Text.fontSize(12);
                                        Text.fontColor(this.statusColor(item.status));
                                    }, Text);
                                    Text.pop();
                                    Row.pop();
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Text.create(item.location);
                                        Text.debugLine("entry/src/main/ets/pages/ReportListPage.ets(48:19)", "entry");
                                        Text.fontSize(13);
                                        Text.fontColor('#555');
                                    }, Text);
                                    Text.pop();
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Text.create(item.description);
                                        Text.debugLine("entry/src/main/ets/pages/ReportListPage.ets(49:19)", "entry");
                                        Text.fontSize(12);
                                        Text.fontColor('#888');
                                        Text.maxLines(1);
                                    }, Text);
                                    Text.pop();
                                    Column.pop();
                                    Row.pop();
                                    ListItem.pop();
                                };
                                this.observeComponentCreation2(itemCreation2, ListItem);
                                ListItem.pop();
                            }
                        };
                        this.forEachUpdateFunction(elmtId, this.list, forEachItemGenFunction, (item: ReportItem) => item.id.toString(), false, false);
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
        return "ReportListPage";
    }
}
registerNamedRoute(() => new ReportListPage(undefined, {}), "", { bundleName: "com.example.straypet", moduleName: "entry", pagePath: "pages/ReportListPage", pageFullPath: "entry/src/main/ets/pages/ReportListPage", integratedHsp: "false", moduleType: "followWithHap" });
