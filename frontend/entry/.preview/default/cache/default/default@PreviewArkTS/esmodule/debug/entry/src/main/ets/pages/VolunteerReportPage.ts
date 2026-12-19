if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface VolunteerReportPage_Params {
    list?: ReportItem[];
    filter?: string;
}
import promptAction from "@ohos:promptAction";
import { httpGet, httpPut, fullUrl } from "@normalized:N&&&entry/src/main/ets/common/HttpUtil&";
import type { ReportItem, ReqAnimalStatus } from '../common/Models';
class VolunteerReportPage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__list = new ObservedPropertyObjectPU([], this, "list");
        this.__filter = new ObservedPropertySimplePU('全部', this, "filter");
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: VolunteerReportPage_Params) {
        if (params.list !== undefined) {
            this.list = params.list;
        }
        if (params.filter !== undefined) {
            this.filter = params.filter;
        }
    }
    updateStateVars(params: VolunteerReportPage_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__list.purgeDependencyOnElmtId(rmElmtId);
        this.__filter.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__list.aboutToBeDeleted();
        this.__filter.aboutToBeDeleted();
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
    private __filter: ObservedPropertySimplePU<string>;
    get filter() {
        return this.__filter.get();
    }
    set filter(newValue: string) {
        this.__filter.set(newValue);
    }
    aboutToAppear(): void {
        this.load();
    }
    load(): void {
        httpGet('/api/report').then((res) => {
            if (res.code === 200) {
                this.list = res.data as ReportItem[];
            }
        });
    }
    accept(id: number): void {
        httpPut('/api/report/' + id + '/accept').then((res) => {
            promptAction.showToast({ message: res.code === 200 ? '接单成功' : res.msg });
            this.load();
        });
    }
    complete(id: number): void {
        httpPut('/api/report/' + id + '/status', { status: '已完成' } as ReqAnimalStatus).then((res) => {
            promptAction.showToast({ message: res.code === 200 ? '已完成' : res.msg });
            this.load();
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
            Column.debugLine("entry/src/main/ets/pages/VolunteerReportPage.ets(45:5)", "entry");
            Column.width('100%');
            Column.height('100%');
            Column.backgroundColor('#f5f7fb');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/VolunteerReportPage.ets(46:7)", "entry");
            Row.width('100%');
            Row.padding(12);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('流浪上报救助');
            Text.debugLine("entry/src/main/ets/pages/VolunteerReportPage.ets(47:9)", "entry");
            Text.fontSize(18);
            Text.fontWeight(FontWeight.Bold);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Blank.create();
            Blank.debugLine("entry/src/main/ets/pages/VolunteerReportPage.ets(48:9)", "entry");
        }, Blank);
        Blank.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 6 });
            Row.debugLine("entry/src/main/ets/pages/VolunteerReportPage.ets(49:9)", "entry");
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            ForEach.create();
            const forEachItemGenFunction = _item => {
                const f = _item;
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create(f);
                    Text.debugLine("entry/src/main/ets/pages/VolunteerReportPage.ets(51:13)", "entry");
                    Text.fontSize(12);
                    Text.fontColor(this.filter === f ? '#ffffff' : '#666');
                    Text.padding({ left: 8, right: 8, top: 4, bottom: 4 });
                    Text.backgroundColor(this.filter === f ? '#5a7bd6' : '#eee');
                    Text.borderRadius(10);
                    Text.onClick(() => {
                        this.filter = f;
                        this.load();
                    });
                }, Text);
                Text.pop();
            };
            this.forEachUpdateFunction(elmtId, ['全部', '待处理', '已接单', '已完成'], forEachItemGenFunction);
        }, ForEach);
        ForEach.pop();
        Row.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            List.create();
            List.debugLine("entry/src/main/ets/pages/VolunteerReportPage.ets(64:7)", "entry");
            List.width('100%');
            List.scrollBar(BarState.Off);
        }, List);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            ForEach.create();
            const forEachItemGenFunction = _item => {
                const item = _item;
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    If.create();
                    if (this.filter === '全部' || item.status === this.filter) {
                        this.ifElseBranchUpdateFunction(0, () => {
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
                                    ListItem.debugLine("entry/src/main/ets/pages/VolunteerReportPage.ets(67:13)", "entry");
                                };
                                const deepRenderFunction = (elmtId, isInitialRender) => {
                                    itemCreation(elmtId, isInitialRender);
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Column.create({ space: 6 });
                                        Column.debugLine("entry/src/main/ets/pages/VolunteerReportPage.ets(68:15)", "entry");
                                        Column.width('100%');
                                        Column.padding(12);
                                        Column.backgroundColor(Color.White);
                                        Column.borderRadius(10);
                                        Column.margin({ left: 12, right: 12, bottom: 10 });
                                    }, Column);
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Row.create({ space: 10 });
                                        Row.debugLine("entry/src/main/ets/pages/VolunteerReportPage.ets(69:17)", "entry");
                                    }, Row);
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        If.create();
                                        if (item.image !== '') {
                                            this.ifElseBranchUpdateFunction(0, () => {
                                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                                    Image.create(fullUrl(item.image));
                                                    Image.debugLine("entry/src/main/ets/pages/VolunteerReportPage.ets(71:21)", "entry");
                                                    Image.width(60);
                                                    Image.height(60);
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
                                        Column.create({ space: 3 });
                                        Column.debugLine("entry/src/main/ets/pages/VolunteerReportPage.ets(73:19)", "entry");
                                        Column.alignItems(HorizontalAlign.Start);
                                        Column.layoutWeight(1);
                                    }, Column);
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Text.create(item.species + ' · ' + item.location);
                                        Text.debugLine("entry/src/main/ets/pages/VolunteerReportPage.ets(74:21)", "entry");
                                        Text.fontSize(15);
                                        Text.fontWeight(FontWeight.Bold);
                                    }, Text);
                                    Text.pop();
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Text.create(item.description);
                                        Text.debugLine("entry/src/main/ets/pages/VolunteerReportPage.ets(75:21)", "entry");
                                        Text.fontSize(12);
                                        Text.fontColor('#666');
                                        Text.maxLines(2);
                                    }, Text);
                                    Text.pop();
                                    Column.pop();
                                    Row.pop();
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Row.create();
                                        Row.debugLine("entry/src/main/ets/pages/VolunteerReportPage.ets(78:17)", "entry");
                                        Row.width('100%');
                                    }, Row);
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Text.create(item.status);
                                        Text.debugLine("entry/src/main/ets/pages/VolunteerReportPage.ets(79:19)", "entry");
                                        Text.fontSize(12);
                                        Text.fontColor(this.statusColor(item.status));
                                    }, Text);
                                    Text.pop();
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Blank.create();
                                        Blank.debugLine("entry/src/main/ets/pages/VolunteerReportPage.ets(80:19)", "entry");
                                    }, Blank);
                                    Blank.pop();
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        If.create();
                                        if (item.status === '待处理') {
                                            this.ifElseBranchUpdateFunction(0, () => {
                                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                                    Button.createWithLabel('接单');
                                                    Button.debugLine("entry/src/main/ets/pages/VolunteerReportPage.ets(82:21)", "entry");
                                                    Button.fontSize(13);
                                                    Button.height(32);
                                                    Button.onClick(() => { this.accept(item.id); });
                                                }, Button);
                                                Button.pop();
                                            });
                                        }
                                        else if (item.status === '已接单') {
                                            this.ifElseBranchUpdateFunction(1, () => {
                                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                                    Button.createWithLabel('完成');
                                                    Button.debugLine("entry/src/main/ets/pages/VolunteerReportPage.ets(84:21)", "entry");
                                                    Button.fontSize(13);
                                                    Button.height(32);
                                                    Button.backgroundColor('#2ea44f');
                                                    Button.onClick(() => { this.complete(item.id); });
                                                }, Button);
                                                Button.pop();
                                            });
                                        }
                                        else {
                                            this.ifElseBranchUpdateFunction(2, () => {
                                            });
                                        }
                                    }, If);
                                    If.pop();
                                    Row.pop();
                                    Column.pop();
                                    ListItem.pop();
                                };
                                this.observeComponentCreation2(itemCreation2, ListItem);
                                ListItem.pop();
                            }
                        });
                    }
                    else {
                        this.ifElseBranchUpdateFunction(1, () => {
                        });
                    }
                }, If);
                If.pop();
            };
            this.forEachUpdateFunction(elmtId, this.list, forEachItemGenFunction, (item: ReportItem) => item.id.toString(), false, false);
        }, ForEach);
        ForEach.pop();
        List.pop();
        Column.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
    static getEntryName(): string {
        return "VolunteerReportPage";
    }
}
registerNamedRoute(() => new VolunteerReportPage(undefined, {}), "", { bundleName: "com.example.straypet", moduleName: "entry", pagePath: "pages/VolunteerReportPage", pageFullPath: "entry/src/main/ets/pages/VolunteerReportPage", integratedHsp: "false", moduleType: "followWithHap" });
