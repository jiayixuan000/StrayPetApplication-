if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface VolunteerAdoptionPage_Params {
    list?: Adoption[];
    filter?: string;
}
import promptAction from "@ohos:promptAction";
import { httpGet, httpPut, httpPost } from "@normalized:N&&&entry/src/main/ets/common/HttpUtil&";
import type { Adoption, ReqAudit, ReqFollowUp } from '../common/Models';
class VolunteerAdoptionPage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__list = new ObservedPropertyObjectPU([], this, "list");
        this.__filter = new ObservedPropertySimplePU('待审核', this, "filter");
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: VolunteerAdoptionPage_Params) {
        if (params.list !== undefined) {
            this.list = params.list;
        }
        if (params.filter !== undefined) {
            this.filter = params.filter;
        }
    }
    updateStateVars(params: VolunteerAdoptionPage_Params) {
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
    private __list: ObservedPropertyObjectPU<Adoption[]>;
    get list() {
        return this.__list.get();
    }
    set list(newValue: Adoption[]) {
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
        httpGet('/api/adoption').then((res) => {
            if (res.code === 200) {
                this.list = res.data as Adoption[];
            }
        });
    }
    pass(id: number): void {
        httpPut('/api/adoption/' + id + '/audit', { audit: '通过' } as ReqAudit).then((res) => {
            promptAction.showToast({ message: res.code === 200 ? '已通过' : res.msg });
            this.load();
        });
    }
    reject(id: number): void {
        // 简化实现：以默认理由驳回（如需自定义理由可在后端扩展）
        httpPut('/api/adoption/' + id + '/audit', { audit: '驳回', rejectReason: '居住条件或养宠经验不符合要求，请完善后重新申请。' } as ReqAudit)
            .then((res) => {
            promptAction.showToast({ message: '已驳回' });
            this.load();
        });
    }
    addFollowUp(id: number): void {
        this.showFollowDialog(id);
    }
    showFollowDialog(id: number): void {
        AlertDialog.show({
            title: '添加回访记录',
            message: '选择回访周期并填写内容（一周/一个月/三个月）',
            primaryButton: { value: '一周', action: () => { this.postFollow(id, 1); } },
            secondaryButton: { value: '一个月', action: () => { this.postFollow(id, 2); } }
        });
    }
    postFollow(id: number, round: number): void {
        const content: string = round + ' 周期回访打卡：动物状态良好，由领养人照顾。';
        httpPost('/api/adoption/' + id + '/followUp', { round: round, content: content, image: '' } as ReqFollowUp)
            .then((res) => {
            promptAction.showToast({ message: res.code === 200 ? '回访已记录' : res.msg });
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
            Column.debugLine("entry/src/main/ets/pages/VolunteerAdoptionPage.ets(68:5)", "entry");
            Column.width('100%');
            Column.height('100%');
            Column.backgroundColor('#f5f7fb');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/VolunteerAdoptionPage.ets(69:7)", "entry");
            Row.width('100%');
            Row.padding(12);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('领养申请审核');
            Text.debugLine("entry/src/main/ets/pages/VolunteerAdoptionPage.ets(70:9)", "entry");
            Text.fontSize(18);
            Text.fontWeight(FontWeight.Bold);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Blank.create();
            Blank.debugLine("entry/src/main/ets/pages/VolunteerAdoptionPage.ets(71:9)", "entry");
        }, Blank);
        Blank.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 6 });
            Row.debugLine("entry/src/main/ets/pages/VolunteerAdoptionPage.ets(72:9)", "entry");
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            ForEach.create();
            const forEachItemGenFunction = _item => {
                const f = _item;
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create(f);
                    Text.debugLine("entry/src/main/ets/pages/VolunteerAdoptionPage.ets(74:13)", "entry");
                    Text.fontSize(12);
                    Text.fontColor(this.filter === f ? '#ffffff' : '#666');
                    Text.padding({ left: 8, right: 8, top: 4, bottom: 4 });
                    Text.backgroundColor(this.filter === f ? '#5a7bd6' : '#eee');
                    Text.borderRadius(10);
                    Text.onClick(() => { this.filter = f; });
                }, Text);
                Text.pop();
            };
            this.forEachUpdateFunction(elmtId, ['待审核', '通过', '驳回', '全部'], forEachItemGenFunction);
        }, ForEach);
        ForEach.pop();
        Row.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            List.create();
            List.debugLine("entry/src/main/ets/pages/VolunteerAdoptionPage.ets(84:7)", "entry");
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
                                    ListItem.debugLine("entry/src/main/ets/pages/VolunteerAdoptionPage.ets(87:13)", "entry");
                                };
                                const deepRenderFunction = (elmtId, isInitialRender) => {
                                    itemCreation(elmtId, isInitialRender);
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Column.create({ space: 6 });
                                        Column.debugLine("entry/src/main/ets/pages/VolunteerAdoptionPage.ets(88:15)", "entry");
                                        Column.width('100%');
                                        Column.padding(12);
                                        Column.backgroundColor(Color.White);
                                        Column.borderRadius(10);
                                        Column.margin({ left: 12, right: 12, bottom: 10 });
                                    }, Column);
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Row.create();
                                        Row.debugLine("entry/src/main/ets/pages/VolunteerAdoptionPage.ets(89:17)", "entry");
                                        Row.width('100%');
                                    }, Row);
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Text.create('动物ID：' + item.animalId);
                                        Text.debugLine("entry/src/main/ets/pages/VolunteerAdoptionPage.ets(90:19)", "entry");
                                        Text.fontSize(15);
                                        Text.fontWeight(FontWeight.Bold);
                                    }, Text);
                                    Text.pop();
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Blank.create();
                                        Blank.debugLine("entry/src/main/ets/pages/VolunteerAdoptionPage.ets(91:19)", "entry");
                                    }, Blank);
                                    Blank.pop();
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Text.create(item.status);
                                        Text.debugLine("entry/src/main/ets/pages/VolunteerAdoptionPage.ets(92:19)", "entry");
                                        Text.fontSize(12);
                                        Text.fontColor(this.statusColor(item.status));
                                    }, Text);
                                    Text.pop();
                                    Row.pop();
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Text.create('居住：' + item.dormitory);
                                        Text.debugLine("entry/src/main/ets/pages/VolunteerAdoptionPage.ets(94:17)", "entry");
                                        Text.fontSize(13);
                                        Text.fontColor('#555');
                                    }, Text);
                                    Text.pop();
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Text.create('经验：' + item.experience);
                                        Text.debugLine("entry/src/main/ets/pages/VolunteerAdoptionPage.ets(95:17)", "entry");
                                        Text.fontSize(13);
                                        Text.fontColor('#555');
                                        Text.maxLines(1);
                                    }, Text);
                                    Text.pop();
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        If.create();
                                        if (item.status === '待审核') {
                                            this.ifElseBranchUpdateFunction(0, () => {
                                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                                    Row.create({ space: 10 });
                                                    Row.debugLine("entry/src/main/ets/pages/VolunteerAdoptionPage.ets(97:19)", "entry");
                                                    Row.width('100%');
                                                    Row.justifyContent(FlexAlign.End);
                                                }, Row);
                                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                                    Button.createWithLabel('通过');
                                                    Button.debugLine("entry/src/main/ets/pages/VolunteerAdoptionPage.ets(98:21)", "entry");
                                                    Button.fontSize(13);
                                                    Button.height(32);
                                                    Button.backgroundColor('#2ea44f');
                                                    Button.onClick(() => { this.pass(item.id); });
                                                }, Button);
                                                Button.pop();
                                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                                    Button.createWithLabel('驳回');
                                                    Button.debugLine("entry/src/main/ets/pages/VolunteerAdoptionPage.ets(100:21)", "entry");
                                                    Button.fontSize(13);
                                                    Button.height(32);
                                                    Button.backgroundColor('#e74c3c');
                                                    Button.onClick(() => { this.reject(item.id); });
                                                }, Button);
                                                Button.pop();
                                                Row.pop();
                                            });
                                        }
                                        else {
                                            this.ifElseBranchUpdateFunction(1, () => {
                                            });
                                        }
                                    }, If);
                                    If.pop();
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        If.create();
                                        if (item.status === '通过') {
                                            this.ifElseBranchUpdateFunction(0, () => {
                                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                                    Row.create();
                                                    Row.debugLine("entry/src/main/ets/pages/VolunteerAdoptionPage.ets(105:19)", "entry");
                                                    Row.width('100%');
                                                }, Row);
                                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                                    Blank.create();
                                                    Blank.debugLine("entry/src/main/ets/pages/VolunteerAdoptionPage.ets(106:21)", "entry");
                                                }, Blank);
                                                Blank.pop();
                                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                                    Button.createWithLabel('添加回访');
                                                    Button.debugLine("entry/src/main/ets/pages/VolunteerAdoptionPage.ets(107:21)", "entry");
                                                    Button.fontSize(13);
                                                    Button.height(32);
                                                    Button.backgroundColor('#5a7bd6');
                                                    Button.onClick(() => { this.addFollowUp(item.id); });
                                                }, Button);
                                                Button.pop();
                                                Row.pop();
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
                        });
                    }
                    else {
                        this.ifElseBranchUpdateFunction(1, () => {
                        });
                    }
                }, If);
                If.pop();
            };
            this.forEachUpdateFunction(elmtId, this.list, forEachItemGenFunction, (item: Adoption) => item.id.toString(), false, false);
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
        return "VolunteerAdoptionPage";
    }
}
registerNamedRoute(() => new VolunteerAdoptionPage(undefined, {}), "", { bundleName: "com.example.straypet", moduleName: "entry", pagePath: "pages/VolunteerAdoptionPage", pageFullPath: "entry/src/main/ets/pages/VolunteerAdoptionPage", integratedHsp: "false", moduleType: "followWithHap" });
